// Generates frontend/src/data/seo.json (per-route titles, descriptions, share images). Run: node scripts/gen-seo.mjs
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const fe = path.join(root, "frontend");
const tmp = path.join(root, "scripts", ".content.tmp.mjs");
fs.copyFileSync(path.join(fe, "src/data/content.js"), tmp);
const { FRAMEWORKS, SECTORS, TEAM } = await import(tmp);
fs.unlinkSync(tmp);
const legal = JSON.parse(fs.readFileSync(path.join(fe, "src/data/legal.json"), "utf8"));

const clip = (s, n = 160) => (s.length <= n ? s : s.slice(0, s.lastIndexOf(" ", n - 1)).replace(/[,;:—-]+$/, "") + "…");
const r = (p, title, description, img, overline, heading, extra = {}) => ({ path: p, title, description: clip(description), og: `/og/${p === "/" ? "home" : p.slice(1).replace(/\//g, "-")}.jpg`, src: img, overline, heading, ...extra });

const routes = [
  r("/", "AI-Enabled Products & Decision Support Systems | PramIQ", "A deep-tech startup building AI-enabled products, predictive spatial analytics and decision support systems that turn complex physical data into executive action.", "/industry/highway.webp", "AI-Enabled Products & Decision Support", "Engineering AI-Driven Intelligence for the Physical World"),
  r("/frameworks", "AI-Enabled DSS Frameworks & Consulting | PramIQ", "Modular AI-enabled Decision Support System accelerators — RoadIQ, EcoWatch, SecureIQ and UrbanWatch — configured to your programs through strategic technical consulting.", "/media/road.jpg", "Frameworks & Consulting", "Modular AI-Enabled DSS & Consulting"),
  ...FRAMEWORKS.map((f) => r(f.product ? "/products/inspectioniq" : `/frameworks/${f.slug}`, f.product ? `InspectionIQ: AI-Enabled Infrastructure Inspection Platform | PramIQ` : `${f.name}: AI-Enabled DSS for ${f.kpiTitle} | PramIQ`, `${f.tagline} ${f.coreCapability}`, f.image, f.product ? "Flagship AI-Enabled Product" : "Modular AI-Enabled DSS Framework", `${f.name}`, { sub: f.coreCapability })),
  r("/sectors", "Infrastructure Sectors | PramIQ Technologies", "AI-enabled inspection, decision support and predictive spatial analytics for roads & highways, power & renewables, oil & gas, mining, and urban development & forestry.", "/industry/power.webp", "Sectors", "Intelligence for every asset class"),
  ...SECTORS.map((s) => r(`/sectors/${s.slug}`, `${s.name} — AI-Enabled Infrastructure Intelligence | PramIQ`, `${s.summary} With ${s.frameworks.join(" + ")}. ${s.reference}.`, s.image, `Sector · ${s.frameworks.join(" + ")}`, s.name, { sub: s.summary })),
  r("/pedigree", "Founder's Prior Delivery Pedigree | PramIQ", "Before founding PramIQ, our founder architected and delivered national-scale AI, GIS and decision-support programs: NHAI • Roads & Highways, NTPC • Power & Renewables, IOCL • Oil & Gas, NMCG • Water & Environment, DILRMP • Urban & Land Governance.", "/industry/oilgas.webp", "Founder's Prior Delivery Pedigree", "Founder Pedigree: 20+ Years of National-Scale Delivery"),
  r("/partners", "Partners & JVs for System Integrators | PramIQ", "InspectionIQ plus modular AI-enabled DSS accelerators and architecture consulting that help Prime Contractors meet complex technical mandates with reduced R&D risk.", "/industry/mining.webp", "Partners & JVs", "Technical IP for System Integrators & Prime Contractors"),
  r("/about", "About PramIQ Technologies — Company & Vision", "An agile, founder-led deep-tech startup in Noida, India, building AI-enabled products and AI-enabled Decision Support Systems with computer vision, GeoAI and predictive spatial analytics.", "/industry/urban.webp", "About · Company & Vision", "AI-enabled products. AI-enabled decisions."),
  r("/about/team", "Leadership & Team | PramIQ Technologies", "Meet the founder-led PramIQ team building AI-enabled products and decision support systems — led by a founder with 20+ years of national-scale delivery experience.", TEAM[0].image, "Leadership & Team", "The minds behind PramIQ", { team: TEAM.map((t) => t.image) }),
  ...TEAM.map((t) => r(`/about/team/${t.slug}`, `${t.name}, ${t.role} | PramIQ Technologies`, t.headline || t.bio[0], t.image, t.role, t.name, { sub: t.tag, portrait: true })),
  r("/contact", "Contact Sales | PramIQ Technologies", "Have a question about InspectionIQ, custom AI solutions, or partnerships? Our sales team will connect with you within 24 business hours. sales@pramiq.in · +91-9971015575 · Noida, India.", "/media/road.jpg", "Contact Sales", "Connect with Our Sales Team"),
  ...Object.entries(legal.docs).map(([, d]) => r(`/legal/${d.slug}`, `${d.pageTitle} | PramIQ Technologies`, d.metaDescription, null, "Legal", d.pageTitle, { sub: d.summaryLine, noindex: d.slug === "data-request" })),
];

fs.writeFileSync(path.join(fe, "src/data/seo.json"), JSON.stringify({ site: "https://www.pramiq.in", routes }, null, 1));

const today = new Date().toISOString().slice(0, 10);
const site = "https://www.pramiq.in";
const urls = routes.filter((x) => !x.noindex).map((x) => `  <url><loc>${site}${x.path}</loc><lastmod>${today}</lastmod></url>`).join("\n");
fs.writeFileSync(path.join(fe, "public/sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);

const line = (x) => `- [${x.heading}](${site}${x.path}): ${x.description}`;
const group = (pre) => routes.filter((x) => x.path.startsWith(pre)).map(line).join("\n");
fs.writeFileSync(path.join(fe, "public/llms.txt"), `# PramIQ Technologies Private Limited

> Intelligence, Quantified. A Noida-based deep-tech startup building AI-enabled products (InspectionIQ), AI-driven Decision Support Systems (DSS) and predictive spatial analytics for physical infrastructure, backed by a founder with 20+ years of national-scale delivery experience.

## Main pages
${["/", "/pedigree", "/partners", "/about", "/about/team", "/contact"].map((p) => line(routes.find((x) => x.path === p))).join("\n")}

## Products & Frameworks
${routes.filter((x) => x.path.startsWith("/products/") || x.path.startsWith("/frameworks/")).map(line).join("\n")}

## Sectors
${group("/sectors/")}

## Contact
- Email: sales@pramiq.in
- Phone: +91-9971015575
- Office: NetEdge Tower, C - 56/39, C Block, Phase 2, Industrial Area, Sector 62, Noida, Uttar Pradesh 201309
`);
console.log("routes:", routes.length);
