import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SECTORS } from "@/data/content";
import { Reveal } from "@/components/site/Motion";
import { ClosingCTA, PageHero } from "@/components/site/Sections";
import { getRouteMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/site/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata = getRouteMetadata("/sectors");

export default function SectorsPage() {
  return (
    <div data-testid="sectors-page">
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Sectors", path: "/sectors" }])} />
      <PageHero testId="sectors-hero" overline="Sectors" title="Intelligence for every asset class that keeps a nation moving."
        body="Each sector follows one clear path: the field challenge, the PramIQ product or DSS framework, and the outcome." />
      <section className="bg-white pb-[88px] lg:pb-[140px]">
        <div className="wrap grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-6">
          {SECTORS.map((s, i) => (
            <Reveal key={s.slug} delay={i * 0.05} className="lg:col-span-2">
              <Link href={`/sectors/${s.slug}`} data-testid={`sector-card-${s.slug}`} className="group relative block aspect-[4/5] overflow-hidden rounded-[24px] bg-[#1D1D1F] sm:aspect-[4/3] lg:aspect-auto lg:h-[460px]">
                <Image src={s.image} alt={s.imageAlt || s.name} fill sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover opacity-85 transition-transform duration-[1.2s] ease-out group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-7 lg:p-9">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-white/80">{s.frameworks.join(" + ")}</p>
                  <h2 className="mt-2 text-[26px] font-semibold tracking-[-0.02em] text-white lg:text-[30px]">{s.name}</h2>
                  <p className="mt-2 max-w-[440px] text-[15px] text-white/85">{s.summary}</p>
                </div>
                <span className="absolute right-6 top-6 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-[#1C3FA0] transition-transform duration-300 group-hover:rotate-45"><ArrowUpRight className="h-5 w-5" /></span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
      <ClosingCTA label="Scope a Solution" inquiryType="AI Decision Support System (DSS) & Strategic Consultancy" testId="sectors-closing-cta" />
    </div>
  );
}
