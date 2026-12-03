import { useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { FRAMEWORKS, CASES, fwPath } from "@/data/content";
import { Reveal, Overline } from "@/components/site/Motion";
import { BriefButton, TextLink } from "@/components/site/Pill";
import { CompareSlider } from "@/components/site/CompareSlider";
import { DemoBooking } from "@/components/site/DemoBooking";
import { ClienteleBlock, GovernanceGrid } from "@/components/site/Trust";
import { ClosingCTA, SectionHead } from "@/components/site/Sections";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const ARCH_TABS = [
  { k: "inputs", l: "Sensors & Data Inputs" },
  { k: "models", l: "AI Models" },
  { k: "outputs", l: "Outputs" },
];

const Architecture = ({ f }) => {
  const [tab, setTab] = useState("inputs");
  return (
    <section className="section bg-white" data-testid="framework-architecture">
      <div className="wrap grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5"><SectionHead overline="Architecture & Data Inputs" title="How the engine is wired." body={f.benefits} /></div>
        <div className="lg:col-span-7">
          <div className="inline-flex flex-wrap gap-1 rounded-full bg-[#F5F5F7] p-1.5">
            {ARCH_TABS.map((t) => (
              <button key={t.k} onClick={() => setTab(t.k)} data-testid={`arch-tab-${t.k}`}
                className={`relative min-h-[44px] rounded-full px-5 text-[14px] font-medium transition-colors ${tab === t.k ? "text-white" : "text-[#424245]"}`}>
                {tab === t.k && <motion.span layoutId="arch-pill" className="absolute inset-0 rounded-full bg-[#1C3FA0]" />}
                <span className="relative">{t.l}</span>
              </button>
            ))}
          </div>
          <ul className="mt-8">
            {f[tab].map((x, i) => (
              <motion.li key={`${tab}-${x}`} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
                className="flex items-baseline gap-5 border-b border-black/[0.08] py-5 text-[18px] text-[#1D1D1F]">
                <span className="text-[13px] font-semibold text-[#1C3FA0]">0{i + 1}</span>{x}
              </motion.li>
            ))}
          </ul>
          <Accordion type="single" collapsible className="mt-10" data-testid="framework-spec-accordion">
            <AccordionItem value="stack" className="border-black/[0.08]">
              <AccordionTrigger className="text-[17px] font-medium hover:no-underline" data-testid="spec-acc-stack">Technology stack</AccordionTrigger>
              <AccordionContent className="text-[16px] leading-relaxed text-[#424245]">{f.techStack.join(", ")}.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="clients" className="border-black/[0.08]">
              <AccordionTrigger className="text-[17px] font-medium hover:no-underline" data-testid="spec-acc-clients">Who it's built for</AccordionTrigger>
              <AccordionContent className="text-[16px] leading-relaxed text-[#424245]">{f.clients}.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="deploy" className="border-black/[0.08]">
              <AccordionTrigger className="text-[17px] font-medium hover:no-underline" data-testid="spec-acc-deploy">Deployment & security</AccordionTrigger>
              <AccordionContent className="text-[16px] leading-relaxed text-[#424245]">Cloud-native, edge-capable and data-agnostic. Government-grade TLS 1.3 encryption, encryption at rest, RBAC and Indian data residency readiness.</AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default function FrameworkDetail() {
  const { slug } = useParams();
  const f = FRAMEWORKS.find((x) => x.slug === slug);
  if (!f) return <Navigate to="/frameworks" replace />;
  const isProduct = !!f.product;
  const c = CASES.find((x) => x.slug === f.caseSlug);
  const others = FRAMEWORKS.filter((x) => x.slug !== slug);

  return (
    <div data-testid={`framework-page-${f.slug}`}>
      <section className="bg-white pb-16 pt-36 lg:pb-24 lg:pt-44">
        <div className="wrap">
          <Reveal><Link to={isProduct ? "/products/inspectioniq" : "/frameworks"} className="caption hover:text-[#1C3FA0]" data-testid="framework-breadcrumb">{isProduct ? "Products / Flagship AI-Enabled Product" : "Frameworks & Consulting / Modular AI-Enabled DSS"}</Link></Reveal>
          <Reveal delay={0.05}><h1 className="mt-4 text-[56px] font-bold leading-none tracking-[-0.04em] text-[#1D1D1F] sm:text-[80px] lg:text-[112px]" data-testid="framework-title">{f.name}</h1></Reveal>
          <div className="mt-8 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <Reveal delay={0.1}><p className="body max-w-[620px]">{f.tagline} {f.coreCapability}</p></Reveal>
            <Reveal delay={0.15}><BriefButton label={isProduct ? "Request a Product Demo" : "Request Consulting Brief"} inquiryType={f.name} testId="framework-hero-cta" cta={`framework-${f.slug}`} /></Reveal>
          </div>
          <Reveal delay={0.2} className="mt-14"><CompareSlider framework={f} className="lg:aspect-[21/9]" /></Reveal>
        </div>
      </section>
      <section className="section bg-[#F5F5F7]" data-testid="framework-capabilities">
        <div className="wrap">
          <SectionHead overline="Core Capabilities & Technical Modules" title={isProduct ? "Ready to launch. Four integrated modules." : "Four modules. Configured per engagement."}
            body={isProduct ? "InspectionIQ is PramIQ's flagship AI-enabled product — one platform for every inspection sensor." : `${f.name} is a modular AI-enabled Decision Support System accelerator, tailored to each program through PramIQ's consulting engagements — not an off-the-shelf product.`} />
          <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-2 lg:mt-20">
            {f.modules.map((m, i) => (
              <Reveal key={m.t} delay={i * 0.06} className="h-full">
                <div className="flex h-full min-h-[240px] flex-col justify-between rounded-[24px] bg-white p-8 lg:p-10" data-testid={`module-card-${i}`}>
                  <p className="text-[13px] font-semibold text-[#1C3FA0]">0{i + 1}</p>
                  <div className="mt-10"><h3 className="h3">{m.t}</h3><p className="mt-3 text-[16px] leading-relaxed text-[#424245]">{m.d}</p></div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      {isProduct && <ClienteleBlock overline="Validated In The Field" title="Proven on real infrastructure data." testId="product-clientele" testPrefix="product-client" />}
      <Architecture f={f} />
      {isProduct && <GovernanceGrid testId="product-governance" />}
      {isProduct && <DemoBooking />}
      {c && (
        <section className="bg-white pb-[88px] lg:pb-[140px]" data-testid="framework-reference">
          <div className="wrap">
            <Reveal className="grid grid-cols-1 overflow-hidden rounded-[24px] bg-[#F5F5F7] lg:grid-cols-2">
              <img src={c.image} alt={c.client} className="h-64 w-full object-cover lg:h-full" loading="lazy" />
              <div className="p-8 sm:p-12 lg:p-14">
                <Overline>Founder's Prior Delivery Pedigree</Overline>
                <h2 className="h2 mt-4">{c.client} • {c.title}</h2>
                <p className="body mt-4">Delivered by our founder before founding PramIQ. {c.impact}</p>
                <TextLink to={`/pedigree#${c.slug}`} testId="framework-reference-link" className="mt-6">View Founder Pedigree</TextLink>
              </div>
            </Reveal>
          </div>
        </section>
      )}
      <section className="bg-white pb-8">
        <div className="wrap flex flex-wrap gap-2">
          <span className="caption mr-2 self-center">{isProduct ? "DSS frameworks" : "Explore more"}</span>
          {others.map((o) => <Link key={o.slug} to={fwPath(o)} className="pill-btn-ghost !min-h-[40px] !px-5 !py-2 !text-[14px]" data-testid={`other-framework-${o.slug}`}>{o.name}</Link>)}
        </div>
      </section>
      <ClosingCTA label={isProduct ? "Request a Product Demo" : "Request Consulting Brief"} inquiryType={f.name} testId="framework-closing-cta" />
    </div>
  );
}
