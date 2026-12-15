import Link from "next/link";
import { PageHero } from "@/components/site/Sections";

export default function CareersPage() {
  return (
    <div data-testid="utility-page">
      <PageHero testId="utility-hero" overline="PramIQ" title="Careers" body="Join the team engineering intelligence for the physical world.">
        <p className="caption mb-8">[Open roles to be added] — meanwhile, write to sales@pramiq.in.</p>
        <Link href="/" className="pill-btn" data-testid="utility-home-link">Back to home</Link>
      </PageHero>
      <div className="h-24" />
    </div>
  );
}
