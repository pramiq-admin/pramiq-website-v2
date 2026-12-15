import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { DigitalTwin } from "@/components/site/DigitalTwin";
import { IntelligenceStage } from "@/components/site/IntelligenceStage";
import { MaskLines, Reveal, Overline } from "@/components/site/Motion";
import { BriefButton, TextLink } from "@/components/site/Pill";
import { ClosingCTA, SectionHead } from "@/components/site/Sections";
import { ClienteleBlock, TrustStrip } from "@/components/site/Trust";
import { CASES, EDGE_STEPS, ENGAGEMENT_MODELS, PEDIGREE, SECTORS } from "@/data/content";

const ease = [0.16, 1, 0.3, 1];

const Hero = () => {
  const ref = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 90, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 90, damping: 18 });
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <section ref={ref} onMouseMove={onMove} className="relative overflow-x-clip bg-white pb-20 pt-32 lg:pb-32 lg:pt-44" data-testid="hero-section">
      <div className="wrap grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-6">
        <div className="relative z-10 lg:col-span-7">
          <motion.p className="overline-tag" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }} data-testid="hero-overline">
            AI-Enabled Geospatial Intelligence
          </motion.p>
          <MaskLines testId="hero-headline" delay={0.15} lines={["Engineering", <>Intelligence<br className="sm:hidden" /> for the</>, "Physical World."]}
            className="mt-6 text-[36px] font-bold leading-[1.06] tracking-[-0.03em] text-[#1D1D1F] sm:text-[56px] lg:text-[60px] xl:text-[68px]" />
          <motion.p className="mt-7 max-w-[620px] text-[17px] leading-[1.6] text-[#424245] sm:text-[18px]" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.6, ease }} data-testid="hero-subheadline">
            PramIQ is a founder-led deep-tech company building AI-enabled products, AI-enabled Decision Support Systems and predictive spatial analytics that turn fragmented infrastructure data into decisions.
          </motion.p>
          <motion.div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.75, ease }}>
            <BriefButton label="Contact Sales" testId="hero-cta-request-brief" cta="hero" />
          </motion.div>
        </div>
        <motion.div className="relative lg:col-span-5" style={{ perspective: 1400 }}
          initial={{ opacity: 0, y: 40, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 1.4, delay: 0.3, ease }}>
          <motion.div style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}>
            <div className="lg:origin-left lg:scale-[1.28] xl:scale-[1.34]"><DigitalTwin scrollRef={ref} /></div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

const STATS = [
  { v: "20+", l: "Years of founder delivery experience" },
  { v: "50,000+ km", l: "Highways covered in founder's prior work" },
  { v: "5", l: "National programs in founder's pedigree" },
];

const AuthorityBar = () => (
  <section className="bg-[#F5F5F7] py-16 lg:py-24" data-testid="authority-bar">
    <div className="wrap grid grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-0">
      {STATS.map((s, i) => (
        <Reveal key={s.l} delay={i * 0.08} className={`sm:px-10 ${i ? "sm:border-l sm:border-black/[0.08]" : "sm:pl-0"}`}>
          <p className="whitespace-nowrap text-[44px] font-bold leading-none tracking-[-0.03em] text-[#1C3FA0] md:text-[40px] lg:text-[56px]" data-testid={`authority-stat-${i}`}>{s.v}</p>
          <p className="mt-3 text-[15px] text-[#424245]">{s.l}</p>
        </Reveal>
      ))}
    </div>
    <div className="wrap mt-16 lg:mt-24">
      <p className="caption mb-6 uppercase tracking-[0.08em]">Founder's prior delivery pedigree</p>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 lg:gap-4" data-testid="pedigree-strip">
        {PEDIGREE.map((p, i) => (
          <Reveal key={p.slug} delay={i * 0.05} className="h-full">
            <Link
              to={p.to}
              data-testid={`pedigree-tile-${p.slug}`}
              aria-label={`${p.org} — ${p.sector}`}
              className="group flex h-full flex-col items-center justify-between rounded-[20px] bg-white px-3 pb-4 pt-3.5 text-center transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_-16px_rgba(29,29,31,0.16)]"
            >
              <div className="flex h-[104px] w-full items-center justify-center">
                <img
                  src={p.logo}
                  alt={p.alt}
                  width={540}
                  height={320}
                  loading="lazy"
                  data-testid={`pedigree-logo-${p.slug}`}
                  className="h-24 w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="mt-2.5 w-full border-t border-black/[0.06] pt-2.5">
                <p className="text-[13px] font-semibold leading-snug tracking-[-0.01em] text-[#1D1D1F] transition-colors group-hover:text-[#1C3FA0]">
                  {p.sector}
                </p>
                <p className="mt-0.5 text-[11px] font-medium uppercase tracking-[0.06em] text-[#6E6E73]">
                  {p.org}
                </p>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

const StageIntro = () => (
  <section className="bg-white pb-16 pt-[88px] lg:pb-24 lg:pt-[140px]">
    <div className="wrap"><SectionHead center overline="AI-Enabled Product & DSS Showcase" title="Raw field input in. Quantified intelligence out." body="Select InspectionIQ or a DSS framework, then drag across the frame to see how PramIQ turns unprocessed drone, thermal, sensor and CCTV feeds into decisions." /></div>
  </section>
);

const EdgeIcon = ({ i }) => {
  const draw = { initial: { pathLength: 0 }, whileInView: { pathLength: 1 }, viewport: { once: true }, transition: { duration: 1.4, delay: 0.2 + i * 0.25, ease } };
  const paths = [
    ["M12 46 40 32l28 14-28 14z", "M12 36 40 22l28 14", "M12 26 40 12l28 14"],
    ["M40 10 66 25v30L40 70 14 55V25z", "M40 28 52 35v14l-12 7-12-7V35z", "M40 10v18M66 25l-14 10M14 25l14 10"],
    ["M14 66V44M30 66V32M46 66V38M62 66V18", "M10 66h60", "M52 12l10 6-10 6"],
  ][i];
  return (
    <svg viewBox="0 0 80 80" className="h-20 w-20" fill="none" strokeLinejoin="round" strokeLinecap="round">
      {paths.map((d, k) => <motion.path key={k} d={d} stroke={k === 0 ? "#1C3FA0" : "#3D3D3D"} strokeWidth="1.6" {...draw} />)}
    </svg>
  );
};

const Edge = () => (
  <section className="section bg-white" data-testid="pramiq-edge-section">
    <div className="wrap">
      <SectionHead overline="The PramIQ Edge" title="From fragmented feeds to quantified governance." />
      <div className="relative mt-16 grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-8 lg:mt-24">
        <motion.div className="absolute left-0 right-0 top-10 hidden h-px origin-left bg-[#1C3FA0]/25 md:block" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.6, ease }} />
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

const Sectors = () => {
  const [hover, setHover] = useState(0);
  return (
    <section className="section bg-[#F5F5F7]" data-testid="home-sectors-section">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHead overline="Sectors" title="Built for the assets nations run on." />
          <Reveal><TextLink to="/sectors" testId="home-sectors-all">All sectors</TextLink></Reveal>
        </div>
        <div className="mt-14 grid grid-cols-1 gap-10 lg:mt-20 lg:grid-cols-12">
          <div className="lg:col-span-7">
            {SECTORS.map((s, i) => (
              <Link key={s.slug} to={`/sectors/${s.slug}`} onMouseEnter={() => setHover(i)} data-testid={`home-sector-${s.slug}`}
                className="group flex items-center gap-5 border-b border-black/[0.08] py-6 first:border-t lg:py-7">
                <img src={s.image} alt="" className="h-16 w-20 shrink-0 rounded-xl object-cover lg:hidden" loading="lazy" />
                <span className="hidden w-10 text-[13px] font-semibold text-[#6E6E73] lg:block">0{i + 1}</span>
                <span className="flex-1">
                  <span className={`block text-[22px] font-semibold tracking-[-0.02em] transition-colors duration-300 sm:text-[28px] ${hover === i ? "lg:text-[#1C3FA0]" : ""} text-[#1D1D1F]`}>{s.name}</span>
                  <span className="mt-1 block text-[14px] text-[#6E6E73]">{s.frameworks.join(" + ")} · {s.reference}</span>
                </span>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-[#1C3FA0] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            ))}
          </div>
          <div className="relative hidden lg:col-span-5 lg:block">
            <div className="sticky top-28 aspect-[4/5] overflow-hidden rounded-[24px] bg-[#1D1D1F]">
              {SECTORS.map((s, i) => (
                <motion.img key={s.slug} src={s.image} alt={s.name} className="absolute inset-0 h-full w-full object-cover"
                  initial={false} animate={{ opacity: hover === i ? 1 : 0, scale: hover === i ? 1 : 1.06 }} transition={{ duration: 0.8, ease }} />
              ))}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-7">
                <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-white/80">{SECTORS[hover].frameworks.join(" + ")}</p>
                <p className="mt-2 text-[17px] text-white">{SECTORS[hover].summary}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const CaseCard = ({ c, big }) => (
  <Link to={`/pedigree#${c.slug}`} data-testid={`home-pedigree-${c.slug}`}
    className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-[24px] bg-[#F5F5F7] p-8 transition-transform duration-500 hover:-translate-y-1 lg:p-10 ${big ? "min-h-[360px]" : "min-h-[300px]"}`}>
    <div>
      <p className="caption">{c.tag}</p>
      <p className="mt-2 text-[18px] font-semibold text-[#1D1D1F]">{c.client} • {c.title}</p>
    </div>
    <div>
      <p className={`font-bold leading-none tracking-[-0.03em] text-[#1C3FA0] ${big ? "text-[56px] lg:text-[72px]" : "text-[40px] lg:text-[48px]"}`}>{c.metric}</p>
      <p className="mt-3 text-[15px] text-[#424245]">{c.metricLabel}</p>
      <span className="mt-6 inline-flex items-center gap-1.5 text-[14px] font-medium text-[#1C3FA0]">View pedigree <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" /></span>
    </div>
  </Link>
);

const ImpactBento = () => (
  <section className="section bg-white" data-testid="home-pedigree-section">
    <div className="wrap">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHead overline="Founder's Prior Delivery Pedigree" title="Experience earned at national scale." body="Programs our founder architected and delivered before founding PramIQ. They inform how we build — they are not presented as PramIQ client engagements." />
        <Reveal><TextLink to="/pedigree" testId="home-pedigree-all">Founder Pedigree</TextLink></Reveal>
      </div>
      <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-2 lg:mt-20 lg:grid-cols-6">
        {CASES.map((c, i) => (
          <Reveal key={c.slug} delay={i * 0.06} className={i < 2 ? "lg:col-span-3" : i === 4 ? "md:col-span-2 lg:col-span-2" : "lg:col-span-2"}><CaseCard c={c} big={i < 2} /></Reveal>
        ))}
      </div>
    </div>
  </section>
);

const ProductSpotlight = () => (
  <section className="bg-white pb-[88px] lg:pb-[140px]" data-testid="home-product-spotlight">
    <div className="wrap">
      <Reveal className="grid grid-cols-1 overflow-hidden rounded-[24px] bg-[#1D1D1F] lg:grid-cols-2">
        <div className="p-8 sm:p-12 lg:p-16">
          <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#8FA8FF]">Flagship AI-Enabled Product</p>
          <h2 className="mt-4 text-[34px] font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-[44px]">InspectionIQ</h2>
          <p className="mt-5 text-[17px] leading-relaxed text-zinc-300">A ready-to-launch, generalized inspection platform for physical infrastructure — fusing LiDAR, Aerial, Drone, Thermal and 3D imagery into AI-detected defects and prioritized maintenance decisions.</p>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
            <BriefButton label="Book an InspectionIQ Demo" inquiryType="InspectionIQ" testId="home-product-demo" cta="home-product" className="!bg-white !text-[#1D1D1F]" />
          </div>
        </div>
        <img src="/media/solar.jpg" alt="InspectionIQ drone inspection of a solar array" loading="lazy" className="h-64 w-full object-cover sm:h-80 lg:h-full" />
      </Reveal>
    </div>
  </section>
);

const PrimeBanner = () => (
  <section className="bg-white pb-[88px] lg:pb-[140px]" data-testid="prime-contractor-banner">
    <div className="wrap">
      <Reveal className="grid grid-cols-1 gap-12 rounded-[24px] bg-[#F5F5F7] p-8 sm:p-12 lg:grid-cols-12 lg:p-16">
        <div className="lg:col-span-7">
          <Overline>Partners & JVs</Overline>
          <h2 className="h2 mt-4">Building for National-Scale Tenders? Partner with PramIQ.</h2>
          <p className="body mt-5">InspectionIQ and modular AI-enabled DSS accelerators that help System Integrators and Prime Contractors scope, win and deliver complex mandates with reduced R&D risk.</p>
          <Link to="/partners" data-testid="prime-banner-cta" className="pill-btn mt-10">Explore Partner & JV Models</Link>
        </div>
        <ul className="space-y-0 self-end lg:col-span-5">
          {ENGAGEMENT_MODELS.map((m, i) => (
            <li key={m.t} className="flex items-baseline gap-4 border-b border-black/[0.08] py-4 last:border-0">
              <span className="text-[13px] font-semibold text-[#1C3FA0]">0{i + 1}</span>
              <span className="text-[17px] font-medium text-[#1D1D1F]">{m.t}</span>
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  </section>
);

export default function Home() {
  return (
    <div data-testid="home-page">
      <Hero />
      <TrustStrip />
      <AuthorityBar />
      <ProductSpotlight />
      <ClienteleBlock testId="home-clientele" testPrefix="home-client" />
      <StageIntro />
      <IntelligenceStage />
      <Edge />
      <Sectors />
      <ImpactBento />
      <PrimeBanner />
      <ClosingCTA subtitle="Whether deploying InspectionIQ or scoping a custom AI Decision Support System, connect with our sales team to get started." testId="home-closing-cta" />
    </div>
  );
}
