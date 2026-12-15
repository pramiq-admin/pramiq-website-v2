import { HomeView } from "@/components/pages/HomeView";
import { getRouteMetadata } from "@/lib/seo";

export const metadata = getRouteMetadata("/");

export default function HomePage() {
  return <HomeView />;
}
