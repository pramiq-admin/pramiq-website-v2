import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import seo from "@/data/seo.json";
import { FRAMEWORKS, SECTORS, TEAM } from "@/data/content";

export const dynamic = "force-static";

const ROUTE_FILES = {
  "/": ["src/app/page.jsx", "src/components/pages/HomeView.jsx"],
  "/frameworks": ["src/app/frameworks/page.jsx", "src/data/content.js"],
  "/sectors": ["src/app/sectors/page.jsx", "src/data/content.js"],
  "/pedigree": ["src/app/pedigree/page.jsx", "src/components/pages/ImpactView.jsx", "src/data/content.js"],
  "/partners": ["src/app/partners/page.jsx", "src/data/content.js"],
  "/about": ["src/app/about/page.jsx", "src/components/site/Trust.jsx", "src/data/trust.js"],
  "/about/team": ["src/app/about/team/page.jsx", "src/components/pages/TeamView.jsx", "src/data/content.js"],
  "/contact": ["src/app/contact/page.jsx", "src/components/site/BriefForm.jsx"],
};

function getLastModified(routePath) {
  let files = ROUTE_FILES[routePath];
  if (!files) {
    if (routePath.startsWith("/frameworks/") || routePath.startsWith("/products/")) {
      files = ["src/components/pages/FrameworkDetailView.jsx", "src/data/content.js", "src/data/seo.json"];
    } else if (routePath.startsWith("/sectors/")) {
      files = ["src/app/sectors/[slug]/page.jsx", "src/data/content.js", "src/data/seo.json"];
    } else if (routePath.startsWith("/about/team/")) {
      files = ["src/components/pages/TeamView.jsx", "src/data/content.js", "src/data/seo.json"];
    } else {
      files = ["src/data/seo.json"];
    }
  }

  try {
    const out = execSync(`git log -1 --format=%cI -- ${files.map((f) => `"${f}"`).join(" ")}`, {
      cwd: process.cwd(),
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
    if (out) return new Date(out);
  } catch {
    // Fallback to file mtime when git metadata is unavailable
  }

  for (const rel of files) {
    const abs = path.join(/*turbopackIgnore: true*/ process.cwd(), rel);
    if (fs.existsSync(abs)) {
      return fs.statSync(abs).mtime;
    }
  }
  return new Date();
}

export default function sitemap() {
  const indexableSeo = seo.routes.filter((r) => !r.noindex);
  const dynamicPaths = new Set([
    ...FRAMEWORKS.map((f) => (f.product ? `/products/${f.slug}` : `/frameworks/${f.slug}`)),
    ...SECTORS.map((s) => `/sectors/${s.slug}`),
    ...TEAM.map((t) => `/about/team/${t.slug}`),
  ]);

  const allPaths = Array.from(
    new Set([
      ...indexableSeo.map((r) => r.path),
      ...Array.from(dynamicPaths).filter((p) => {
        const entry = seo.routes.find((r) => r.path === p);
        return !entry || !entry.noindex;
      }),
    ])
  );

  return allPaths.map((p) => ({
    url: p === "/" ? `${seo.site}/` : `${seo.site}${p}`,
    lastModified: getLastModified(p),
  }));
}
