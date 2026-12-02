# Supabase setup — confirmation emails

The website saves every form to `sales_enquiries` and then calls the Edge Function
`send-confirmation`. That function emails the visitor (hidden copy to `SALES_EMAIL`) through
Resend and rate-limits sending: 5 per hour per IP, 3 per day per address. No Python or
MongoDB backend is needed.

## 1. Create the rate-limit table
Supabase Dashboard → **SQL Editor** → New query → paste `migrations/20261119000000_email_log.sql` → **Run**.

## 2. Add the function secrets
Dashboard → **Edge Functions** → **Secrets** → add:

| Name | Value |
|---|---|
| `RESEND_API_KEY` | your Resend API key |
| `MAIL_FROM` | `sales@pramiq.in` (must be on a domain verified in Resend) |
| `SALES_EMAIL` | `sales@pramiq.in` |

`SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` are provided automatically.

## 3. Deploy the function
**Option A: Dashboard.** Edge Functions → **Deploy a new function** → **Via Editor** → name it exactly
`send-confirmation`. Replace the starter code with `functions/send-confirmation/index.ts`, add a
second file named `logo.ts` and paste `functions/send-confirmation/logo.ts`, then **Deploy**.
Leave **Verify JWT** on: the website calls it with the public anon key.

**Option B: CLI** (from the repository root)
```
supabase login
supabase link --project-ref <your-project-ref>
supabase functions deploy send-confirmation
```

## 4. Avoid duplicate emails
If you already have another Edge Function or Database Webhook (Database → Webhooks) that
sends email on INSERT into `sales_enquiries`, disable it, or visitors will get two emails.

## 5. Lock down `sales_enquiries` (recommended)
Authentication → Policies → `sales_enquiries`: keep only an **INSERT** policy for `anon`.
Remove any SELECT, UPDATE or DELETE policies for `anon` or `public`. Equivalent SQL:
```
alter table public.sales_enquiries enable row level security;
-- drop any existing anon/public select/update/delete policies shown in the Policies screen, then:
create policy "anon can submit enquiries" on public.sales_enquiries
  for insert to anon with check (true);
```

## 6. Test
Submit a form on the website. The visitor address and sales@pramiq.in should each receive the
email. Logs: Edge Functions → `send-confirmation` → **Logs**.
