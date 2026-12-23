# MPOX.BR — Monitor Epidemiológico Aberto

Dashboard acadêmico de código aberto para acompanhamento de **Mpox no Brasil** com mapa anatômico de lesões (CeVeSP/SMS-SP), mapa coroplético das 27 UFs (GeoJSON oficial + IBGE), banco agregado no **Supabase** (RLS somente-leitura, zero microdados), pipeline diário no **GitHub Actions** e publicação na **Vercel**.

- **Painel em produção:** [mpox-br-dashboard.vercel.app](https://mpox-br-dashboard.vercel.app)
- **Supabase (RLS somente-leitura):** `public.agg_uf_anual` e `public.etl_runs`

---

## Arquitetura

```mermaid
flowchart LR
    A["OpenDataSUS / CSV oficial"] --> C["GitHub Actions (ETL diário 06:00 UTC)"]
    B["IBGE API v3 (Tabela 6579)"] --> C
    C --> D["Supabase PostgreSQL (RLS público somente-leitura)"]
    D --> E["Dashboard Web (Vercel - public/)"]
    B -. "Botão Sincronizar IBGE" .-> E
```

---

## Estrutura do repositório

```text
.
├── .github/workflows/etl.yml       # Automação diária + disparo manual por ano
├── etl/
│   ├── requirements.txt            # Dependências Python fixadas
│   └── sync_mpox.py                # Pipeline OpenDataSUS + IBGE -> Supabase (2026/2027+)
├── public/
│   ├── index.html                  # Interface principal (4 abas responsivas)
│   ├── styles.css                  # Tema escuro, controles e estados interativos
│   └── app.js                      # Mapas (D3), gráficos (Chart.js), Supabase e CSV/JSON
├── supabase/migrations/
│   └── 001_init.sql                # Tabelas agg_uf_anual, etl_runs e políticas RLS
├── vercel.json                     # Configuração de publicação estática (public/)
├── .gitignore
└── README.md
```

---

## Preparação automática para 2027

O projeto já está pronto para a virada de ano (`2026 → 2027+`) sem precisar editar código:

1. **ETL (`etl/sync_mpox.py`):**
   - Sem `TARGET_YEAR` definido, usa automaticamente `date.today().year` (em 01/01/2027 passa a agregar `ano = 2027`).
   - **Fallback automático do IBGE:** como o IBGE costuma publicar a estimativa populacional anual apenas no meio do ano, se `2027` ainda não estiver disponível na API, o script usa automaticamente o último ano publicado (`2026`) e registra isso em `etl_runs.source_last_modified`.
   - Para reprocessar qualquer ano manualmente, use **Actions → Sync OpenDataSUS Mpox -> Supabase → Run workflow** informando `target_year` (ex.: `2026` ou `2027`).
2. **Frontend (`public/`):**
   - Na aba **APIs & Deploy**, o seletor **Ano** permite consultar `2026` ou `2027` diretamente do Supabase (`?ano=eq.<ano>`).
   - O botão **Sincronizar IBGE API** tenta o ano corrente e faz fallback automático para `2026` caso a série do ano novo ainda não exista.

---

## Passo a passo de deploy e automação

### 1. Banco de dados (Supabase)
1. Crie um projeto no Supabase.
2. Execute [`supabase/migrations/001_init.sql`](supabase/migrations/001_init.sql) no **SQL Editor**. Isso cria:
   - `public.agg_uf_anual`: totais agregados por `(ano, uf)`, com supressão automática (`casos_confirmados = null`, `suprimido = true`) para `0 < n < 5` (LGPD / k-anonimato).
   - `public.etl_runs`: histórico de auditoria das execuções (`SUCCESS`, `NOOP`, `FAILED`).
   - Políticas **RLS** permitindo apenas `SELECT` público (escrita restrita à `service_role`).

### 2. Automação diária (GitHub Actions)
Em **Settings → Secrets and variables → Actions** do repositório:

| Tipo | Nome | Valor |
| --- | --- | --- |
| Secret | `SUPABASE_URL` | `https://<seu-projeto>.supabase.co` |
| Secret | `SUPABASE_SERVICE_ROLE_KEY` | Chave `service_role` (nunca expor no frontend) |
| Variable | `OPENDATASUS_CSV_URL` | URL direta do CSV oficial de Mpox (necessária enquanto o CKAN redirecionar para o portal web) |

Variáveis opcionais para acompanhar mudanças de esquema no OpenDataSUS: `CONFIRM_COL`, `CONFIRM_VALUES`, `EVOLUCAO_COL`, `DEATH_VALUES` e `TARGET_YEAR`.

### 3. Publicação (Vercel)
Importe este repositório na **Vercel**. O arquivo `vercel.json` já define `outputDirectory: "public"` e `cleanUrls: true`, sem etapa de build.

### 4. Teste local do ETL (sem escrita)
```bash
pip install -r etl/requirements.txt
python etl/sync_mpox.py --dry-run
```

---

## Privacidade e fontes oficiais

- **Ministério da Saúde / Nota Oficial (22/12/2026)** — totais confirmados nacionais e 5 UFs detalhadas textualmente (`SP`, `RJ`, `CE`, `DF`, `PB`).
- **OpenDataSUS (`notificacoes-de-mpox`)** — fonte do pipeline diário (filtrando `CLASSI_FIN` para confirmados e `EVOLUCAO` para óbitos).
- **IBGE API v3 (Agregado 6579 / Variável 9324)** — estimativas populacionais por UF.
- **CeVeSP / SMS-SP (Boletim 30/10/2025)** — prevalência anatômica de lesões e sintomas sistêmicos.
- **LGPD:** zero microdados individuais; contagens entre `1` e `4` são suprimidas automaticamente (`NULL` no banco e `< 5` na interface).

## Limitações conhecidas

- O endpoint legado `opendatasus.saude.gov.br/api/3/action/package_show` atualmente redireciona (`302`) para o portal web `dadosabertos.saude.gov.br`, exigindo configurar `OPENDATASUS_CSV_URL` até que uma API JSON pública retorne os recursos diretamente.
- As 22 UFs sem detalhamento individual na nota textual do MS de 22/12/2026 aparecem como `N/D` (nunca estimadas ou inventadas) até o carregamento completo do CSV/Supabase.
- O frontend ainda carrega Tailwind via CDN (`cdn.tailwindcss.com`); para produção com zero avisos no console, pode-se compilar o CSS localmente com Tailwind CLI em uma evolução futura.
