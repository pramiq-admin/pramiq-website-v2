import Link from "next/link";
import { LEADERSHIP_PROGRAMS, EDGE_STEPS } from "@/data/content";
import { Reveal, Overline } from "@/components/site/Motion";
import { TextLink } from "@/components/site/Pill";
import { ClosingCTA, PageHero, SectionHead } from "@/components/site/Sections";
import { GovernanceGrid } from "@/components/site/Trust";
import { getRouteMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/site/JsonLd";
import { aboutPageSchema, breadcrumbSchema } from "@/lib/schema";

export const metadata = getRouteMetadata("/about");

const VALUES = [
  { t: "Who we are", d: "PramIQ Technologies Private Limited is an agile, founder-led deep-tech startup building AI-enabled products and AI-enabled Decision Support Systems powered by computer vision, GeoAI and predictive spatial analytics." },
  { t: "Our mission", d: "To engineer quantified, predictive intelligence for critical physical infrastructure." },
  { t: "Our vision", d: "To bridge the gap between fragmented physical assets and centralized, data-driven decision-making." },
];

export default function AboutPage() {
  return (
    <div data-testid="company-page">
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])} />
      <JsonLd data={aboutPageSchema()} />
      <PageHero testId="company-hero" overline="About · Company & Vision" title="AI-enabled products. AI-enabled decisions."
        body="An agile, founder-led deep-tech startup headquartered in Noida, India. We pair a flagship AI-enabled product, InspectionIQ, with modular AI-enabled Decision Support System frameworks and strategic technical consulting — closing the gap between fragmented physical infrastructure and actionable governance." />
      <section className="bg-white pb-[88px] lg:pb-[140px]">
        <div className="wrap grid grid-cols-1 gap-4 md:grid-cols-3">
          {VALUES.map((v, i) => (
            <Reveal key={v.t} delay={i * 0.08} className="h-full">
              <div className="pearl-card h-full" data-testid={`company-value-${i}`}>
                <Overline>{v.t}</Overline>
                <p className="mt-6 text-[20px] leading-[1.45] tracking-[-0.01em] text-[#1D1D1F]">{v.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="section bg-[#F5F5F7]" data-testid="company-edge">
        <div className="wrap grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5"><SectionHead overline="The PramIQ Edge" title="Transforming raw data into scalable, predictive intelligence." body="We transform raw data from Drone, Satellite, and IoT sources into scalable, predictive intelligence for global industries — by integrating advanced AI, Computer Vision, and Geospatial Analytics." /></div>
          <div className="space-y-4 lg:col-span-7">
            {EDGE_STEPS.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.08}>
                <div className="flex gap-6 rounded-[24px] bg-white p-8"><span className="text-[13px] font-semibold text-[#1C3FA0]">{s.n}</span><div><h3 className="h3">{s.t}</h3><p className="mt-2 text-[16px] text-[#424245]">{s.d}</p></div></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section bg-white" data-testid="company-leadership">
        <div className="wrap">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHead overline="Founder's Prior Delivery Pedigree" title="A founder with 20+ years of national-scale delivery." body="Before founding PramIQ, our founder spent over 20 years in application design, architecture and high-stakes digital transformation. The programs below are his prior delivery pedigree, not PramIQ client engagements." />
            <Reveal><TextLink to="/about/team" testId="company-team-link">Meet the team</TextLink></Reveal>
          </div>
          <div className="mt-14 lg:mt-20">
            {LEADERSHIP_PROGRAMS.map((p, i) => (
              <Reveal key={p.org} delay={i * 0.04} className="grid grid-cols-1 gap-2 border-t border-black/[0.08] py-7 md:grid-cols-12">
                <p className="text-[19px] font-semibold tracking-[-0.01em] text-[#1D1D1F] md:col-span-5">{p.org}</p>
                <p className="text-[16px] text-[#424245] md:col-span-7">{p.d}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10"><Link href="/about/team" className="pill-btn" data-testid="company-team-cta">Leadership & Team</Link></Reveal>
        </div>
      </section>
      <GovernanceGrid testId="company-governance" />
      <ClosingCTA testId="company-closing-cta" />
    </div>
  );
}
