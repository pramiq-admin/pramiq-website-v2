"use client";

import { motion } from "framer-motion";
import { EDGE_STEPS } from "@/data/content";
import { Reveal } from "@/components/site/Motion";
import { SectionHead } from "@/components/site/Sections";

const ease = [0.16, 1, 0.3, 1];

const EdgeIcon = ({ i }) => {
  const draw = {
    initial: { pathLength: 0 },
    whileInView: { pathLength: 1 },
    viewport: { once: true },
    transition: { duration: 1.4, delay: 0.2 + i * 0.25, ease },
  };
  const paths = [
    ["M12 46 40 32l28 14-28 14z", "M12 36 40 22l28 14", "M12 26 40 12l28 14"],
    ["M40 10 66 25v30L40 70 14 55V25z", "M40 28 52 35v14l-12 7-12-7V35z", "M40 10v18M66 25l-14 10M14 25l14 10"],
    ["M14 66V44M30 66V32M46 66V38M62 66V18", "M10 66h60", "M52 12l10 6-10 6"],
  ][i];
  return (
    <svg viewBox="0 0 80 80" className="h-20 w-20" fill="none" strokeLinejoin="round" strokeLinecap="round">
      {paths.map((d, k) => (
        <motion.path key={k} d={d} stroke={k === 0 ? "#1C3FA0" : "#3D3D3D"} strokeWidth="1.6" {...draw} />
      ))}
    </svg>
  );
};

export const HomeEdge = () => (
  <section className="section bg-white" data-testid="pramiq-edge-section">
    <div className="wrap">
      <SectionHead overline="The PramIQ Edge" title="From fragmented feeds to quantified governance." />
      <div className="relative mt-16 grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-8 lg:mt-24">
        <motion.div
          className="absolute left-0 right-0 top-10 hidden h-px origin-left bg-[#1C3FA0]/25 md:block"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, ease }}
        />
        {EDGE_STEPS.map((s, i) => (
          <Reveal key={s.n} delay={i * 0.15} className="relative">
            <div className="inline-flex bg-white pr-6"><EdgeIcon i={i} /></div>
            <p className="mt-8 text-[13px] font-semibold text-[#1C3FA0]">{s.n}</p>
            <h3 className="h3 mt-2">{s.t}</h3>
            <p className="mt-3 max-w-[340px] text-[16px] leading-relaxed text-[#424245]">{s.d}</p>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
