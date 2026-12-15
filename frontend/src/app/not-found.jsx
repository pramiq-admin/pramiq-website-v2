import Link from "next/link";
import { PageHero } from "@/components/site/Sections";

export default function NotFound() {
  return (
    <div data-testid="utility-page">
      <PageHero testId="utility-hero" overline="PramIQ" title="Page not found" body="The page you're looking for doesn't exist.">
        <Link href="/" className="pill-btn" data-testid="utility-home-link">Back to home</Link>
      </PageHero>
      <div className="h-24" />
    </div>
  );
}
