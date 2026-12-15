import { ImpactView } from "@/components/pages/ImpactView";
import { getRouteMetadata } from "@/lib/seo";

export const metadata = getRouteMetadata("/pedigree");

export default function PedigreePage() {
  return <ImpactView />;
}
