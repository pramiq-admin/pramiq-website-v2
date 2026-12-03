# PramIQ Website Revamp — PRD

## Original problem statement
Revamp the corporate website for PramIQ Technologies Private Limited (www.pramiq.in) using WRD v3.0 — Emergent Edition. Work on a new Git branch `revamp/pramiq-website` (never main/master/development). "Apple-level" grand minimalism: #FFFFFF canvas, #F5F5F7 Soft Pearl surfaces, #1C3FA0 Royal Blue CTAs, #3D3D3D charcoal, #1D1D1F ink, #6E6E73 slate; Inter, tight tracking; 120px+ section padding. 5+1 navigation (Frameworks▾, Sectors▾, Impact, Partners & JVs, About▾ + Request Technical Brief pill). Isometric 3D Digital Twin hero. Hybrid 3-in-1 Framework Showcase (pill tabs, Before/After slider, 5-card summary strip). Migrate live content, case studies and Leadership & Team photos. Every CTA opens a validated form inserting into the existing Supabase inquiries table (`sales_enquiries`), preserving schema & RLS.

## Architecture
- React (CRA + craco) + Tailwind + framer-motion + lenis; @supabase/supabase-js direct insert from browser.
- Env: REACT_APP_SUPABASE_URL, REACT_APP_SUPABASE_ANON_KEY (publishable), REACT_APP_SUPABASE_INQUIRIES_TABLE=sales_enquiries.
- Content: `src/data/content.js` (migrated from live pramiq.in bundles). Team photos `/public/team`, sector images `/public/industry` (from live site), slider imagery `/public/media` (Unsplash).
- Insert row: name, organization, designation, email, phone, inquiry_type, message (+ `[source_page | cta | utm]` appended to message; no schema change).

## Implemented (2026-11-18)
- Branch `revamp/pramiq-website`; design tokens, pill buttons, SVG logo mark + favicon.
- Nav 5+1 with hover dropdowns, mobile full-screen menu; 5-column footer w/ utility links.
- Home: masked line hero + SVG isometric digital twin (LiDAR point cloud, scanning drone, telemetry nodes, exploded twin layer, scroll parallax, mouse tilt), authority stats + slow marquee, scroll-rising Intelligence Stage (tabs, draggable/keyboard compare slider, KPI card), summary strip, PramIQ Edge line art, sectors list w/ crossfading image, impact bento, prime contractor banner, closing CTA.
- Pages: /frameworks (+ Core Architecture), /frameworks/:slug (hero slider, 2x2 bento, arch tabs + accordion, reference), /sectors, /sectors/:slug (Challenge→Module→Outcome), /impact (filter pills), /partners, /about, /about/team (portrait cards + profile drawer), /contact, /insights /careers /privacy placeholders.
- Brief drawer + contact form: validation, honeypot + time-trap bot protection, loading/success/error states, context pre-selection. Verified real insert into Supabase.

## Implemented (2026-11-18, iteration 2) — Legal pages
- /legal/privacy-notice, /legal/cookie-policy, /legal/grievance-redressal migrated verbatim from live site bundles (converted to `src/data/legal.json`, rendered by `LegalRender.jsx`), with TOC, version/last-updated, change log. /privacy and /legal redirect to Privacy Notice.
- Live cookie consent manager ported (`public/assets/consent/*`, `public/assets/legal/legal.config.json`), restyled to brand; "Cookie Settings" in footer and in Cookie Policy opens preferences.
- Footer: legal links, CIN, Cookie Settings.

## Implemented (2026-11-18, iteration 3) — Remaining legal pages
- /legal/terms-and-disclaimer, /legal/security-policy, /legal/accessibility (verbatim from live) and /legal/data-request (native form: validation, honeypot, consent, PRQ-DSR reference, pre-filled mailto to admin@pramiq.in — same behaviour as live; no DB write).
- All in-policy cross-links now resolve; footer legal row lists all 7 documents.

## Implemented (2026-11-19) — WRD v3.3 + share previews
- Naming: "PramIQ Technologies Private Limited" / "PramIQ" only; startup positioning (founder has 20+ yrs, not the company).
- Removed all historic project/system names; pedigree shown only as 5 pairs (NHAI • Roads & Highways, NTPC • Power & Renewables, IOCL • Oil & Gas, NMCG • Water & Environment, DILRMP • Urban & Land Governance).
- Nav: Products (InspectionIQ) · Frameworks & Consulting · Sectors · Founder Pedigree · About (Company & Vision, Leadership & Team) · Request Technical Brief.
- InspectionIQ = flagship product at /products/inspectioniq (old /frameworks/inspectioniq redirects); RoadIQ/EcoWatch/SecureIQ/UrbanWatch = modular AI-enabled DSS accelerators. Home product spotlight added.
- /impact → /pedigree (Founder's Prior Delivery Pedigree page, disclaimer that these are not PramIQ clients).
- Share previews: scripts/gen-seo.mjs → src/data/seo.json + sitemap.xml + llms.txt; scripts/gen-og.py → public/og/*.jpg (28 cards); `yarn build` runs frontend/scripts/route-meta.js to write per-route HTML with own title/description/image.
- Supabase insert re-tested with new inquiry types (201) and test rows deleted.

## Known issues / notes
- 2026-12-03: DPIIT recognition (DIPP295596) — home trust strip below hero, footer anchor, Active card in "Governance, Security & Quality Standards" grid (About + /products/inspectioniq; ISO/IEC 27001:2022 and ISO 9001:2015 shown only as "Certification In Progress", no ISO logos). Latrics corporate clientele block (home below InspectionIQ showcase; product page "Validated In The Field"), kept separate from Founder Pedigree; data in src/data/trust.js, components in components/site/Trust.jsx. Logos processed to transparent PNGs in public/images/certifications and public/images/clients (Latrics white wordmark recoloured to #1D1D1F). /founder-pedigree redirects to /pedigree.
- 2026-12-02: Confirmation emails moved to Supabase Edge Function `supabase/functions/send-confirmation` (Resend, bcc SALES_EMAIL, inline logo, rate limit via `public.email_log` table — migration in `supabase/migrations`). Frontend calls `supabase.functions.invoke("send-confirmation")` after insert. Python `/api/confirmation` + mailer.py removed; site needs only frontend + Supabase. Owner deploys function themselves (see `supabase/README.md`); until deployed, no confirmation emails are sent. Function verified locally with Deno against real Resend (202) and a stand-in REST server.
- Earlier "anon can read/delete" note is unconfirmed: anon reads return 0 rows and deletes affect nothing visible; earlier TEST_ rows may remain in sales_enquiries — owner to check/delete and lock RLS to insert-only.
- 2026-11-19: Confirmation emails — every BriefForm submission (brief + InspectionIQ demo) calls POST /api/confirmation after the Supabase insert; backend (mailer.py) sends via owner's Resend (RESEND_API_KEY, MAIL_FROM, SALES_EMAIL) to the visitor with bcc sales@pramiq.in; rate limit 5/hour per IP, 3/day per address (email_log, 24h TTL). Live send verified (202). Note: production needs the backend deployed alongside the frontend.
- 2026-11-19: InspectionIQ demo booking section (/products/inspectioniq#demo) with sensor (required) & sector chips → saved to `sales_enquiries` (inquiry type "InspectionIQ — AI Product Demo / Evaluation", picks in message). Founder Pedigree timeline (5 programmes, no dates, links to each entry). LinkedIn buttons still hidden (no URLs supplied). Live preview check pending publish.
- SECURITY: anon key can currently SELECT and DELETE rows in `sales_enquiries` (RLS not insert-only). Owner must fix in Supabase.
- Team bios: all three profiles complete (2026-11-18) from owner-supplied text. Avinash: no certifications supplied (section hidden). Brand: site now uses PramIQ's own logo (`/brand/pramiq-logo-live.webp`) and favicon (`/favicon.ico`) from the live site; consent banner uses the same logo. — headline, credentials, about, career highlights, expertise, education, certifications. LinkedIn button present but hidden until URLs are provided (set `linkedin` in TEAM data).
- Insights/Careers pages are placeholders. Terms page keeps the live site's "[CONFIRM: add registered / pending registration status once trademarks are filed.]" note (owner to resolve).

## Backlog
- P0: Lock RLS to insert-only (owner action).
- P1: Validate previews on live domain after publish (LinkedIn Post Inspector / WhatsApp); add LinkedIn URLs for team.
- P2: Insights/news CMS, careers listings, real field imagery for slider.
