import { notFound, redirect } from "next/navigation";
import { FRAMEWORKS } from "@/data/content";
import { FrameworkDetailView } from "@/components/pages/FrameworkDetailView";
import { getRouteMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/site/JsonLd";
import { breadcrumbSchema, softwareApplicationSchema } from "@/lib/schema";

export const dynamicParams = false;

export function generateStaticParams() {
  return FRAMEWORKS.filter((f) => !f.product).map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return getRouteMetadata(`/frameworks/${slug}`);
}

export default async function FrameworkDetailPage({ params }) {
  const { slug } = await params;
  if (slug === "inspectioniq") redirect("/products/inspectioniq");
  const f = FRAMEWORKS.find((x) => x.slug === slug && !x.product);
  if (!f) notFound();
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Frameworks & Consulting", path: "/frameworks" },
          { name: f.name, path: `/frameworks/${f.slug}` },
        ])}
      />
      <JsonLd data={softwareApplicationSchema(f)} />
      <FrameworkDetailView f={f} />
    </>
  );
}
