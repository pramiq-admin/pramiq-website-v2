import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const seo = JSON.parse(fs.readFileSync(path.join(root, "src/data/seo.json"), "utf8"));
const outDir = path.join(root, "out");

const decode = (s = "") =>
  s
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");

const getMeta = (html, attr, key) => {
  const m =
    html.match(new RegExp(`<meta[^>]*${attr}=["']${key}["'][^>]*content=["']([^"']*)["']`, "i")) ||
    html.match(new RegExp(`<meta[^>]*content=["']([^"']*)["'][^>]*${attr}=["']${key}["']`, "i"));
  return m ? decode(m[1]) : null;
};

console.log("seo:check -> building static export...");
execSync("npm run build:export", { cwd: root, stdio: "inherit" });

const sitemapXml = fs.readFileSync(path.join(outDir, "sitemap.xml"), "utf8");
const sitemapUrls = new Set(
  [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim())
);

const seenTitles = new Set();
const seenDescs = new Set();
const failures = [];

for (const r of seo.routes) {
  const htmlFile = r.path === "/" ? path.join(outDir, "index.html") : path.join(outDir, `${r.path.slice(1)}.html`);
  if (!fs.existsSync(htmlFile)) {
    failures.push(`${r.path}: missing built HTML (${htmlFile})`);
    continue;
  }

  const html = fs.readFileSync(htmlFile, "utf8");
  const title = decode(html.match(/<title>([^<]*)<\/title>/i)?.[1] || "");
  const desc = getMeta(html, "name", "description") || "";
  const canonical = html.match(/<link[^>]*rel=["']canonical["'][^>]*href=["']([^"']*)["']/i)?.[1] || "";
  const robots = getMeta(html, "name", "robots") || "";
  const expectedCanonical = r.path === "/" ? seo.site : `${seo.site}${r.path}`;
  const expectedSitemapUrl = r.path === "/" ? `${seo.site}/` : `${seo.site}${r.path}`;

  if (!title) failures.push(`${r.path}: missing <title>`);
  if (title.length > 60) failures.push(`${r.path}: title > 60 chars (${title.length})`);
  if (seenTitles.has(title)) failures.push(`${r.path}: duplicate title "${title}"`);
  seenTitles.add(title);

  if (!desc) failures.push(`${r.path}: missing description`);
  const minDesc = r.noindex ? 80 : 120;
  if (desc.length < minDesc || desc.length > 160) {
    failures.push(`${r.path}: description length ${desc.length} outside ${minDesc}-160`);
  }
  if (seenDescs.has(desc)) failures.push(`${r.path}: duplicate description`);
  seenDescs.add(desc);

  if (canonical !== expectedCanonical) {
    failures.push(`${r.path}: canonical "${canonical}" !== "${expectedCanonical}"`);
  }

  if (r.noindex) {
    if (!robots.includes("noindex")) failures.push(`${r.path}: expected noindex robots, got "${robots}"`);
    if (sitemapUrls.has(expectedSitemapUrl) || sitemapUrls.has(expectedCanonical)) {
      failures.push(`${r.path}: noindex route present in sitemap.xml`);
    }
  } else {
    if (!robots.includes("index") || robots.includes("noindex")) {
      failures.push(`${r.path}: expected index robots, got "${robots}"`);
    }
    if (!sitemapUrls.has(expectedSitemapUrl)) {
      failures.push(`${r.path}: indexable route missing from sitemap.xml`);
    }
  }

  const h1Count = [...html.matchAll(/<h1\b[^>]*>/gi)].length;
  if (h1Count !== 1) failures.push(`${r.path}: expected 1 <h1>, found ${h1Count}`);

  const jsonLdBlocks = [...html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  if (!jsonLdBlocks.length) failures.push(`${r.path}: no JSON-LD blocks found`);
  for (const [, raw] of jsonLdBlocks) {
    try {
      JSON.parse(raw);
    } catch (e) {
      failures.push(`${r.path}: invalid JSON-LD (${e.message})`);
    }
  }

  const imgs = [...html.matchAll(/<img\b([^>]*)>/gi)];
  for (const [, attrs] of imgs) {
    if (!/\balt=["'][^"']*["']/i.test(attrs)) {
      failures.push(`${r.path}: <img> missing alt attribute`);
      break;
    }
  }
}

for (const hiddenPath of ["/insights", "/careers"]) {
  if (sitemapUrls.has(`${seo.site}${hiddenPath}`)) {
    failures.push(`${hiddenPath}: noindex route present in sitemap.xml`);
  }
}

if (failures.length) {
  console.error("seo:check FAILED:");
  for (const f of failures) console.error(" -", f);
  process.exit(1);
}

console.log(`seo:check PASSED across ${seo.routes.length} routes (${sitemapUrls.size} sitemap URLs).`);
