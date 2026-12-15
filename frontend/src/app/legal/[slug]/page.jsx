import Link from "next/link";
import { notFound } from "next/navigation";
import legal from "@/data/legal.json";
import { Reveal, Overline } from "@/components/site/Motion";
import { LegalBody } from "@/components/site/LegalRender";
import { LEGAL_DOCS } from "@/components/site/legalRoutes";
import { getRouteMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/site/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export const dynamicParams = false;

export function generateStaticParams() {
  return LEGAL_DOCS.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return getRouteMetadata(`/legal/${slug}`);
}

const fmt = (d) => new Date(`${d}T00:00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

const Toc = ({ toc, prefix = "legal-toc" }) => (
  <nav aria-label="On this page">
    <p className="caption mb-4 uppercase tracking-[0.08em]">On this page</p>
    <ul className="space-y-2.5">
      {toc.map((t) => (
        <li key={t.id}><a href={`#${t.id}`} className="text-[14px] leading-snug text-[#424245] transition-colors hover:text-[#1C3FA0]" data-testid={`${prefix}-${t.id}`}>{t.label}</a></li>
      ))}
    </ul>
  </nav>
);

export default async function LegalPage({ params }) {
  const { slug } = await params;
  const meta = LEGAL_DOCS.find((d) => d.slug === slug);
  const doc = meta && legal.docs[meta.key];
  if (!doc) notFound();
  const page = legal.pages[slug];

  return (
    <div data-testid={`legal-page-${slug}`}>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Legal", path: "/legal/privacy-notice" },
          { name: doc.pageTitle, path: `/legal/${slug}` },
        ])}
      />
      <section className="bg-white pb-12 pt-36 lg:pb-16 lg:pt-44">
        <div className="wrap">
          <Reveal><Overline>Legal</Overline></Reveal>
          <Reveal delay={0.05}><h1 className="h1 mt-5" data-testid="legal-title">{doc.pageTitle}</h1></Reveal>
          <Reveal delay={0.1}><p className="body mt-5 max-w-[620px]">{doc.summaryLine}</p></Reveal>
          <Reveal delay={0.12}><p className="caption mt-4" data-testid="legal-version">Version {page.version} · Last updated {fmt(page.lastUpdated)} · Effective {legal.company.effectiveDate}</p></Reveal>
          <Reveal delay={0.15} className="mt-10 flex flex-wrap gap-2">
            {LEGAL_DOCS.map((d) => (
              <Link key={d.slug} href={d.path} data-testid={`legal-tab-${d.slug}`}
                className={`inline-flex min-h-[44px] items-center rounded-full px-5 text-[14px] font-medium transition-colors ${d.slug === slug ? "bg-[#1C3FA0] text-white" : "bg-[#F5F5F7] text-[#424245] hover:text-[#1D1D1F]"}`}>{d.label}</Link>
            ))}
          </Reveal>
        </div>
      </section>
      <section className="bg-white pb-[88px] lg:pb-[140px]">
        <div className="wrap grid grid-cols-1 gap-12 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <details className="rounded-[20px] bg-[#F5F5F7] p-5 lg:hidden" data-testid="legal-toc-mobile">
              <summary className="cursor-pointer text-[15px] font-medium text-[#1D1D1F]">On this page</summary>
              <div className="mt-4"><Toc toc={doc.toc} prefix="legal-toc-m" /></div>
            </details>
            <div className="sticky top-28 hidden lg:block"><Toc toc={doc.toc} /></div>
          </aside>
          <article className="max-w-[760px] lg:col-span-8 lg:col-start-5" data-testid="legal-body">
            <LegalBody nodes={doc.c} />
          </article>
        </div>
      </section>
    </div>
  );
}
