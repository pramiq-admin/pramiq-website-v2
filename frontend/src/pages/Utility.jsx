import { Link, useLocation } from "react-router-dom";
import { PageHero } from "@/components/site/Sections";

const PAGES = {
  "/insights": ["Insights / News", "Insights and news from PramIQ are coming soon.", "[Insights content to be added]"],
  "/careers": ["Careers", "Join the team engineering intelligence for the physical world.", "[Open roles to be added] — meanwhile, write to sales@pramiq.in."],
  "/privacy": ["Privacy Policy", "How PramIQ Technologies handles your data under India's DPDP Act.", "[Privacy policy text to be migrated from the live site]"],
};

export default function Utility() {
  const { pathname } = useLocation();
  const [title, body, note] = PAGES[pathname] || ["Page not found", "The page you're looking for doesn't exist.", ""];
  return (
    <div data-testid="utility-page">
      <PageHero testId="utility-hero" overline="PramIQ" title={title} body={body}>
        {note && <p className="caption mb-8">{note}</p>}
        <Link to="/" className="pill-btn" data-testid="utility-home-link">Back to home</Link>
      </PageHero>
      <div className="h-24" />
    </div>
  );
}
