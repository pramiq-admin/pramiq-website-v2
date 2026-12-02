// Supabase Edge Function: send-confirmation
// Sends the visitor a branded confirmation (hidden copy to SALES_EMAIL) through Resend,
// with rate limiting stored in the public.email_log table.
// Secrets to set in Supabase: RESEND_API_KEY, MAIL_FROM, SALES_EMAIL
// (SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are provided automatically.)
import { createClient } from "npm:@supabase/supabase-js@2";
import { LOGO_B64 } from "./logo.ts";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { ...CORS, "Content-Type": "application/json" } });

const env = (k: string) => {
  const v = Deno.env.get(k);
  if (!v) throw new Error(`Missing secret ${k}`);
  return v;
};

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

type Body = { name: string; email: string; organization: string; inquiry_type: string; picks: Record<string, string[]>; message: string };

const str = (v: unknown, min: number, max: number) => (typeof v === "string" && v.trim().length >= min && v.trim().length <= max ? v.trim() : null);

function parse(raw: Record<string, unknown>): Body | null {
  const name = str(raw.name, 2, 100), organization = str(raw.organization, 2, 150), inquiry_type = str(raw.inquiry_type, 2, 120);
  const email = str(raw.email, 5, 254)?.toLowerCase() ?? null;
  const message = typeof raw.message === "string" ? raw.message.trim().slice(0, 3000) : "";
  if (!name || !organization || !inquiry_type || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return null;
  const picks: Record<string, string[]> = {};
  if (raw.picks && typeof raw.picks === "object") {
    for (const [k, vals] of Object.entries(raw.picks as Record<string, unknown>).slice(0, 4)) {
      if (Array.isArray(vals)) picks[k.slice(0, 60)] = vals.filter((x) => typeof x === "string").slice(0, 10).map((x) => x.slice(0, 80));
    }
  }
  return { name, email, organization, inquiry_type, picks, message };
}

function buildEmail(b: Body) {
  const rows: [string, string][] = [["Request", b.inquiry_type], ["Organization", b.organization],
    ...Object.entries(b.picks).filter(([, v]) => v.length).map(([k, v]) => [k, v.join(", ")] as [string, string])];
  if (b.message) rows.push(["Your message", b.message]);
  const isDemo = b.inquiry_type.startsWith("InspectionIQ");
  const title = isDemo ? "Your InspectionIQ demo request" : "Your request to PramIQ";
  const lead = isDemo
    ? "Thank you for booking an InspectionIQ demo. We'll prepare it on sample data that matches your selection below."
    : "Thank you for contacting PramIQ. We've received your request.";
  const table = rows.map(([k, v]) =>
    `<tr><td style="padding:10px 0;color:#6E6E73;font-size:13px;vertical-align:top;width:140px">${esc(k)}</td>` +
    `<td style="padding:10px 0;color:#1D1D1F;font-size:15px">${esc(v).replace(/\n/g, "<br>")}</td></tr>`).join("");
  const html =
    '<div style="background:#F5F5F7;padding:24px 12px">' +
    '<div style="font-family:Inter,Helvetica,Arial,sans-serif;max-width:560px;margin:0 auto;background:#FFFFFF;border-radius:16px;overflow:hidden;color:#1D1D1F">' +
    '<div style="background:#1C3FA0;padding:24px 24px 20px">' +
    '<img src="cid:pramiq-logo" alt="PramIQ — Intelligence, Quantified" width="150" style="display:block;width:150px;height:auto;border:0"></div>' +
    '<div style="padding:28px 24px 32px">' +
    '<p style="margin:0;color:#1C3FA0;font-size:12px;font-weight:600;letter-spacing:.08em;text-transform:uppercase">PramIQ Technologies</p>' +
    `<h1 style="margin:12px 0 0;font-size:26px;letter-spacing:-.02em">${esc(title)}</h1>` +
    `<p style="margin:20px 0 0;font-size:15px;line-height:1.6">Hi ${esc(b.name)},</p>` +
    `<p style="margin:8px 0 0;font-size:15px;line-height:1.6">${lead} Our team will respond within 24 business hours.</p>` +
    `<table style="margin-top:24px;width:100%;border-top:1px solid #E5E5EA;border-collapse:collapse">${table}</table>` +
    '<p style="margin:28px 0 0;font-size:13px;color:#6E6E73;line-height:1.6">PramIQ Technologies Private Limited · Noida, Uttar Pradesh, India<br>' +
    "sales@pramiq.in · +91-9971015575 · www.pramiq.in</p></div></div></div>";
  const text = [`Hi ${b.name},`, "", `${lead} Our team will respond within 24 business hours.`, "",
    ...rows.map(([k, v]) => `${k}: ${v}`), "", "PramIQ Technologies Private Limited · sales@pramiq.in · +91-9971015575"].join("\n");
  return { subject: `${title} — PramIQ`, html, text };
}

Deno.serve(async (req) => {
  try {
    return await handle(req);
  } catch (err) {
    console.error("send-confirmation failed", err);
    return json(503, { error: "Unable to send confirmation email" });
  }
});

async function handle(req: Request): Promise<Response> {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return json(405, { error: "Method not allowed" });

  let body: Body | null = null;
  try { body = parse(await req.json()); } catch { /* invalid JSON */ }
  if (!body) return json(422, { error: "Invalid request" });

  const db = createClient(env("SUPABASE_URL"), env("SUPABASE_SERVICE_ROLE_KEY"), { auth: { persistSession: false } });
  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
  const hourAgo = new Date(Date.now() - 3600_000).toISOString();
  const dayAgo = new Date(Date.now() - 86400_000).toISOString();
  const [byIp, byEmail] = await Promise.all([
    db.from("email_log").select("id", { count: "exact", head: true }).eq("ip", ip).gte("created_at", hourAgo),
    db.from("email_log").select("id", { count: "exact", head: true }).eq("email", body.email).gte("created_at", dayAgo),
  ]);
  if (byIp.error || byEmail.error) return json(500, { error: "Rate limit check failed" });
  if ((byIp.count ?? 0) >= 5 || (byEmail.count ?? 0) >= 3) return json(429, { error: "Too many requests" });

  const sales = env("SALES_EMAIL");
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env("RESEND_API_KEY")}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: `PramIQ Technologies <${env("MAIL_FROM")}>`,
      to: [body.email],
      bcc: [sales],
      reply_to: sales,
      ...buildEmail(body),
      attachments: [{ filename: "pramiq-logo.png", content: LOGO_B64, content_type: "image/png", content_id: "pramiq-logo" }],
    }),
  });
  if (!res.ok) {
    console.error("Resend error", res.status, await res.text());
    return json(503, { error: "Unable to send confirmation email" });
  }
  const { id } = await res.json();
  await db.from("email_log").insert({ ip, email: body.email, resend_id: id });
  return json(202, { ok: true });
}
