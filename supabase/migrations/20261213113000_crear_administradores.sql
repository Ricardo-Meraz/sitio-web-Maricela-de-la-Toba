begin;

create table public.administradores (
  usuario_id uuid primary key references auth.users(id) on delete cascade
);

alter table public.administradores enable row level security;

revoke all on table public.administradores from public, anon, authenticated;
grant select on table public.administradores to authenticated;

create policy administradores_lectura_propia
  on public.administradores
  for select
  to authenticated
  using (usuario_id = (select auth.uid()));

commit;
