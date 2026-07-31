-- KeyForce inbound leads (callback / WhatsApp requests from the public site)
create table if not exists leads (
  id text primary key,
  created_at timestamptz not null default now(),
  name text,
  phone text not null,
  message text,
  service_id text,
  lang text not null default 'he',
  source text not null default 'site',
  status text not null default 'new',
  meta text
);

create index if not exists leads_created_at_idx on leads (created_at desc);
create index if not exists leads_status_idx on leads (status);
