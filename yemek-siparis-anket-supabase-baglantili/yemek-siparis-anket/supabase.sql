-- Supabase SQL Editor'de bir kez çalıştırın.
create table if not exists public.survey_responses (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  response jsonb not null
);

alter table public.survey_responses enable row level security;

-- Anonim katılımcılar yalnızca yeni yanıt ekleyebilir.
create policy "Anyone can submit a survey"
on public.survey_responses
for insert
to anon
with check (true);

-- Yönetici paneli için yalnızca giriş yapmış kullanıcılar yanıtları okuyabilir.
create policy "Authenticated admins can read responses"
on public.survey_responses
for select
to authenticated
using (true);

-- Not: Supabase Auth > Users bölümünden yalnızca sizin yönetici hesabınızı oluşturun.
-- Public sign-ups kapalı tutun. Anon key'i istemci tarafında kullanmak normaldir;
-- service_role key'i ASLA web sitesine koymayın.
