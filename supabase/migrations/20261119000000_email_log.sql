-- Rate-limit log for the send-confirmation Edge Function.
-- Only the Edge Function (service role) reads/writes it; RLS on with no policies blocks the public anon key.
create table if not exists public.email_log (
  id bigserial primary key,
  ip text not null,
  email text not null,
  resend_id text,
  created_at timestamptz not null default now()
);
create index if not exists email_log_ip_created on public.email_log (ip, created_at desc);
create index if not exists email_log_email_created on public.email_log (email, created_at desc);
alter table public.email_log enable row level security;
