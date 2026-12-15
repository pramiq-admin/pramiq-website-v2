import { ENGAGEMENT_MODELS, PARTNER_EDGE } from "@/data/content";
import { Reveal } from "@/components/site/Motion";
import { BriefButton } from "@/components/site/Pill";
import { ClosingCTA, PageHero, SectionHead } from "@/components/site/Sections";
import { getRouteMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/site/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata = getRouteMetadata("/partners");

export default function PartnersPage() {
  return (
    <div data-testid="partners-page">
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Partners & JVs", path: "/partners" }])} />
      <PageHero testId="partners-hero" overline="Partners & JVs · Prime Contractor Gateway" title="Technical IP for Global System Integrators and Prime Contractors."
        body="InspectionIQ, our flagship AI-enabled product, plus modular AI-enabled DSS accelerators and strategic architecture consulting — helping Prime Contractors meet complex technical mandates with reduced R&D risk.">
        <div className="flex flex-wrap gap-3">
          <BriefButton label="Discuss a Partnership" inquiryType="Prime Contractor / System Integrator Partnership" testId="partners-hero-cta" cta="partners-hero" />
          <BriefButton variant="ghost" label="Schedule a Capabilities Walkthrough" inquiryType="Prime Contractor / System Integrator Partnership" testId="partners-walkthrough-cta" cta="partners-walkthrough" />
        </div>
      </PageHero>
      <section className="section bg-[#F5F5F7]" data-testid="engagement-models">
        <div className="wrap">
          <SectionHead overline="Engagement Models" title="Four ways to bring PramIQ into your bid." />
          <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-2 lg:mt-20">
            {ENGAGEMENT_MODELS.map((m, i) => (
              <Reveal key={m.t} delay={i * 0.06} className="h-full">
                <div className="group flex h-full min-h-[260px] flex-col justify-between rounded-[24px] bg-white p-8 transition-transform duration-500 hover:-translate-y-1 lg:p-10" data-testid={`engagement-card-${i}`}>
                  <span className="text-[64px] font-bold leading-none tracking-[-0.04em] text-[#F5F5F7] transition-colors duration-500 group-hover:text-[#1C3FA0]/15">0{i + 1}</span>
                  <div><h3 className="h3">{m.t}</h3><p className="mt-3 text-[16px] leading-relaxed text-[#424245]">{m.d}</p></div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section bg-white">
        <div className="wrap">
          <SectionHead overline="Why partners choose PramIQ" title="Win and deliver complex mandates." />
          <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-3 lg:mt-20">
            {PARTNER_EDGE.map((p, i) => (
              <Reveal key={p.t} delay={i * 0.08} className="border-t border-[#1D1D1F] pt-6">
                <h3 className="h3">{p.t}</h3><p className="mt-3 text-[16px] leading-relaxed text-[#424245]">{p.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <ClosingCTA title="Co-bid with an architecture-first partner." label="Discuss a Partnership" inquiryType="Prime Contractor / System Integrator Partnership" testId="partners-closing-cta" />
    </div>
  );
}
