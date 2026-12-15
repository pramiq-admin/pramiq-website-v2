import Link from "next/link";
import { PageHero } from "@/components/site/Sections";
import { JsonLd } from "@/components/site/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata = {
  title: { absolute: "Careers | PramIQ Technologies" },
  description:
    "Explore career opportunities at PramIQ Technologies in Noida, building AI-enabled products, computer vision and geospatial decision support systems.",
  alternates: { canonical: "https://www.pramiq.in/careers" },
  robots: { index: false, follow: true },
};

export default function CareersPage() {
  return (
    <div data-testid="utility-page">
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Careers", path: "/careers" }])} />
      <PageHero testId="utility-hero" overline="PramIQ" title="Careers" body="Join the team engineering intelligence for the physical world.">
        <p className="caption mb-8">[Open roles to be added] — meanwhile, write to sales@pramiq.in.</p>
        <Link href="/" className="pill-btn" data-testid="utility-home-link">Back to home</Link>
      </PageHero>
      <div className="h-24" />
    </div>
  );
}
