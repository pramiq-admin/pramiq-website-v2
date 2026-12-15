import { TeamView } from "@/components/pages/TeamView";
import { getRouteMetadata } from "@/lib/seo";

export const metadata = getRouteMetadata("/about/team");

export default function TeamPage() {
  return <TeamView member={null} />;
}
