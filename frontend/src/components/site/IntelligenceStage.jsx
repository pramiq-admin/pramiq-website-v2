"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FRAMEWORKS, fwPath } from "@/data/content";
import { CompareSlider } from "./CompareSlider";
import { BriefButton } from "./Pill";

const Tabs = ({ active, setActive }) => (
  <div className="flex justify-start overflow-x-auto pb-1 sm:justify-center" data-lenis-prevent>
    <div className="inline-flex shrink-0 gap-1 rounded-full bg-[#F5F5F7] p-1.5" role="tablist">
      {FRAMEWORKS.map((f, i) => (
        <button key={f.slug} role="tab" aria-selected={active === i} onClick={() => setActive(i)} data-testid={`stage-tab-${f.slug}`}
          className={`relative min-h-[44px] rounded-full px-4 text-[14px] font-medium transition-colors duration-300 sm:px-6 ${active === i ? "text-white" : "text-[#424245] hover:text-[#1D1D1F]"}`}>
          {active === i && <motion.span layoutId="stage-pill" className="absolute inset-0 rounded-full bg-[#1C3FA0]" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
          <span className="relative">{f.name}</span>
        </button>
      ))}
    </div>
  </div>
);

const KpiCard = ({ f }) => (
  <motion.div key={f.slug} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    className="flex h-full flex-col rounded-[20px] bg-[#F5F5F7] p-7 lg:p-8" data-testid="stage-kpi-card">
    <p className="overline-tag">{f.name} · {f.product ? "AI Product" : "DSS Framework"}</p>
    <h3 className="h3 mt-3">{f.kpiTitle}</h3>
    <p className="mt-3 text-[15px] leading-relaxed text-[#424245]">{f.coreCapability}</p>
    <div className="mt-6">
      <p className="caption mb-2.5">Detected in this frame</p>
      <div className="flex flex-wrap gap-2">
        {f.detections.map((d) => <span key={d} className="rounded-full bg-white px-3 py-1.5 text-[13px] text-[#1D1D1F]">{d}</span>)}
      </div>
    </div>
    <div className="mt-6 border-t border-black/[0.06] pt-5">
      <p className="caption">Founder's prior delivery pedigree</p>
      <p className="mt-1 text-[15px] font-medium text-[#1D1D1F]">{f.reference.replace("Founder's prior delivery pedigree: ", "")}</p>
    </div>
    <div className="mt-auto pt-6"><BriefButton variant="link" label="Request a Tailored Solution" inquiryType="Custom AI Framework Deployment (RoadIQ / EcoWatch / SecureIQ / UrbanWatch)" testId={`stage-deploy-${f.slug}`} cta={`stage-${f.slug}`} /></div>
  </motion.div>
);

const SummaryStrip = ({ setActive }) => (
  <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
    {FRAMEWORKS.map((f, i) => (
      <Link key={f.slug} href={fwPath(f)} onMouseEnter={() => setActive(i)} data-testid={`summary-card-${f.slug}`}
        className="group rounded-[20px] bg-[#F5F5F7] p-6 transition-[transform,background-color] duration-300 hover:-translate-y-1 hover:bg-[#EEEEF2]">
        <div className="flex items-center justify-between">
          <span className="text-[17px] font-semibold tracking-[-0.01em] text-[#1D1D1F]">{f.name}</span>
          <ArrowRight className="h-4 w-4 -translate-x-1 text-[#1C3FA0] opacity-0 transition-[opacity,transform] duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
        </div>
        <p className="mt-2 text-[14px] leading-snug text-[#6E6E73]">{f.coreCapability}</p>
      </Link>
    ))}
  </div>
);

export const IntelligenceStage = () => {
  const [active, setActive] = useState(0);
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.25"] });
  const y = useTransform(scrollYProgress, [0, 1], [140, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.92, 1]);
  const f = FRAMEWORKS[active];

  return (
    <section ref={ref} className="relative pb-4" data-testid="intelligence-stage-section">
      <div className="wrap">
        <motion.div style={{ y, scale }} className="rounded-[32px] bg-white p-4 shadow-[0_40px_120px_-40px_rgba(29,29,31,0.28),0_0_0_1px_rgba(29,29,31,0.04)] sm:p-6 lg:p-8" data-testid="intelligence-stage">
          <Tabs active={active} setActive={setActive} />
          <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
            <div className="lg:col-span-8"><CompareSlider framework={f} className="lg:aspect-auto lg:h-full lg:min-h-[460px]" /></div>
            <div className="lg:col-span-4"><KpiCard f={f} /></div>
          </div>
        </motion.div>
        <SummaryStrip setActive={setActive} />
      </div>
    </section>
  );
};
