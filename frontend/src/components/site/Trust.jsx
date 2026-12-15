"use client";

import { useState } from "react";
import Image from "next/image";
import { BadgeCheck } from "lucide-react";
import { DPIIT, GOVERNANCE, CLIENTS, SHOW_CLIENTELE } from "@/data/trust";
import { Reveal, Overline } from "./Motion";

// Shows the logo file; if it is missing or fails to load, shows a neutral text lockup instead of a broken image.
const LogoImg = ({ src, alt, className, fallback, testId, width = 837, height = 316, priority = false }) => {
  const [failed, setFailed] = useState(false);
  if (failed) return fallback;
  return <Image src={src} alt={alt} width={width} height={height} priority={priority} sizes="200px" onError={() => setFailed(true)} className={className} data-testid={testId} />;
};

const DpiitMark = ({ h = "h-9", testId, priority = false }) => (
  <LogoImg src={DPIIT.logo} alt="Startup India — DPIIT recognition" testId={testId} priority={priority} className={`${h} w-auto shrink-0 object-contain mix-blend-multiply`}
    fallback={<span className="inline-flex h-9 shrink-0 items-center rounded-full bg-[#1C3FA0]/[0.08] px-3 text-[12px] font-semibold tracking-[0.02em] text-[#1C3FA0]" data-testid={testId}>#startupindia</span>} />
);

const ISO_STANDARDS = GOVERNANCE.filter((g) => g.seal);

export const TrustStrip = () => (
  <section className="border-y border-black/[0.06] bg-white py-9 lg:py-11" data-testid="home-trust-strip">
    <div className="wrap">
      <Reveal>
        <h2 className="text-[13px] font-semibold uppercase leading-[1.7] tracking-[0.18em] text-[#1C3FA0]" data-testid="governance-title">
          Governance, Security & Quality Standards
        </h2>
      </Reveal>
      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8 lg:grid-cols-[1.25fr_1fr_1fr]">
        <Reveal delay={0.05} className="flex items-center gap-4 md:flex-col md:items-start lg:flex-row lg:items-center">
          <DpiitMark h="h-16" testId="trust-strip-dpiit-logo" priority />
          <div className="min-w-0">
            <p className="text-[17px] font-semibold tracking-[-0.02em] text-[#1D1D1F]" data-testid="trust-strip-title">{DPIIT.title}</p>
            <div className="mt-0.5 text-[13px] text-[#6E6E73]" data-testid="trust-strip-meta">
              <p>Certificate No: {DPIIT.certNo}</p>
              <p>Govt. of India</p>
            </div>
          </div>
        </Reveal>
        {ISO_STANDARDS.map((g, i) => (
          <Reveal key={g.key} delay={0.08 + i * 0.04}>
            <div data-testid={`governance-card-${g.key}`} className="flex items-center gap-4 md:flex-col md:items-start lg:flex-row lg:items-center">
              <IsoSeal std={g.seal} testId={`governance-seal-${g.key}`} className="h-16 w-16 shrink-0" />
              <div className="min-w-0">
                <p className="text-[17px] font-semibold tracking-[-0.02em] text-[#1D1D1F]">{g.title}</p>
                <div className="mt-0.5" data-testid={`governance-status-${g.key}`}>
                  <p className="text-[13px] text-[#6E6E73]">{g.area}</p>
                  <p className="mt-0.5 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#B45309]">{g.status}</p>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export const FooterDpiit = () => (
  <div className="mt-8 flex items-center gap-3" data-testid="footer-dpiit">
    <DpiitMark testId="footer-dpiit-logo" />
    <span className="text-[13px] text-[#6E6E73]">{DPIIT.title} ({DPIIT.certNo})</span>
  </div>
);

const StatusLine = ({ g }) => (
  <p className="mt-1.5 text-[12px] font-semibold uppercase tracking-[0.08em]" data-testid={`governance-status-${g.key}`}>
    <span className="text-[#1D1D1F]">{g.area}</span>
    <span className={g.active ? "text-[#1C3FA0]" : "text-[#B45309]"}> • {g.status}</span>
  </p>
);

// PramIQ-drawn roadmap seal (not the official ISO emblem): ring text states the certification is in progress.
const IsoSeal = ({ std, testId, className = "h-[84px] w-[84px] shrink-0" }) => (
  <svg viewBox="0 0 100 100" className={className} role="img" aria-label={`ISO ${std} — certification in progress`} data-testid={testId}>
    <defs><path id={`ring-${std}`} d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" /></defs>
    <circle cx="50" cy="50" r="48" fill="#1D1D1F" />
    <circle cx="50" cy="50" r="30" fill="#FFFFFF" />
    <text fill="#FFFFFF" fontSize="8.2" fontWeight="700" letterSpacing="1.3" fontFamily="Inter, sans-serif">
      <textPath href={`#ring-${std}`} startOffset="0" textLength="226" lengthAdjust="spacingAndGlyphs">CERTIFICATION IN PROGRESS • IN PROGRESS •</textPath>
    </text>
    <text x="50" y="50" textAnchor="middle" fill="#1D1D1F" fontSize="17" fontWeight="800" fontFamily="Inter, sans-serif" letterSpacing="-0.5">ISO</text>
    <rect x="30" y="55" width="40" height="12" rx="2" fill="#1D1D1F" />
    <text x="50" y="64.2" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="700" fontFamily="Inter, sans-serif">{std}</text>
  </svg>
);

const Badge = ({ g }) => (
  <div className="flex h-[84px] w-[100px] shrink-0 items-center justify-start md:w-[84px] lg:w-[100px]">
    {g.seal ? <IsoSeal std={g.seal} testId={`governance-seal-${g.key}`} /> : <DpiitMark h="h-10 md:h-8 lg:h-10" testId="governance-dpiit-logo" />}
  </div>
);

export const GovernanceGrid = ({ testId = "governance-section" }) => (
  <section className="bg-[#F5F5F7] py-[88px] lg:py-[110px]" data-testid={testId}>
    <div className="wrap">
      <Reveal>
        <h2 className="text-[13px] font-semibold uppercase leading-[1.7] tracking-[0.18em] text-[#1C3FA0]" data-testid="governance-title">Governance, Security & Quality Standards</h2>
      </Reveal>
      <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8 lg:gap-12">
        {GOVERNANCE.map((g, i) => (
          <Reveal key={g.key} delay={0.08 + i * 0.06}>
            <div data-testid={`governance-card-${g.key}`} className="flex items-start gap-5 md:flex-col md:gap-5 lg:flex-row">
              <Badge g={g} />
              <div className="min-w-0 pt-1">
                <h3 className="text-[19px] font-semibold leading-tight tracking-[-0.02em] text-[#1D1D1F]">{g.title}</h3>
                <StatusLine g={g} />
                <p className="mt-2 text-[14px] leading-relaxed text-[#6E6E73]">{g.details}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

const ClientCard = ({ c, testPrefix }) => (
  <article className="group flex flex-col gap-8 rounded-[24px] bg-[#F5F5F7] p-8 sm:p-10 lg:flex-row lg:items-start lg:gap-12 lg:p-14" data-testid={`${testPrefix}-${c.slug}`}>
    <div className="flex h-20 w-full shrink-0 items-center sm:w-56">
      <LogoImg src={c.logo} alt={`${c.name} logo`} testId={`${testPrefix}-${c.slug}-logo`}
        className="max-h-14 w-auto max-w-full object-contain opacity-70 grayscale transition-[filter,opacity] duration-300 group-hover:opacity-100 group-hover:grayscale-0"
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

export const ClienteleBlock = ({ overline = "Clientele & Enterprise Validations", title = "PramIQ corporate clientele.", testId = "clientele-section", testPrefix = "client" }) => {
  if (!SHOW_CLIENTELE || CLIENTS.length === 0) return null;

  return (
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
};
