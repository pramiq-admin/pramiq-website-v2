import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { FRAMEWORKS, TECH_STACK } from "@/data/content";
import { Reveal } from "@/components/site/Motion";
import { BriefButton } from "@/components/site/Pill";
import { ClosingCTA, PageHero, SectionHead } from "@/components/site/Sections";
import { getRouteMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/site/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata = getRouteMetadata("/frameworks");

const DSS = FRAMEWORKS.filter((f) => !f.product);

const Row = ({ f, i }) => (
  <Reveal delay={i * 0.05}>
    <Link href={`/frameworks/${f.slug}`} data-testid={`frameworks-row-${f.slug}`}
      className="group grid grid-cols-1 items-center gap-6 border-b border-black/[0.08] py-10 md:grid-cols-12 lg:py-12">
      <div className="md:col-span-5">
        <p className="caption">0{i + 1}</p>
        <h2 className="mt-2 text-[36px] font-semibold tracking-[-0.03em] text-[#1D1D1F] transition-colors duration-300 group-hover:text-[#1C3FA0] lg:text-[52px]">{f.name}</h2>
      </div>
      <div className="md:col-span-5">
        <p className="text-[17px] leading-relaxed text-[#424245]">{f.coreCapability}</p>
        <p className="mt-2 text-[14px] text-[#6E6E73]">{f.techStack.join(" · ")}</p>
      </div>
      <div className="flex md:col-span-2 md:justify-end">
        <div className="relative h-20 w-28 overflow-hidden rounded-2xl">
          <Image src={f.image} alt="" fill sizes="112px" className="object-cover transition-transform duration-700 group-hover:scale-110" />
          <span className="absolute inset-0 flex items-center justify-center bg-[#1C3FA0]/0 transition-colors duration-300 group-hover:bg-[#1C3FA0]/70">
            <ArrowUpRight className="h-6 w-6 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </span>
        </div>
      </div>
    </Link>
  </Reveal>
);

export default function FrameworksPage() {
  return (
    <div data-testid="frameworks-page">
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Frameworks & Consulting", path: "/frameworks" }])} />
      <PageHero testId="frameworks-hero" overline="Frameworks & Consulting" title="Modular AI-enabled DSS. Configured through consulting."
        body="RoadIQ, EcoWatch, SecureIQ and UrbanWatch are modular AI-enabled Decision Support System accelerators — not finished, off-the-shelf products. We configure them to your programs, data and workflows through strategic technical consulting.">
        <BriefButton label="Discuss DSS & Consulting" inquiryType="AI Decision Support System (DSS) & Strategic Consultancy" testId="frameworks-hero-cta" cta="frameworks-hero" />
      </PageHero>
      <section className="bg-white pb-[88px] lg:pb-[140px]">
        <div className="wrap border-t border-black/[0.08]">{DSS.map((f, i) => <Row key={f.slug} f={f} i={i} />)}</div>
        <div className="wrap mt-12">
          <Link href="/products/inspectioniq" data-testid="frameworks-product-link" className="group flex flex-col gap-2 rounded-[24px] bg-[#F5F5F7] p-8 sm:flex-row sm:items-center sm:justify-between lg:p-10">
            <span><span className="caption">Looking for a ready-to-launch product?</span><span className="mt-1 block text-[22px] font-semibold tracking-[-0.02em] text-[#1D1D1F] group-hover:text-[#1C3FA0]">InspectionIQ — our flagship AI-enabled inspection platform</span></span>
            <ArrowUpRight className="h-6 w-6 shrink-0 text-[#1C3FA0]" />
          </Link>
        </div>
      </section>
      <section id="architecture" className="section bg-[#F5F5F7]" data-testid="core-architecture-section">
        <div className="wrap">
          <SectionHead overline="Core Architecture & Tech Stack" title="Designed for CTOs and Government Technical Evaluation Committees." />
          <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-2 lg:mt-20">
            {TECH_STACK.map((t, i) => (
              <Reveal key={t.t} delay={i * 0.06} className="h-full">
                <div className="flex h-full flex-col rounded-[24px] bg-white p-8 lg:p-10" data-testid={`tech-card-${i}`}>
                  <p className="text-[13px] font-semibold text-[#1C3FA0]">0{i + 1}</p>
                  <h3 className="h3 mt-6">{t.t}</h3>
                  <p className="mt-3 text-[16px] leading-relaxed text-[#424245]">{t.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <ClosingCTA testId="frameworks-closing-cta" />
    </div>
  );
}
