-- BrasHist. Executar uma vez no projeto do jogo.
-- Configurar o modelo de e-mail Magic Link com {{ .Token }} para entrada por código.
begin;
create table public.bh_saves (
  owner_id uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  progress jsonb not null check (jsonb_typeof(progress) = 'object'
    and octet_length(progress::text) <= 550000),
  revision uuid not null default gen_random_uuid(),
  saved_at timestamptz not null default now()
);
alter table public.bh_saves enable row level security;
revoke all on public.bh_saves from public, anon, authenticated;
grant select, delete on public.bh_saves to authenticated;
grant insert (progress), update (progress) on public.bh_saves to authenticated;
create policy own_save on public.bh_saves for all to authenticated
  using ((select auth.uid()) = owner_id)
  with check ((select auth.uid()) = owner_id);
create function public.bh_next_revision() returns trigger language plpgsql
set search_path = '' as $$
begin
  new.saved_at := now();
  new.revision := gen_random_uuid();
  return new;
end;
$$;
revoke all on function public.bh_next_revision() from public, anon, authenticated;
create trigger bh_before_update before update on public.bh_saves
  for each row execute function public.bh_next_revision();
commit;
