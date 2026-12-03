import { useState } from "react";
import { BadgeCheck } from "lucide-react";
import { DPIIT, GOVERNANCE, CLIENTS } from "@/data/trust";
import { Reveal, Overline } from "./Motion";

// Shows the logo file; if it is missing or fails to load, shows a neutral text lockup instead of a broken image.
const LogoImg = ({ src, alt, className, fallback, testId }) => {
  const [failed, setFailed] = useState(false);
  if (failed) return fallback;
  return <img src={src} alt={alt} onError={() => setFailed(true)} className={className} data-testid={testId} />;
};

const DpiitMark = ({ h = "h-9", testId }) => (
  <LogoImg src={DPIIT.logo} alt="Startup India — DPIIT recognition" testId={testId} className={`${h} w-auto shrink-0 object-contain`}
    fallback={<span className="inline-flex h-9 shrink-0 items-center rounded-full bg-[#1C3FA0]/[0.08] px-3 text-[12px] font-semibold tracking-[0.02em] text-[#1C3FA0]" data-testid={testId}>#startupindia</span>} />
);

export const TrustStrip = () => (
  <section className="border-y border-black/[0.06] bg-white" data-testid="home-trust-strip">
    <Reveal className="wrap flex flex-col items-start gap-4 py-7 sm:flex-row sm:items-center sm:gap-6">
      <DpiitMark h="h-10" testId="trust-strip-dpiit-logo" />
      <div>
        <p className="text-[17px] font-semibold tracking-[-0.02em] text-[#1D1D1F]" data-testid="trust-strip-title">{DPIIT.title}</p>
        <p className="mt-0.5 text-[13px] text-[#6E6E73]" data-testid="trust-strip-meta">{DPIIT.meta}</p>
      </div>
    </Reveal>
  </section>
);

export const FooterDpiit = () => (
  <div className="mt-8 flex items-center gap-3" data-testid="footer-dpiit">
    <DpiitMark testId="footer-dpiit-logo" />
    <span className="text-[13px] text-[#6E6E73]">{DPIIT.title} ({DPIIT.certNo})</span>
  </div>
);

const StatusPill = ({ g }) => (
  <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-[12px] font-medium ${g.active ? "bg-[#1C3FA0]/[0.08] text-[#1C3FA0]" : "bg-[#B45309]/[0.08] text-[#92400E]"}`}
    data-testid={`governance-status-${g.key}`}>
    <span className={`h-1.5 w-1.5 rounded-full ${g.active ? "bg-[#1C3FA0]" : "bg-[#D97706]"}`} />{g.status}
  </span>
);

export const GovernanceGrid = ({ testId = "governance-section" }) => (
  <section className="section bg-[#F5F5F7]" data-testid={testId}>
    <div className="wrap">
      <Reveal><Overline>Governance & Recognition</Overline></Reveal>
      <Reveal delay={0.05}><h2 className="h2 mt-4 max-w-[640px]">Governance, Security & Quality Standards</h2></Reveal>
      <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
        {GOVERNANCE.map((g, i) => (
          <Reveal key={g.key} delay={0.08 + i * 0.06} className={`flex flex-col rounded-[24px] bg-white p-8 lg:p-10 ${g.active ? "ring-1 ring-[#1C3FA0]/20" : ""}`}>
            <div data-testid={`governance-card-${g.key}`} className="flex h-full flex-col">
              <div className="flex items-center justify-between gap-3">
                <StatusPill g={g} />
                {g.active && <DpiitMark testId="governance-dpiit-logo" />}
              </div>
              <h3 className="mt-8 text-[22px] font-semibold leading-tight tracking-[-0.02em] text-[#1D1D1F]">{g.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[#424245]">{g.details}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <p className="mt-6 text-[13px] text-[#6E6E73]" data-testid="governance-note">ISO 9001 and ISO/IEC 27001 are on our compliance roadmap; certification is in progress.</p>
    </div>
  </section>
);

const ClientCard = ({ c, testPrefix }) => (
  <article className="group flex flex-col gap-8 rounded-[24px] bg-[#F5F5F7] p-8 sm:p-10 lg:flex-row lg:items-start lg:gap-12 lg:p-14" data-testid={`${testPrefix}-${c.slug}`}>
    <div className="flex h-24 w-full shrink-0 items-center justify-center rounded-[18px] bg-white px-8 sm:w-56">
      <LogoImg src={c.logo} alt={`${c.name} logo`} testId={`${testPrefix}-${c.slug}-logo`}
        className="max-h-12 w-auto max-w-full object-contain opacity-70 grayscale transition-[filter,opacity] duration-300 group-hover:opacity-100 group-hover:grayscale-0"
        fallback={<span className="text-[24px] font-bold tracking-[-0.02em] text-[#1D1D1F]" data-testid={`${testPrefix}-${c.slug}-logo`}>{c.name}</span>} />
    </div>
    <div>
      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1C3FA0]/[0.08] px-3 py-1 text-[12px] font-medium text-[#1C3FA0]" data-testid={`${testPrefix}-${c.slug}-pill`}>
        <BadgeCheck className="h-3.5 w-3.5" strokeWidth={2} />{c.pill}
      </span>
      <h3 className="mt-5 text-[24px] font-semibold leading-tight tracking-[-0.02em] text-[#1D1D1F] sm:text-[28px]">{c.headline}</h3>
      <p className="mt-4 max-w-[680px] text-[16px] leading-relaxed text-[#424245]">{c.summary}</p>
    </div>
  </article>
);

export const ClienteleBlock = ({ overline = "Clientele & Enterprise Validations", title = "PramIQ corporate clientele.", testId = "clientele-section", testPrefix = "client" }) => (
  <section className="section bg-white" data-testid={testId}>
    <div className="wrap">
      <Reveal><Overline>{overline}</Overline></Reveal>
      <Reveal delay={0.05}><h2 className="h2 mt-4">{title}</h2></Reveal>
      <p className="mt-4 max-w-[620px] text-[15px] text-[#6E6E73]">Engagements delivered by PramIQ Technologies — separate from our founder's prior delivery pedigree.</p>
      <div className="mt-12 grid grid-cols-1 gap-4">
        {CLIENTS.map((c, i) => <Reveal key={c.slug} delay={0.08 + i * 0.06}><ClientCard c={c} testPrefix={testPrefix} /></Reveal>)}
      </div>
    </div>
  </section>
);
