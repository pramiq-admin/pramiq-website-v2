import { ImpactView } from "@/components/pages/ImpactView";
import { getRouteMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/site/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata = getRouteMetadata("/pedigree");

export default function PedigreePage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Founder Pedigree", path: "/pedigree" }])} />
      <ImpactView />
    </>
  );
}
