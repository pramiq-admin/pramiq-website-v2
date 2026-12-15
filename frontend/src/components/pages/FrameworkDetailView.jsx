import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";
import { FRAMEWORKS, CASES, SECTORS, fwPath } from "@/data/content";
import { Reveal, Overline } from "@/components/site/Motion";
import { BriefButton, TextLink } from "@/components/site/Pill";
import { CompareSlider } from "@/components/site/CompareSlider";
import { ClienteleBlock } from "@/components/site/Trust";
import { ClosingCTA, SectionHead } from "@/components/site/Sections";
import { FrameworkArchitecture } from "@/components/site/FrameworkArchitecture";

const DemoBooking = dynamic(
  () => import("@/components/site/DemoBooking").then((m) => m.DemoBooking)
);

export const FrameworkDetailView = ({ f }) => {
  const isProduct = !!f.product;
  const c = CASES.find((x) => x.slug === f.caseSlug);
  const others = FRAMEWORKS.filter((x) => x.slug !== f.slug);
  const relatedSectors = SECTORS.filter((s) => s.frameworks.includes(f.name));

  return (
    <div data-testid={`framework-page-${f.slug}`}>
      <section className="bg-white pb-16 pt-36 lg:pb-24 lg:pt-44">
        <div className="wrap">
          <Reveal immediate><Link href={isProduct ? "/products/inspectioniq" : "/frameworks"} className="caption hover:text-[#1C3FA0]" data-testid="framework-breadcrumb">{isProduct ? "Products / Flagship AI-Enabled Product" : "Frameworks & Consulting / Modular AI-Enabled DSS"}</Link></Reveal>
          <Reveal immediate><h1 className="mt-4 text-[56px] font-bold leading-none tracking-[-0.04em] text-[#1D1D1F] sm:text-[80px] lg:text-[112px]" data-testid="framework-title">{f.name}</h1></Reveal>
          <div className="mt-8 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <Reveal immediate><p className="body max-w-[620px]">{f.tagline} {f.coreCapability}</p></Reveal>
            <Reveal immediate><BriefButton label={isProduct ? "Schedule a Live Product Demo" : "Discuss Custom Deployment"} inquiryType={f.name} testId="framework-hero-cta" cta={`framework-${f.slug}`} /></Reveal>
          </div>
          <Reveal immediate className="mt-14"><CompareSlider framework={f} className="lg:aspect-[21/9]" /></Reveal>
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
      <FrameworkArchitecture f={f} />
      {isProduct && <DemoBooking />}
      {c && (
        <section className="bg-white pb-[88px] lg:pb-[140px]" data-testid="framework-reference">
          <div className="wrap">
            <Reveal className="grid grid-cols-1 overflow-hidden rounded-[24px] bg-[#F5F5F7] lg:grid-cols-2">
              <Image src={c.image} alt={`${c.client} — ${c.title} infrastructure program`} width={1440} height={960} sizes="(max-width: 1024px) 100vw, 50vw" className="h-64 w-full object-cover lg:h-full" />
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
      {relatedSectors.length > 0 && (
        <section className="bg-white pb-6">
          <div className="wrap flex flex-wrap gap-2">
            <span className="caption mr-2 self-center">Applicable sectors</span>
            {relatedSectors.map((s) => <Link key={s.slug} href={`/sectors/${s.slug}`} className="pill-btn-ghost !min-h-[40px] !px-5 !py-2 !text-[14px]" data-testid={`framework-sector-${s.slug}`}>{s.name}</Link>)}
          </div>
        </section>
      )}
      <section className="bg-white pb-8">
        <div className="wrap flex flex-wrap gap-2">
          <span className="caption mr-2 self-center">{isProduct ? "DSS frameworks" : "Explore more"}</span>
          {others.map((o) => <Link key={o.slug} href={fwPath(o)} className="pill-btn-ghost !min-h-[40px] !px-5 !py-2 !text-[14px]" data-testid={`other-framework-${o.slug}`}>{o.name}</Link>)}
        </div>
      </section>
      <ClosingCTA label={isProduct ? "Book an InspectionIQ Demo" : "Discuss Custom Deployment"} inquiryType={f.name} testId="framework-closing-cta" />
    </div>
  );
};
