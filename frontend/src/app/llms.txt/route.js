import seo from "@/data/seo.json";
import { CONTACT, FRAMEWORKS, SECTORS, fwPath } from "@/data/content";

export const dynamic = "force-static";

export function GET() {
  const site = seo.site;
  const byPath = new Map(seo.routes.map((r) => [r.path, r]));

  const lineForPath = (p, fallbackHeading = p, fallbackDesc = "") => {
    const r = byPath.get(p);
    const heading = r?.heading || fallbackHeading;
    const desc = r?.description || fallbackDesc;
    return `- [${heading}](${site}${p}): ${desc}`;
  };

  const mainPaths = ["/", "/pedigree", "/partners", "/about", "/about/team", "/contact"];
  const mainLines = mainPaths.map((p) => lineForPath(p)).join("\n");

  const productAndFrameworkLines = FRAMEWORKS.map((f) =>
    lineForPath(fwPath(f), f.name, `${f.tagline} ${f.coreCapability}`)
  ).join("\n");

  const sectorLines = SECTORS.map((s) =>
    lineForPath(`/sectors/${s.slug}`, s.name, `${s.summary} With ${s.frameworks.join(" + ")}.`)
  ).join("\n");

  const body = `# PramIQ Technologies Private Limited

> Intelligence, Quantified. A Noida-based deep-tech startup building AI-enabled products (InspectionIQ), AI-driven Decision Support Systems (DSS) and predictive spatial analytics for physical infrastructure, backed by a founder with 20+ years of national-scale delivery experience.

## Main pages
${mainLines}

## Products & Frameworks
${productAndFrameworkLines}

## Sectors
${sectorLines}

## Contact
- Email: ${CONTACT.email}
- Phone: ${CONTACT.phone}
- Office: ${CONTACT.office}
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
