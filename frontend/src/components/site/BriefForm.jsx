import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Loader2 } from "lucide-react";
import { INQUIRY_TYPES } from "@/data/content";
import { insertInquiry } from "@/lib/supabase";

const EMPTY = { name: "", organization: "", designation: "", email: "", phone: "", inquiry_type: "General Inquiry", message: "", website: "" };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?[0-9\s\-()]{7,18}$/;
const FRAMEWORK_NAMES = ["RoadIQ", "EcoWatch", "SecureIQ", "UrbanWatch"];
const normalizeType = (t = "") => {
  if (INQUIRY_TYPES.includes(t)) return t;
  if (t.startsWith("InspectionIQ")) return INQUIRY_TYPES[0];
  if (FRAMEWORK_NAMES.includes(t)) return INQUIRY_TYPES[2];
  if (/prime|partner|jv/i.test(t)) return INQUIRY_TYPES[3];
  if (/dss|consult/i.test(t)) return INQUIRY_TYPES[1];
  return "General Inquiry";
};

const validate = (v) => {
  const e = {};
  if (v.name.trim().length < 2) e.name = "Please enter your full name.";
  if (v.organization.trim().length < 2) e.organization = "Please enter your organization.";
  if (!EMAIL_RE.test(v.email.trim())) e.email = "Please enter a valid email address.";
  if (v.phone.trim() && !PHONE_RE.test(v.phone.trim())) e.phone = "Please enter a valid phone number.";
  if (!INQUIRY_TYPES.includes(v.inquiry_type)) e.inquiry_type = "Please choose an inquiry type.";
  return e;
};

const buildMessage = (v, pathname, cta) => {
  const utm = new URLSearchParams(window.location.search);
  const utms = ["utm_source", "utm_medium", "utm_campaign"].map((k) => utm.get(k) && `${k}=${utm.get(k)}`).filter(Boolean).join(", ");
  const meta = [`source_page: ${pathname}`, cta && `cta: ${cta}`, utms && `utm: ${utms}`].filter(Boolean).join(" | ");
  return `${v.message.trim()}${v.message.trim() ? "\n\n" : ""}[${meta}]`;
};

const Field = ({ id, label, error, children, optional }) => (
  <label htmlFor={id} className="block">
    <span className="mb-2 flex justify-between text-[13px] font-medium text-[#1D1D1F]">{label}{optional && <span className="font-normal text-[#6E6E73]">Optional</span>}</span>
    {children}
    {error && <span className="mt-1.5 block text-[13px] text-[#C4271D]" data-testid={`brief-error-${id}`}>{error}</span>}
  </label>
);

const Success = () => (
  <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="py-10" data-testid="brief-success">
    <CheckCircle2 className="h-12 w-12 text-[#1C3FA0]" strokeWidth={1.5} />
    <h3 className="h3 mt-6">Technical Brief Request Received</h3>
    <p className="body mt-3">Our architecture team will respond within 24 business hours.</p>
  </motion.div>
);

export const BriefForm = ({ initialType = "General Inquiry", cta = "", idPrefix = "brief" }) => {
  const { pathname } = useLocation();
  const [v, setV] = useState({ ...EMPTY, inquiry_type: normalizeType(initialType) });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [failMsg, setFailMsg] = useState("");
  const startedAt = useRef(Date.now());

  useEffect(() => { setV((s) => ({ ...s, inquiry_type: normalizeType(initialType) })); }, [initialType]);

  const set = (k) => (e) => setV((s) => ({ ...s, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    const errs = validate(v);
    setErrors(errs);
    if (Object.keys(errs).length) return;
    if (v.website || Date.now() - startedAt.current < 2500) { setStatus("done"); return; }
    setStatus("loading");
    try {
      await insertInquiry({
        name: v.name.trim(),
        organization: v.organization.trim(),
        designation: v.designation.trim() || null,
        email: v.email.trim(),
        phone: v.phone.trim() || null,
        inquiry_type: v.inquiry_type,
        message: buildMessage(v, pathname, cta),
      });
      setStatus("done");
    } catch (err) {
      setFailMsg(err?.message || "Something went wrong.");
      setStatus("error");
    }
  };

  return (
    <AnimatePresence initial={false}>
      {status === "done" ? <Success key="ok" /> : (
        <form key="form" onSubmit={submit} noValidate className="space-y-5" data-testid={`${idPrefix}-form`}>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Field id="name" label="Full name" error={errors.name}><input id={`${idPrefix}-name`} data-testid={`${idPrefix}-input-name`} className="field" value={v.name} onChange={set("name")} autoComplete="name" /></Field>
            <Field id="email" label="Work email" error={errors.email}><input id={`${idPrefix}-email`} type="email" data-testid={`${idPrefix}-input-email`} className="field" value={v.email} onChange={set("email")} autoComplete="email" /></Field>
            <Field id="organization" label="Organization" error={errors.organization}><input id={`${idPrefix}-organization`} data-testid={`${idPrefix}-input-organization`} className="field" placeholder="Ministry, enterprise or system integrator" value={v.organization} onChange={set("organization")} /></Field>
            <Field id="designation" label="Designation" optional><input id={`${idPrefix}-designation`} data-testid={`${idPrefix}-input-designation`} className="field" value={v.designation} onChange={set("designation")} /></Field>
            <Field id="phone" label="Phone" optional error={errors.phone}><input id={`${idPrefix}-phone`} type="tel" data-testid={`${idPrefix}-input-phone`} className="field" value={v.phone} onChange={set("phone")} autoComplete="tel" /></Field>
            <Field id="inquiry_type" label="Inquiry type" error={errors.inquiry_type}>
              <select id={`${idPrefix}-type`} data-testid={`${idPrefix}-select-type`} className="field appearance-none" value={v.inquiry_type} onChange={set("inquiry_type")}>
                {INQUIRY_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </Field>
          </div>
          <Field id="message" label="Message" optional>
            <textarea id={`${idPrefix}-message`} data-testid={`${idPrefix}-input-message`} rows={4} className="field h-auto py-3" placeholder="Tell us about the program, assets or tender you're working on." value={v.message} onChange={set("message")} />
          </Field>
          <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" value={v.website} onChange={set("website")} />
          {status === "error" && <p className="rounded-2xl bg-[#FDECEA] px-4 py-3 text-[14px] text-[#8A1C14]" data-testid={`${idPrefix}-error`}>We couldn't submit your request ({failMsg}). Please try again or email sales@pramiq.in.</p>}
          <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-[300px] text-[12px] leading-relaxed text-[#6E6E73]">Your details are processed in line with India's DPDP Act and used only to respond to this request.</p>
            <button type="submit" disabled={status === "loading"} data-testid={`${idPrefix}-submit`} className="pill-btn min-w-[200px] disabled:opacity-70">
              {status === "loading" ? <><Loader2 className="h-4 w-4 animate-spin" /> Sending</> : "Submit Request"}
            </button>
          </div>
        </form>
      )}
    </AnimatePresence>
  );
};
