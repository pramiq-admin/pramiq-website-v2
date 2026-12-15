import Link from "next/link";
import { PageHero } from "@/components/site/Sections";
import { JsonLd } from "@/components/site/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata = {
  title: { absolute: "Insights & News | PramIQ Technologies" },
  description:
    "Insights, announcements and technical updates from PramIQ Technologies on AI-enabled infrastructure inspection and decision support systems.",
  alternates: { canonical: "https://www.pramiq.in/insights" },
  robots: { index: false, follow: true },
};

export default function InsightsPage() {
  return (
    <div data-testid="utility-page">
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Insights / News", path: "/insights" }])} />
      <PageHero testId="utility-hero" overline="PramIQ" title="Insights / News" body="Insights and news from PramIQ are coming soon.">
        <p className="caption mb-8">[Insights content to be added]</p>
        <Link href="/" className="pill-btn" data-testid="utility-home-link">Back to home</Link>
      </PageHero>
      <div className="h-24" />
    </div>
  );
}
