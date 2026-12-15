import Link from "next/link";
import { notFound } from "next/navigation";
import { FRAMEWORKS, SECTORS, fwPath } from "@/data/content";
import { Reveal, Overline } from "@/components/site/Motion";
import { BriefButton } from "@/components/site/Pill";
import { ClosingCTA, SectionHead } from "@/components/site/Sections";
import { SectorParallax } from "@/components/site/SectorParallax";
import { getRouteMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/site/JsonLd";
import { breadcrumbSchema, sectorServiceSchema } from "@/lib/schema";

export const dynamicParams = false;

export function generateStaticParams() {
  return SECTORS.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return getRouteMetadata(`/sectors/${slug}`);
}

const Strip = ({ s, fws }) => {
  const cols = [
    { k: "Field Challenge", v: s.challenge },
    { k: "PramIQ Product / DSS Module", v: fws.map((f) => `${f.name} — ${f.coreCapability}`).join(" ") },
    { k: s.reference.startsWith("Founder") ? "Founder Pedigree Outcome" : "Target Outcome", v: s.outcome },
  ];
  return (
    <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-3 lg:mt-20">
      {cols.map((c, i) => (
        <Reveal key={c.k} delay={i * 0.1} className="h-full">
          <div className={`flex h-full flex-col rounded-[24px] p-8 lg:p-10 ${i === 2 ? "bg-[#1C3FA0] text-white" : "bg-[#F5F5F7]"}`} data-testid={`sector-strip-${i}`}>
            <p className={`text-[13px] font-semibold uppercase tracking-[0.08em] ${i === 2 ? "text-white/80" : "text-[#1C3FA0]"}`}>0{i + 1} · {c.k}</p>
            <p className={`mt-8 text-[19px] leading-[1.5] tracking-[-0.01em] ${i === 2 ? "text-white" : "text-[#1D1D1F]"}`}>{c.v}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
};

export default async function SectorDetailPage({ params }) {
  const { slug } = await params;
  const s = SECTORS.find((x) => x.slug === slug);
  if (!s) notFound();
  const fws = FRAMEWORKS.filter((f) => s.frameworks.includes(f.name));

  return (
    <div data-testid={`sector-page-${s.slug}`}>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Sectors", path: "/sectors" },
          { name: s.name, path: `/sectors/${s.slug}` },
        ])}
      />
      <JsonLd data={sectorServiceSchema(s)} />
      <section className="bg-white pb-12 pt-36 lg:pt-44">
        <div className="wrap">
          <Reveal immediate><Link href="/sectors" className="caption hover:text-[#1C3FA0]">Sectors /</Link></Reveal>
          <Reveal immediate><h1 className="h1 mt-4 max-w-[900px]" data-testid="sector-title">{s.name}</h1></Reveal>
          <div className="mt-8 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <Reveal immediate><p className="body max-w-[600px]">{s.summary}</p></Reveal>
            <Reveal immediate><BriefButton label="Contact Sales" inquiryType={fws[0]?.name || "General Inquiry"} testId="sector-hero-cta" cta={`sector-${s.slug}`} /></Reveal>
          </div>
        </div>
      </section>
      <SectorParallax image={s.image} alt={s.imageAlt || s.name} />
      <section className="section bg-white">
        <div className="wrap">
          <SectionHead overline="Challenge → Architecture → Outcome" title="From field reality to measurable result." />
          <Strip s={s} fws={fws} />
        </div>
      </section>
      <section className="section bg-[#F5F5F7]" data-testid="sector-use-cases">
        <div className="wrap grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Overline>Use cases</Overline>
            <h2 className="h2 mt-4">Where PramIQ applies.</h2>
            <p className="body mt-5">{s.reference}</p>
            <div className="mt-8 flex flex-wrap gap-2">
              {fws.map((f) => <Link key={f.slug} href={fwPath(f)} className="pill-btn !min-h-[40px] !px-5 !py-2 !text-[14px]" data-testid={`sector-framework-${f.slug}`}>{f.name}</Link>)}
            </div>
          </div>
          <ul className="lg:col-span-7">
            {s.useCases.map((u, i) => (
              <Reveal as="li" key={u} delay={i * 0.05} className="flex items-baseline gap-5 border-b border-black/[0.08] py-6 text-[19px] text-[#1D1D1F] first:pt-0">
                <span className="text-[13px] font-semibold text-[#1C3FA0]">0{i + 1}</span>{u}
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
      <ClosingCTA inquiryType={fws[0]?.name} testId="sector-closing-cta" />
    </div>
  );
}
