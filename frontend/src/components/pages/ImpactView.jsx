"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { CASES, CASE_FILTERS, FRAMEWORKS, fwPath } from "@/data/content";
import { Reveal } from "@/components/site/Motion";
import { ClosingCTA, PageHero } from "@/components/site/Sections";

const Case = ({ c, i }) => {
  const fw = FRAMEWORKS.find((f) => f.slug === c.framework);
  const blocks = [["Context", c.context], ["Founder's Architecture", c.architecture], ["Outcome", c.impact]];
  return (
    <motion.article id={c.slug} layout initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.5, delay: i * 0.04 }}
      className="scroll-mt-28 border-t border-black/[0.08] py-14 lg:py-20" data-testid={`pedigree-${c.slug}`}>
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="caption">Pre-PramIQ · {c.tag}</p>
          <h2 className="h2 mt-3">{c.client} • {c.title}</h2>
          <div className="relative mt-8 aspect-[16/10] w-full overflow-hidden rounded-[20px]"><Image src={c.image} alt={`${c.client} • ${c.title}`} fill sizes="(max-width: 1024px) 100vw, 42vw" className="object-cover" /></div>
          <div className="mt-8 inline-flex flex-col rounded-[20px] bg-[#F5F5F7] px-7 py-6">
            <span className="text-[44px] font-bold leading-none tracking-[-0.03em] text-[#1C3FA0]" data-testid={`pedigree-metric-${c.slug}`}>{c.metric}</span>
            <span className="mt-2 text-[14px] text-[#424245]">{c.metricLabel}</span>
          </div>
        </div>
        <div className="space-y-10 lg:col-span-6 lg:col-start-7">
          {blocks.map(([k, v], n) => (
            <div key={k}>
              <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#1C3FA0]">0{n + 1} · {k}</p>
              <p className="mt-3 text-[19px] leading-[1.55] tracking-[-0.01em] text-[#1D1D1F]">{v}</p>
            </div>
          ))}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <span className="rounded-full bg-[#F5F5F7] px-4 py-2 text-[13px] text-[#424245]">{c.stack}</span>
            {fw && <Link href={fwPath(fw)} className="text-link" data-testid={`pedigree-framework-${c.slug}`}>Informs {fw.name} →</Link>}
          </div>
        </div>
      </div>
    </motion.article>
  );
};

const Timeline = () => (
  <section className="bg-white pb-16 lg:pb-24" data-testid="pedigree-timeline">
    <div className="wrap">
      <p className="caption mb-8 uppercase tracking-[0.08em]">Five national programmes · one founder</p>
      <ol className="relative grid grid-cols-1 gap-0 md:grid-cols-5 md:gap-4">
        <motion.span aria-hidden className="absolute left-[11px] top-3 h-[calc(100%-24px)] w-px origin-top bg-[#1C3FA0]/25 md:left-0 md:right-0 md:top-[11px] md:h-px md:w-full md:origin-left"
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }} />
        {CASES.map((c, i) => (
          <Reveal as="li" key={c.slug} delay={0.15 + i * 0.1} className="relative pb-8 pl-10 md:pb-0 md:pl-0 md:pt-10">
            <span className="absolute left-0 top-0 flex h-6 w-6 items-center justify-center rounded-full bg-white ring-2 ring-[#1C3FA0]"><span className="h-2 w-2 rounded-full bg-[#1C3FA0]" /></span>
            <Link href={`#${c.slug}`} className="group block" data-testid={`pedigree-timeline-${c.slug}`}>
              <span className="text-[13px] font-semibold text-[#1C3FA0]">0{i + 1}</span>
              <span className="mt-1 block text-[19px] font-semibold tracking-[-0.01em] text-[#1D1D1F] transition-colors group-hover:text-[#1C3FA0]">{c.client}</span>
              <span className="block text-[14px] text-[#424245]">{c.title}</span>
              <span className="mt-3 block text-[24px] font-bold leading-none tracking-[-0.02em] text-[#1C3FA0]">{c.metric}</span>
              <span className="mt-1 block text-[13px] text-[#6E6E73]">{c.metricLabel}</span>
            </Link>
          </Reveal>
        ))}
      </ol>
    </div>
  </section>
);

export const ImpactView = () => {
  const [filter, setFilter] = useState("All");
  const list = filter === "All" ? CASES : CASES.filter((c) => c.category === filter);
  return (
    <div data-testid="pedigree-page">
      <PageHero testId="pedigree-hero" overline="Founder Pedigree" title="Founder's prior delivery pedigree."
        body="National-scale programs our founder architected and delivered before founding PramIQ. They shape how we build InspectionIQ and our AI-enabled DSS frameworks — and are not presented as PramIQ corporate clients." />
      <Timeline />
      <section className="bg-white pb-[88px] lg:pb-[140px]">
        <div className="wrap">
          <Reveal className="mb-10 flex flex-wrap gap-2">
            {CASE_FILTERS.map((f) => (
              <button key={f} onClick={() => setFilter(f)} data-testid={`pedigree-filter-${f.toLowerCase().replace(/[^a-z]+/g, "-")}`}
                className={`relative min-h-[44px] rounded-full px-5 text-[14px] font-medium transition-colors ${filter === f ? "text-white" : "bg-[#F5F5F7] text-[#424245] hover:text-[#1D1D1F]"}`}>
                {filter === f && <motion.span layoutId="pedigree-pill" className="absolute inset-0 rounded-full bg-[#1C3FA0]" />}
                <span className="relative">{f}</span>
              </button>
            ))}
          </Reveal>
          <AnimatePresence mode="popLayout">{list.map((c, i) => <Case key={c.slug} c={c} i={i} />)}</AnimatePresence>
        </div>
      </section>
      <ClosingCTA testId="pedigree-closing-cta" />
    </div>
  );
};
