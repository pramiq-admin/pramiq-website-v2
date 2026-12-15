"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Mail } from "lucide-react";
import legal from "@/data/legal.json";

const TYPES = ["Access", "Correct", "Delete", "Withdraw consent", "Object/Restrict", "Portability", "Other"];
const RELATIONS = ["Website visitor", "Prospect", "Customer contact", "Job applicant", "Other"];
const COUNTRIES = ["India", "United Kingdom", "European Economic Area (EU/EEA)", "United States (California)", "United States (Other)", "Singapore", "United Arab Emirates", "Other"];
const EMPTY = { name: "", email: "", country: "", type: "", relation: "", details: "", consent: false, trap: "" };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const privacyEmail = legal.company.privacyEmail;

const buildMailto = (v, ref) => {
  const subject = encodeURIComponent(`[${ref}] Data Rights Request: ${v.type}`);
  const body = encodeURIComponent([`Reference: ${ref}`, `Full Name: ${v.name.trim()}`, `Email: ${v.email.trim()}`, `Country / State: ${v.country}`, `Request Type: ${v.type}`, `Relationship to PramIQ: ${v.relation || "Not specified"}`, "", "Details:", v.details.trim()].join("\n"));
  return `mailto:${privacyEmail}?subject=${subject}&body=${body}`;
};

const Done = ({ done, reset }) => (
  <div role="status" className="my-8 rounded-[24px] bg-[#F5F5F7] p-8" data-testid="dsr-success">
    <CheckCircle2 className="h-10 w-10 text-[#1C3FA0]" strokeWidth={1.5} />
    <h3 className="h3 mt-5">Request prepared — Reference {done.ref}</h3>
    <p className="mt-3 text-[16px] leading-relaxed text-[#424245]">Your request reference is <strong className="text-[#1D1D1F]">{done.ref}</strong>. Please click the button below to send your pre-filled request directly to <a href={`mailto:${privacyEmail}`} className="text-[#1C3FA0] underline underline-offset-4">{privacyEmail}</a> from your email client so our team can verify your identity and begin processing within 30 days.</p>
    <div className="mt-6 flex flex-wrap gap-3">
      {done.href && <a href={done.href} className="pill-btn" data-testid="dsr-send-email"><Mail className="h-4 w-4" /> Send via Email App</a>}
      <button type="button" onClick={reset} className="pill-btn-ghost !bg-white" data-testid="dsr-reset">Submit another request</button>
    </div>
  </div>
);

const Label = ({ htmlFor, children, req }) => (
  <label htmlFor={htmlFor} className="mb-2 block text-[13px] font-medium text-[#1D1D1F]">{children}{req && <span className="text-[#C4271D]"> *</span>}</label>
);

export const DataRequestForm = () => {
  const [v, setV] = useState(EMPTY);
  const [error, setError] = useState("");
  const [done, setDone] = useState(null);
  const set = (k) => (e) => setV((s) => ({ ...s, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    setError("");
    if (v.trap.trim()) { setDone({ ref: "PRQ-DSR-RECEIVED" }); return; }
    if (!v.name.trim() || !v.email.trim() || !v.country || !v.type || !v.details.trim()) { setError("Please complete all required fields before submitting."); return; }
    if (!EMAIL_RE.test(v.email.trim())) { setError("Please enter a valid email address."); return; }
    if (!v.consent) { setError("Please tick the consent checkbox to allow us to process this request."); return; }
    const ref = `PRQ-DSR-${new Date().toISOString().slice(0, 10).replace(/-/g, "")}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
    setDone({ ref, href: buildMailto(v, ref) });
    setV(EMPTY);
  };

  if (done) return <Done done={done} reset={() => setDone(null)} />;

  return (
    <form onSubmit={submit} noValidate className="my-8 space-y-6 rounded-[24px] bg-white p-6 shadow-[0_30px_90px_-50px_rgba(29,29,31,0.35),0_0_0_1px_rgba(29,29,31,0.06)] sm:p-8" data-testid="dsr-form">
      <div className="sr-only" aria-hidden="true"><label htmlFor="dsr-company-website">Leave this field blank</label><input id="dsr-company-website" tabIndex={-1} autoComplete="off" value={v.trap} onChange={set("trap")} /></div>
      {error && <div role="alert" className="rounded-2xl bg-[#FDECEA] px-4 py-3 text-[14px] text-[#8A1C14]" data-testid="dsr-error">{error}</div>}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div><Label htmlFor="dsr-name" req>Full name</Label><input id="dsr-name" className="field" value={v.name} onChange={set("name")} data-testid="dsr-name" /></div>
        <div><Label htmlFor="dsr-email" req>Email address</Label><input id="dsr-email" type="email" className="field" value={v.email} onChange={set("email")} data-testid="dsr-email" /></div>
        <div><Label htmlFor="dsr-country" req>Country / state of residence</Label>
          <select id="dsr-country" className="field" value={v.country} onChange={set("country")} data-testid="dsr-country"><option value="">Select country or region...</option>{COUNTRIES.map((c) => <option key={c}>{c}</option>)}</select></div>
        <div><Label htmlFor="dsr-relationship">Relationship to PramIQ</Label>
          <select id="dsr-relationship" className="field" value={v.relation} onChange={set("relation")} data-testid="dsr-relationship"><option value="">Select (optional)...</option>{RELATIONS.map((c) => <option key={c}>{c}</option>)}</select></div>
      </div>
      <fieldset>
        <legend className="mb-3 text-[13px] font-medium text-[#1D1D1F]">Request type <span className="text-[#C4271D]">*</span></legend>
        <div className="flex flex-wrap gap-2">
          {TYPES.map((t) => (
            <label key={t} className={`inline-flex min-h-[44px] cursor-pointer items-center rounded-full px-5 text-[14px] font-medium transition-colors ${v.type === t ? "bg-[#1C3FA0] text-white" : "bg-[#F5F5F7] text-[#424245] hover:text-[#1D1D1F]"}`} data-testid={`dsr-type-${t.toLowerCase().replace(/[^a-z]+/g, "-")}`}>
              <input type="radio" name="requestType" value={t} checked={v.type === t} onChange={set("type")} className="sr-only" />{t}
            </label>
          ))}
        </div>
      </fieldset>
      <div>
        <div className="flex justify-between"><Label htmlFor="dsr-details" req>Details</Label><span className="text-[12px] text-[#6E6E73]">{v.details.length}/2000</span></div>
        <textarea id="dsr-details" rows={4} maxLength={2000} className="field h-auto py-3" value={v.details} onChange={set("details")} data-testid="dsr-details" placeholder="Describe your request (please do not include government ID numbers or sensitive personal data)." />
      </div>
      <label className="flex cursor-pointer items-start gap-3 text-[14px] leading-relaxed text-[#424245]">
        <input type="checkbox" checked={v.consent} onChange={set("consent")} className="mt-1 h-4 w-4 shrink-0 accent-[#1C3FA0]" data-testid="dsr-consent" />
        <span>I agree that PramIQ may use the details above to handle my request, as described in the <Link href="/legal/privacy-notice" className="text-[#1C3FA0] underline underline-offset-4">Privacy Notice</Link>.</span>
      </label>
      <button type="submit" className="pill-btn" data-testid="dsr-submit">Submit request</button>
    </form>
  );
};
