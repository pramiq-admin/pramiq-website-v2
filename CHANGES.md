# Migration Changes (CRA -> Next.js App Router)

## Phase 1: Scaffold and Port

### Summary of Changes
- Created branch `seo-nextjs-migration`.
- Installed `next` (`^16.5.1`) and uninstalled `react-router-dom` in `frontend/package.json`.
- Updated `frontend/package.json` scripts to `dev`, `build`, `build:export` (`output: "export"` to `frontend/out/`), `start`, and `lint`.
- Configured `frontend/next.config.js` with `trailingSlash: false`, `images: { unoptimized: true }`, and static-export compatibility (`NEXT_STATIC_EXPORT=true` uses `output: "export"` and isolated `distDir: ".next-export"`).
- Renamed `REACT_APP_*` environment variables to `NEXT_PUBLIC_*` in `frontend/src/lib/supabase.js` and added `frontend/.env.example` with empty values. Updated `.gitignore` and `frontend/.gitignore` to exclude `.env`, `.env*.local`, `.next/`, `.next-export/`, and `out/`.
- Ported `src/index.css` to `src/app/globals.css`, keeping Tailwind CSS v3.4.17 and `frontend/tailwind.config.js` unchanged.
- Created `src/app/layout.jsx` and client wrapper `src/components/site/AppShell.jsx` (`BriefProvider`, `SmoothScroll`, `RouteMeta`, `Nav`, `BriefDrawer`, `Toaster`).
- Migrated all 12 React Router pages and utility/error routes to Next.js App Router (`src/app/**/page.jsx` + `src/app/not-found.jsx`), using `generateStaticParams` and `notFound()` on dynamic routes (`/frameworks/[slug]`, `/products/[slug]`, `/sectors/[slug]`, `/about/team/[member]`, `/legal/[slug]`).
- Replaced `react-router-dom` (`Link`, `NavLink`, `useParams`, `useLocation`, `useNavigate`, `useSearchParams`, `Navigate`) with `next/link` and `next/navigation`. Marked interactive components with `"use client"` while keeping page-level files as Server Components where possible.

### Dependencies Added / Removed (Phase 1)
- **Added:** `next` (`^16.5.1`)
- **Removed:** `react-router-dom`

### 301 Redirects (Host-Agnostic List)
Configured in `frontend/next.config.js` (`redirects()`) for Node/Next server runs and mirrored in `frontend/public/.htaccess` for static Apache hosting (GoDaddy cPanel):

| Source | Destination | Status |
|---|---|---|
| `/frameworks/inspectioniq` | `/products/inspectioniq` | 301 |
| `/products` | `/products/inspectioniq` | 301 |
| `/impact` | `/pedigree` | 301 |
| `/founder-pedigree` | `/pedigree` | 301 |
| `/legal` | `/legal/privacy-notice` | 301 |
| `/privacy` | `/legal/privacy-notice` | 301 |

### GoDaddy cPanel Static Hosting Notes
- Because `next.config.js` `redirects()` do not apply under `output: "export"`, `frontend/public/.htaccess` is included in the static export (`frontend/out/.htaccess`) with:
  - `DirectorySlash Off` + extensionless `.html` rewrite (`/$1.html`) so routes like `/about` serve `about.html` even when an `about/` subdirectory exists.
  - `http -> https` and non-`www` -> `www` canonical redirects to `https://www.pramiq.in`.
  - Trailing-slash stripping to match `trailingSlash: false` canonicals.
  - The 6 permanent (301) redirects listed above and `ErrorDocument 404 /404.html`.
- Keep `.well-known/` and `.ftpquota` untouched on GoDaddy `public_html/`.

## Phase 2: Metadata

### Summary of Changes
- Updated `frontend/src/data/seo.json` with exact Appendix A titles (`<= 60` chars) and descriptions (`133–151` chars), rewrote all three `/about/team/*` descriptions to complete 150-char sentences with no ellipsis, trimmed `/about/team/avinash-srivastava` title to 48 chars (`<= 60`), and marked all 7 `/legal/*` routes `noindex: true`.
- Added `frontend/src/lib/seo.js` (`getRouteMetadata`) driven by `seo.json` to set `title.absolute`, `description`, `alternates.canonical`, `robots`, `openGraph` (`website`, `PramIQ Technologies`, `en_IN`, 1200x630 image + alt), and `twitter` (`summary_large_image`) across every page.
- Updated `frontend/src/app/layout.jsx` with `viewport` (`themeColor: "#FFFFFF"`), `metadataBase: new URL("https://www.pramiq.in")`, and `icons` (`favicon.ico`, `apple-touch-icon.png`).
- Added `frontend/src/app/manifest.js` (`force-static`) generating `/manifest.webmanifest`.
- Deleted `frontend/src/components/site/RouteMeta.jsx` and `frontend/scripts/route-meta.js`, and removed `<RouteMeta />` from `AppShell.jsx`.

## Phase 3: Content Visible to Crawlers

### Summary of Changes
- Refactored `frontend/src/app/contact/page.jsx` so the heading (`<h1>Connect with Our Sales Team.</h1>`), subtitle, contact details, and `<BriefForm>` fallback render in server HTML outside the `useSearchParams()` `<Suspense>` boundary (`ContactFormClient.jsx`).
- Updated `frontend/src/components/pages/TeamView.jsx`: changed team card headings from `<h3>` to `<h2>` for logical `h1 -> h2` hierarchy, and rendered the member profile drawer directly in DOM (instead of a browser-only portal) so `/about/team/[member]` routes ship full profile content in server HTML.
- Added descriptive `imageAlt` attributes to every sector in `frontend/src/data/content.js` and wired them into `sectors/[slug]/page.jsx`, `sectors/page.jsx`, `HomeView.jsx`, and `FrameworkDetailView.jsx`.
- Added contextual `Applicable sectors` links on `FrameworkDetailView.jsx` linking back from every product/framework page to its related sector pages (completing bidirectional Sector ↔ Product/Framework linking).
- Enabled `forceMount` on `AccordionContent` in `FrameworkArchitecture.jsx` (with `data-[state=closed]:hidden`) so architecture specs appear in server HTML.
- Set `distDir: "out"` for `NEXT_STATIC_EXPORT=true` in `frontend/next.config.js` so `build:export` writes directly to `frontend/out/`.

## Phase 4: Structured Data (JSON-LD)

### Summary of Changes
- Created `frontend/src/components/site/JsonLd.jsx` (`JSON.stringify(...).replace(/</g, "\\u003c")`) and `frontend/src/lib/schema.js` with stable `@id`s (`https://www.pramiq.in/#organization`, `https://www.pramiq.in/#website`, `https://www.pramiq.in/about/team/avinash-srivastava#person`).
- Added sitewide `Organization` and `WebSite` JSON-LD in `frontend/src/app/layout.jsx` including Noida `PostalAddress`, sales `ContactPoint`, `areaServed` (`India`, `Worldwide`), `knowsAbout`, `founder` reference, and `sameAs` (`https://x.com/PramIQTech`, `https://www.youtube.com/@PramIQTechnologies`).
- Added `BreadcrumbList` on every inner page matching the navigation hierarchy.
- Added `SoftwareApplication` (without `offers`, `aggregateRating`, or `review`) on `/products/[slug]` and `/frameworks/[slug]`.
- Added `Service` on `/sectors/[slug]`.
- Added `Person` on `/about/team` and `/about/team/[member]` using only `TEAM` fields.
- Added `AboutPage` on `/about` and `ContactPage` on `/contact`.

### TODO(human) Items
- `frontend/src/lib/schema.js`: Add `Organization.foundingDate` (ISO `YYYY-MM-DD`) once confirmed.
- `frontend/src/lib/schema.js`: Add official LinkedIn company URL to `Organization.sameAs` once created.

## Phase 5: Sitemap, robots, llms.txt, 404

### Summary of Changes
- Added `frontend/src/app/sitemap.js` (`force-static`) generating `/sitemap.xml` from `seo.json` + dynamic `FRAMEWORKS`/`SECTORS`/`TEAM` data, excluding all `noindex` routes (all 7 `/legal/*` routes) and computing per-route `lastModified` dates from `git log` (with file `mtime` fallback).
- Added `frontend/src/app/robots.js` (`force-static`) generating `/robots.txt` with `Allow: /`, `Disallow: /api/`, explicit search and AI crawler groups, and `Sitemap: https://www.pramiq.in/sitemap.xml`.
- Added `frontend/src/app/llms.txt/route.js` (`force-static`) generating `/llms.txt` directly from `seo.json` and `content.js` at build time so it cannot drift.
- Removed static `frontend/public/sitemap.xml`, `frontend/public/robots.txt`, and `frontend/public/llms.txt`.
- Confirmed `frontend/src/app/not-found.jsx` serves HTTP 404 on unknown routes and generates `frontend/out/404.html` for GoDaddy `.htaccess`.

## Phase 6: New Railways Sector Page

### Summary of Changes
- Added `railways` to `SECTORS` in `frontend/src/data/content.js` (`InspectionIQ`, `SecureIQ`, `"Modular DSS accelerators configured per engagement"` — no past railway client/project claims) using temporary placeholder `/industry/highway.webp`.
- Added `/sectors/railways` entry to `frontend/src/data/seo.json` with Appendix A title and description and temporary OG image `/og/sectors.jpg`.
- Updated `frontend/src/app/sectors/page.jsx` grid (`lg:col-span-2` across the 6 sectors for balanced `3x2` desktop / `2x3` tablet rows).
- Automatically propagated to `/sectors/railways`, Nav dropdown, Footer sectors list, InspectionIQ & SecureIQ `Applicable sectors` back-links, `/sitemap.xml`, and `/llms.txt`.

### TODO(human) Items (Phase 6)
- `frontend/src/data/content.js`: Supply a dedicated railway sector image to replace temporary `/industry/highway.webp`.
- `frontend/src/data/seo.json`: Supply a dedicated `/og/sectors-railways.jpg` (1200x630) OG image to replace temporary `/og/sectors.jpg`.

## Phase 7: Performance and Third-Party Scripts

### Summary of Changes
- **Fonts (`next/font/google`):** Replaced render-blocking Google Fonts `<link>` tags in `frontend/src/app/layout.jsx` with `Inter` (`400/500/600/700`, `display: "swap"`).
- **Images (`next/image` + WebP):** Converted large `frontend/public/media/*.jpg` assets (300 KB – 1.1 MB) to WebP via `sharp`: `river.webp` (104.6 KB), `road.webp` (141.3 KB), `secure.webp` (119.6 KB), `solar.webp` (139.6 KB), `urban.webp` (129.6 KB). Kept `public/og/*.jpg` at 1200x630. Replaced `<img>` tags across pages and components with `next/image` (`width`/`height` or `fill` + `sizes`).
- **Third-party scripts & consent:**
  - Deleted obsolete CRA `frontend/public/index.html`, removing `https://assets.emergent.sh/scripts/emergent-main.js`, its inline `DataCloneError` handler, and the `ap.emergent.sh` PostHog snippet.
  - Loaded `/assets/consent/consent.js` via `next/script` (`strategy="afterInteractive"`) and `/assets/consent/consent.css` non-blockingly on mount in `frontend/src/components/site/ConsentAnalytics.jsx`.
  - Added consent-gated GA4 loading (`next/script`, `strategy="afterInteractive"`) integrated with `window.PramIQConsent` (`pramiq:consent-changed`), currently disabled behind `NEXT_PUBLIC_GA_ID` (added to `frontend/.env.example`).
- **Code splitting & hydration (`next/dynamic`):** Lazy-loaded `DigitalTwin` (`ssr: false` on idle), `IntelligenceStage`, `HomeEdge`, `DemoBooking`, and `BriefDrawer`. Replaced `Reveal` framer-motion wrappers with lightweight CSS + `IntersectionObserver` so above-the-fold hero elements render at `opacity: 1` immediately, and restricted Lenis smooth scrolling to fine-pointer desktop devices on idle.
- **Source maps & dependencies:** Explicitly set `productionBrowserSourceMaps: false` in `frontend/next.config.js` and removed unused CRA/third-party packages (`axios`, `swr`, `lodash`, `@types/lodash`, `dayjs`, `cra-template`, `react-scripts`, `@craco/craco`, `@tanstack/react-query`, `recharts`, `@emergentbase/overlay`, `@emergentbase/visual-edits`, `@babel/plugin-proposal-private-property-in-object`, `dotenv`).

### Mobile Lighthouse Results (Phase 7)
Measured against `next start` (`http://localhost:3000`) via headless Edge mobile throttling:

| Route | Performance | SEO | Accessibility | FCP | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| `/` | 78 | 100 | 100 | 0.9 s | 0.9 s | 0 | 950 ms |
| `/sectors/roads-highways` | 82 | 100 | 100 | 1.0 s | 2.5 s | 0 | 640 ms |
| `/frameworks/roadiq` | 75 | 100 | 100 | 1.1 s | 2.9 s | 0 | 820 ms |

- **Targets met:** `SEO = 100`, `Accessibility = 100` (`>= 95`), `CLS = 0` (`< 0.1`) on all three routes; `/` LCP `0.9 s` (`< 2.5 s`, down from `7.2 s` before above-the-fold optimization).
- **Targets missed & reasons:** Performance (`75–82 < 90`) due to Total Blocking Time (`640–950 ms`) from React 19 + Next.js + `framer-motion` (`Nav`/interactive widgets) hydration under 4× simulated mobile CPU throttling; `/frameworks/roadiq` LCP (`2.9 s > 2.5 s`) because `CompareSlider` paints two stacked `1440×710` (`141.3 KB`) WebP layers over Lighthouse's simulated 1.6 Mbps mobile network.

### TODO(human) Items (Phase 7)
- Supply `NEXT_PUBLIC_GA_ID` in `frontend/.env` when GA4 is provisioned (and document `_ga` in `frontend/public/assets/consent/cookies.json`).

## Phase 8: Security, Hosting and Hygiene

### Summary of Changes
- **Security headers:** Added `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: SAMEORIGIN`, and `Permissions-Policy: camera=(), microphone=(), geolocation=()` in `frontend/next.config.js` (`headers()`) and mirrored them inside `<IfModule mod_headers.c>` in `frontend/public/.htaccess` for GoDaddy cPanel Apache hosting.
- **Google Search Console verification:** Added optional `verification.google` in `frontend/src/app/layout.jsx` driven by `NEXT_PUBLIC_GSC_VERIFICATION` (added empty to `frontend/.env.example`).
- **SEO verification script:** Added `frontend/scripts/seo-check.mjs` and `"seo:check": "node scripts/seo-check.mjs"` in `frontend/package.json`.

### Supabase RLS Security Note
- `frontend/src/lib/supabase.js` uses `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and `NEXT_PUBLIC_SUPABASE_INQUIRIES_TABLE` (which are compiled into browser JS).
- Ensure **Row Level Security (RLS)** is enabled on `sales_enquiries` in Supabase with an **`INSERT`-only** policy for `anon` (and no public `SELECT`, `UPDATE`, or `DELETE` access).

### GoDaddy cPanel Deploy Guide
1. Run `npm run build:export` inside `frontend/` (this builds static HTML/CSS/JS into `frontend/out/` and copies `frontend/public/.htaccess` to `frontend/out/.htaccess`).
2. In GoDaddy cPanel File Manager (`public_html/`), enable **Show Hidden Files (dotfiles)**.
3. Keep `.well-known/` and `.ftpquota` untouched. Remove old site files (`assets/`, `hero/`, `industry/`, `team/`, `index.html`, `og-preview.webp`, `placeholder.svg`, `favicon.ico`, `robots.txt`, `sitemap.xml`).
4. Upload and overwrite with everything **inside** `frontend/out/` (including `.htaccess`).
5. `.htaccess` enforces `http -> https`, non-`www -> www` (`https://www.pramiq.in`), trailing-slash removal, all 6 `301` redirects, extensionless `.html` rewrites, security headers, and `ErrorDocument 404 /404.html`.

### All `TODO(human)` Items
1. `frontend/src/lib/schema.js`: Add `Organization.foundingDate` (ISO `YYYY-MM-DD`) once confirmed.
2. `frontend/src/lib/schema.js`: Add official LinkedIn company URL to `Organization.sameAs` once created.
3. `frontend/src/data/content.js`: Supply a dedicated railway image to replace temporary `/industry/highway.webp`.
4. `frontend/src/data/seo.json`: Supply a dedicated `/og/sectors-railways.jpg` (`1200×630`) OG image to replace temporary `/og/sectors.jpg`.
5. `frontend/.env`: Supply `NEXT_PUBLIC_GA_ID` when GA4 is provisioned (and document `_ga` in `frontend/public/assets/consent/cookies.json`).
6. `frontend/.env`: Supply `NEXT_PUBLIC_GSC_VERIFICATION` for Google Search Console verification if using the HTML meta tag method.

### How to Add a New Page
1. **Data-driven page (new sector, framework, team member, or legal doc):**
   - Add the entry to `SECTORS`, `FRAMEWORKS`, `TEAM`, or `legal.json` in `frontend/src/data/`.
   - Add a matching entry (`path`, `title` `<= 60` chars, `description` `120–160` chars, `og`, `src`, `overline`, `heading`) to `frontend/src/data/seo.json`.
   - The dynamic route (`generateStaticParams`), metadata (`getRouteMetadata`), JSON-LD schema, `/sitemap.xml`, and `/llms.txt` update automatically.
2. **Standalone page (new top-level route):**
   - Create `frontend/src/app/<route>/page.jsx` exporting `export const metadata = getRouteMetadata("/<route>");` and rendering `<JsonLd data={breadcrumbSchema([...])} />`.
   - Add the route entry to `frontend/src/data/seo.json`; `/sitemap.xml` picks it up automatically (unless `"noindex": true`).
   - Run `npm run seo:check` inside `frontend/` to verify build, metadata, headings, `alt` tags, JSON-LD, and sitemap rules.







