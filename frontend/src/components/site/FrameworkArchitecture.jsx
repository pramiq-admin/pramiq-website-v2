"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SectionHead } from "@/components/site/Sections";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const ARCH_TABS = [
  { k: "inputs", l: "Sensors & Data Inputs" },
  { k: "models", l: "AI Models" },
  { k: "outputs", l: "Outputs" },
];

export const FrameworkArchitecture = ({ f }) => {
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
              <AccordionContent forceMount className="text-[16px] leading-relaxed text-[#424245] data-[state=closed]:hidden">{f.techStack.join(", ")}.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="clients" className="border-black/[0.08]">
              <AccordionTrigger className="text-[17px] font-medium hover:no-underline" data-testid="spec-acc-clients">Who it's built for</AccordionTrigger>
              <AccordionContent forceMount className="text-[16px] leading-relaxed text-[#424245] data-[state=closed]:hidden">{f.clients}.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="deploy" className="border-black/[0.08]">
              <AccordionTrigger className="text-[17px] font-medium hover:no-underline" data-testid="spec-acc-deploy">Deployment & security</AccordionTrigger>
              <AccordionContent forceMount className="text-[16px] leading-relaxed text-[#424245] data-[state=closed]:hidden">Cloud-native, edge-capable and data-agnostic. Government-grade TLS 1.3 encryption, encryption at rest, RBAC and Indian data residency readiness.</AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>
    </section>
  );
};
