-- Schema agregado para Monitor Mpox Brasil (zero microdados individuais)
create table if not exists public.agg_uf_anual (
  ano int not null,
  uf char(2) not null,
  casos_confirmados int, -- NULL quando 0 < n < 5 (supressão LGPD / k-anonimato)
  suprimido boolean not null default false,
  obitos int default 0,
  populacao_ibge bigint not null,
  data_referencia date not null,
  updated_at timestamptz not null default now(),
  primary key (ano, uf)
);

create table if not exists public.etl_runs (
  id bigserial primary key,
  started_at timestamptz not null default now(),
  finished_at timestamptz,
  status text not null check (status in ('SUCCESS', 'NOOP', 'FAILED')),
  source_last_modified text,
  rows_upserted int default 0,
  error_message text
);

alter table public.agg_uf_anual enable row level security;
alter table public.etl_runs enable row level security;

create policy "public_read_agg_uf" on public.agg_uf_anual for select using (true);
create policy "public_read_etl_runs" on public.etl_runs for select using (true);
