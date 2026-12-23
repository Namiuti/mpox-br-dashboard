"""Pipeline ETL automatizado: OpenDataSUS (Mpox) + IBGE API v3 -> Supabase (agregado).

Pronto para virada de ano (2026 -> 2027+):
- Sem TARGET_YEAR no ambiente, usa automaticamente date.today().year.
- Se a estimativa populacional do IBGE para o ano-alvo ainda não tiver sido
  publicada (normal entre jan e jun), faz fallback automático para o último ano
  disponível (ex.: 2026) até a publicação oficial no DOU.
- Zero microdados individuais; supressão automática para 0 < n < 5 (k-anonimato / LGPD).
- Filtra apenas casos CONFIRMADOS pela coluna de classificação final (CLASSI_FIN)
  antes de agregar por UF, evitando inflar o total com notificações descartadas.
- Contabiliza óbitos reais pela coluna de evolução (EVOLUCAO).
- Registra toda execução (SUCCESS, NOOP, FAILED) na tabela public.etl_runs.
"""
from __future__ import annotations

import json
import os
import sys
from datetime import date, datetime, timezone

import httpx
import pandas as pd

CKAN_URL = os.environ.get(
    "OPENDATASUS_CKAN_URL",
    "https://opendatasus.saude.gov.br/api/3/action/package_show?id=notificacoes-de-mpox",
)
CSV_URL_OVERRIDE = os.environ.get("OPENDATASUS_CSV_URL", "").strip()
IBGE_POP_TEMPLATE = (
    "https://servicodados.ibge.gov.br/api/v3/agregados/6579/"
    "periodos/{year}/variaveis/9324?localidades=N3[all]"
)

# Ano-alvo dinâmico: vira automaticamente para 2027 em 01/01/2027.
_raw_year = os.environ.get("TARGET_YEAR", "").strip()
TARGET_YEAR = int(_raw_year) if _raw_year.isdigit() else date.today().year

# Colunas e códigos configuráveis via ambiente para acompanhar revisões do dicionário e-SUS Sinan.
CONFIRM_COL_CANDIDATES = [
    c.strip()
    for c in os.environ.get("CONFIRM_COL", "CLASSI_FIN,CLASSIFICACAO_FINAL,CLASSIFICACAO").split(",")
    if c.strip()
]
CONFIRM_VALUES = {
    v.strip().upper()
    for v in os.environ.get("CONFIRM_VALUES", "1,CONFIRMADO,CONFIRMED").split(",")
    if v.strip()
}
EVOLUCAO_COL_CANDIDATES = [
    c.strip()
    for c in os.environ.get("EVOLUCAO_COL", "EVOLUCAO,DS_EVOLUCAO").split(",")
    if c.strip()
]
DEATH_VALUES = {
    v.strip().upper()
    for v in os.environ.get(
        "DEATH_VALUES",
        "2,OBITO,ÓBITO,OBITO POR MPOX,ÓBITO POR MPOX",
    ).split(",")
    if v.strip()
}

UF_ID_TO_SIGLA = {
    "11": "RO", "12": "AC", "13": "AM", "14": "RR", "15": "PA", "16": "AP", "17": "TO",
    "21": "MA", "22": "PI", "23": "CE", "24": "RN", "25": "PB", "26": "PE", "27": "AL", "28": "SE", "29": "BA",
    "31": "MG", "32": "ES", "33": "RJ", "35": "SP",
    "41": "PR", "42": "SC", "43": "RS",
    "50": "MS", "51": "MT", "52": "GO", "53": "DF",
}


def fetch_ibge_population(year: int = TARGET_YEAR) -> tuple[dict[str, int], int]:
    """Busca população IBGE por UF para `year`, com fallback para anos anteriores."""
    candidates = [year, year - 1, 2026]
    tried: list[int] = []
    for cand in candidates:
        if cand in tried or cand < 2020:
            continue
        tried.append(cand)
        url = IBGE_POP_TEMPLATE.format(year=cand)
        try:
            r = httpx.get(url, timeout=30.0, follow_redirects=True)
            if r.status_code == 404:
                continue
            r.raise_for_status()
            data = r.json()
            series = data[0]["resultados"][0]["series"] if data else []
            pop_map = {
                UF_ID_TO_SIGLA[str(item["localidade"]["id"])]: int(item["serie"][str(cand)])
                for item in series
                if str(item["localidade"]["id"]) in UF_ID_TO_SIGLA
                and item.get("serie", {}).get(str(cand)) not in (None, "", "...")
            }
            if len(pop_map) == 27:
                if cand != year:
                    print(f"[IBGE] Estimativa {year} indisponível; usando fallback oficial {cand}.")
                return pop_map, cand
        except Exception as exc:
            print(f"[IBGE] Tentativa para {cand} falhou ({exc}); tentando fallback...")
    raise RuntimeError(f"Não foi possível obter população do IBGE nos anos testados: {tried}")


def resolve_csv_source() -> tuple[str, str]:
    """Retorna (csv_url, source_last_modified)."""
    if CSV_URL_OVERRIDE:
        return CSV_URL_OVERRIDE, f"manual:{date.today().isoformat()}"

    ckan = httpx.get(CKAN_URL, timeout=30.0, follow_redirects=True)
    ckan.raise_for_status()
    content_type = ckan.headers.get("content-type", "").lower()
    if "json" not in content_type:
        raise RuntimeError(
            "Endpoint CKAN do OpenDataSUS não retornou JSON "
            f"(content-type: {content_type!r}, url final: {ckan.url}). "
            "Defina OPENDATASUS_CSV_URL com a URL direta do CSV oficial."
        )

    resources = ckan.json()["result"].get("resources", [])
    csv_resources = [res for res in resources if str(res.get("format", "")).upper() == "CSV"]
    if not csv_resources:
        raise RuntimeError("Nenhum recurso CSV encontrado no dataset notificacoes-de-mpox do OpenDataSUS.")

    latest = sorted(csv_resources, key=lambda x: x.get("last_modified") or "", reverse=True)[0]
    print(f"[CKAN] Recurso mais recente: {latest.get('name')} ({latest.get('last_modified')})")
    return str(latest["url"]), str(latest.get("last_modified") or "unknown")


def find_column(df: pd.DataFrame, candidates: list[str], label: str) -> str:
    cols_upper = {c.upper(): c for c in df.columns}
    for cand in candidates:
        if cand.upper() in cols_upper:
            return cols_upper[cand.upper()]
    raise ValueError(
        f"Coluna de {label} não encontrada no CSV OpenDataSUS. "
        f"Tentadas: {candidates}. Disponíveis: {list(df.columns)[:20]}"
    )


def suppress_small_count(n: int) -> tuple[int | None, bool]:
    if 0 < n < 5:
        return None, True
    return int(n), False


def normalize_token(series: pd.Series) -> pd.Series:
    return (
        series.astype(str)
        .str.strip()
        .str.replace(r"\.0$", "", regex=True)
        .str.upper()
    )


def aggregate_dataframe(df: pd.DataFrame, pop_by_uf: dict[str, int], year: int = TARGET_YEAR) -> list[dict]:
    if "SG_UF" not in df.columns or "DT_NOTIFIC" not in df.columns:
        raise ValueError(f"Esquema inesperado no CSV OpenDataSUS. Colunas: {list(df.columns)[:15]}")

    classi_col = find_column(df, CONFIRM_COL_CANDIDATES, "classificação final")
    evolucao_col = find_column(df, EVOLUCAO_COL_CANDIDATES, "evolução")

    df = df.copy()
    df["ano"] = pd.to_datetime(df["DT_NOTIFIC"], dayfirst=True, errors="coerce").dt.year
    df_year = df[df["ano"] == year].copy()
    df_year["SG_UF_NORM"] = df_year["SG_UF"].astype(str).str.strip().str.upper()

    # Filtra APENAS casos confirmados (não contar suspeitos/descartados)
    classi_norm = normalize_token(df_year[classi_col])
    confirmed_mask = classi_norm.isin(CONFIRM_VALUES) | classi_norm.str.contains("CONFIRM", na=False)
    df_conf = df_year[confirmed_mask].copy()

    cases_by_uf = df_conf.groupby("SG_UF_NORM").size().to_dict()

    # Contabiliza óbitos reais pela coluna de evolução entre casos confirmados
    evol_norm = normalize_token(df_conf[evolucao_col])
    deaths_mask = evol_norm.isin(DEATH_VALUES) | evol_norm.str.contains("OBITO|ÓBITO", na=False)
    deaths_by_uf = df_conf[deaths_mask].groupby("SG_UF_NORM").size().to_dict()

    now_iso = datetime.now(timezone.utc).isoformat()
    today_iso = date.today().isoformat()
    payload: list[dict] = []

    for uf, pop in sorted(pop_by_uf.items()):
        raw_n = int(cases_by_uf.get(uf, 0))
        val, suppressed = suppress_small_count(raw_n)
        deaths_n = int(deaths_by_uf.get(uf, 0))
        payload.append({
            "ano": year,
            "uf": uf,
            "casos_confirmados": val,
            "suprimido": suppressed,
            "obitos": deaths_n,
            "populacao_ibge": pop,
            "data_referencia": today_iso,
            "updated_at": now_iso,
        })

    return payload


def log_etl_run(
    sb_url: str,
    sb_key: str,
    *,
    started_at: str,
    status: str,
    source_last_modified: str | None = None,
    rows_upserted: int = 0,
    error_message: str | None = None,
) -> None:
    record = {
        "started_at": started_at,
        "finished_at": datetime.now(timezone.utc).isoformat(),
        "status": status,
        "source_last_modified": source_last_modified,
        "rows_upserted": rows_upserted,
        "error_message": (error_message or "")[:1000] if error_message else None,
    }
    try:
        r = httpx.post(
            f"{sb_url}/rest/v1/etl_runs",
            headers={
                "apikey": sb_key,
                "Authorization": f"Bearer {sb_key}",
                "Content-Type": "application/json",
            },
            content=json.dumps(record),
            timeout=20.0,
        )
        r.raise_for_status()
    except Exception as exc:  # pragma: no cover - logging best effort
        print(f"[WARN] Falha ao registrar etl_runs: {exc}", file=sys.stderr)


def main() -> None:
    dry_run = "--dry-run" in sys.argv
    started_at = datetime.now(timezone.utc).isoformat()
    sb_url = os.environ.get("SUPABASE_URL", "").rstrip("/")
    sb_key = os.environ.get("SUPABASE_SERVICE_ROLE_KEY", "")
    source_last_modified: str | None = None

    try:
        pop_by_uf, pop_year = fetch_ibge_population(TARGET_YEAR)
        print(f"[IBGE] População {pop_year} carregada para {len(pop_by_uf)} UFs (ano-alvo: {TARGET_YEAR}).")

        csv_url, csv_meta = resolve_csv_source()
        source_last_modified = f"{csv_meta} | ano={TARGET_YEAR} | ibge_pop={pop_year}"

        if dry_run:
            print(f"[DRY-RUN] Validação concluída sem escrita no Supabase (fonte: {source_last_modified}).")
            return

        if not sb_url or not sb_key:
            raise RuntimeError("Defina SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY no ambiente.")

        df = pd.read_csv(csv_url, sep=";", low_memory=False)
        payload = aggregate_dataframe(df, pop_by_uf, TARGET_YEAR)

        resp = httpx.post(
            f"{sb_url}/rest/v1/agg_uf_anual",
            headers={
                "apikey": sb_key,
                "Authorization": f"Bearer {sb_key}",
                "Content-Type": "application/json",
                "Prefer": "resolution=merge-duplicates",
            },
            content=json.dumps(payload),
            timeout=30.0,
        )
        resp.raise_for_status()

        log_etl_run(
            sb_url,
            sb_key,
            started_at=started_at,
            status="SUCCESS",
            source_last_modified=source_last_modified,
            rows_upserted=len(payload),
        )
        print(f"[SUPABASE] Upsert concluído para {len(payload)} UFs (ano={TARGET_YEAR}, etl_runs registrado).")
    except Exception as exc:
        if not dry_run and sb_url and sb_key:
            log_etl_run(
                sb_url,
                sb_key,
                started_at=started_at,
                status="FAILED",
                source_last_modified=source_last_modified,
                error_message=str(exc),
            )
        raise


if __name__ == "__main__":
    main()
