import Link from "next/link";
import { PageHero } from "@/components/site/Sections";

export default function InsightsPage() {
  return (
    <div data-testid="utility-page">
      <PageHero testId="utility-hero" overline="PramIQ" title="Insights / News" body="Insights and news from PramIQ are coming soon.">
        <p className="caption mb-8">[Insights content to be added]</p>
        <Link href="/" className="pill-btn" data-testid="utility-home-link">Back to home</Link>
      </PageHero>
      <div className="h-24" />
    </div>
  );
}
