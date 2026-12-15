import { notFound, redirect } from "next/navigation";
import { FRAMEWORKS } from "@/data/content";
import { FrameworkDetailView } from "@/components/pages/FrameworkDetailView";
import { getRouteMetadata } from "@/lib/seo";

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
  return <FrameworkDetailView f={f} />;
}
