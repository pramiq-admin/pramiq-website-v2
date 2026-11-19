// Post-build: writes build/<route>/index.html with that route's title, description, canonical and share card,
// so WhatsApp/LinkedIn scrapers (which don't run JS) get per-page previews. Run after `craco build`.
const fs = require("fs");
const path = require("path");

const build = path.join(__dirname, "..", "build");
const { site, routes } = require("../src/data/seo.json");
const shell = fs.readFileSync(path.join(build, "index.html"), "utf8");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const setMeta = (html, attr, key, val) =>
  html.replace(new RegExp(`(<meta ${attr}="${key}" content=")[^"]*(")`), `$1${esc(val)}$2`);

for (const r of routes) {
  const url = site + (r.path === "/" ? "/" : r.path);
  const img = site + r.og;
  let html = shell.replace(/<title>[^<]*<\/title>/, `<title>${esc(r.title)}</title>`);
  html = html.replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`);
  html = setMeta(html, "name", "description", r.description);
  html = setMeta(html, "name", "robots", r.noindex ? "noindex, follow" : "index, follow, max-image-preview:large, max-snippet:-1");
  for (const [k, v] of [["og:title", r.title], ["og:description", r.description], ["og:url", url], ["og:image", img], ["og:image:alt", r.heading]]) html = setMeta(html, "property", k, v);
  for (const [k, v] of [["twitter:title", r.title], ["twitter:description", r.description], ["twitter:image", img]]) html = setMeta(html, "name", k, v);
  const out = r.path === "/" ? path.join(build, "index.html") : path.join(build, r.path, "index.html");
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
}
console.log(`share-meta: wrote ${routes.length} route shells`);
