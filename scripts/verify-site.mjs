/**
 * Post-build verification for the static site in ./dist:
 *  - no placeholder production domain anywhere
 *  - required SEO / PWA files exist
 *  - every HTML page has title, meta description, canonical and a single h1
 *  - every sitemap URL resolves to a built page
 *  - every JSON-LD block parses cleanly
 *  - lightweight performance budgets on shipped assets
 *
 * Usage: npm run build && npm run verify:site
 */
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, extname, relative } from "node:path";

const DIST = "dist";
let failed = 0;
const fail = (msg) => {
  failed += 1;
  console.log(`FAIL: ${msg}`);
};
const ok = (msg) => console.log(`ok: ${msg}`);

if (!existsSync(DIST)) {
  console.error("dist/ not found — run npm run build first.");
  process.exit(1);
}

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) walk(p, out);
    else out.push({ path: p, size: st.size });
  }
  return out;
}

const files = walk(DIST);
const htmlFiles = files.filter((f) => f.path.endsWith(".html"));
const textFiles = files.filter((f) => [".html", ".xml", ".txt", ".json", ".js"].includes(extname(f.path)));

// 1. Placeholder domain scan.
const placeholderHits = [];
for (const f of textFiles) {
  const content = readFileSync(f.path, "utf8");
  if (content.includes("chronova.example.com")) placeholderHits.push(relative(DIST, f.path));
}
if (placeholderHits.length) fail(`placeholder domain found in ${placeholderHits.length} files (e.g. ${placeholderHits.slice(0, 3).join(", ")})`);
else ok(`no placeholder domain in ${textFiles.length} text files`);

// 2. Required files.
for (const required of [
  "robots.txt",
  "sitemap-index.xml",
  "sitemap-0.xml",
  "site.webmanifest",
  "sw.js",
  "search-index.json",
  "hi/search-index.json",
  "es/search-index.json",
  "offline/index.html",
  "404.html",
  "og-image.png",
  "icon-192.png",
  "icon-512.png",
  "icon-maskable-192.png",
  "icon-maskable-512.png",
  "_headers",
]) {
  if (existsSync(join(DIST, required))) ok(`required file ${required}`);
  else fail(`missing required file ${required}`);
}

// Shared search/palette indexes are valid, non-empty JSON.
for (const indexFile of ["search-index.json", "hi/search-index.json", "es/search-index.json"]) {
  try {
    const parsed = JSON.parse(readFileSync(join(DIST, indexFile), "utf8"));
    if (!Array.isArray(parsed) || parsed.length === 0) fail(`${indexFile} is empty`);
    else ok(`${indexFile} has ${parsed.length} entries`);
  } catch {
    fail(`${indexFile} is missing or invalid JSON`);
  }
}

// 3. Per-page metadata and JSON-LD validity.
let missingTitle = 0;
let missingDesc = 0;
let missingCanonical = 0;
let badH1 = 0;
let badJsonLd = 0;
let badLang = 0;
const titles = new Map();
for (const f of htmlFiles) {
  const html = readFileSync(f.path, "utf8");
  const rel = relative(DIST, f.path);
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1]?.trim() ?? "";
  const desc = html.match(/<meta name="description" content="([^"]*)"/)?.[1]?.trim() ?? "";
  const canonical = html.match(/rel="canonical" href="([^"]*)"/)?.[1] ?? "";
  const langs = [...html.matchAll(/<html[^>]*\blang="([^"]+)"/g)].map((m) => m[1]);
  const h1Count = (html.match(/<h1[\s>]/g) || []).length;
  if (!title) missingTitle++;
  if (!desc) missingDesc++;
  if (!/^https?:\/\//.test(canonical)) missingCanonical++;
  if (h1Count !== 1) badH1++;
  if (langs.length !== 1) badLang++;
  if (!rel.includes("\\") && !rel.includes("/hi/") && !rel.includes("/es/")) titles.set(title, (titles.get(title) || 0) + 1);
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      JSON.parse(m[1]);
    } catch {
      badJsonLd++;
    }
  }
}
if (missingTitle) fail(`${missingTitle} pages missing <title>`);
if (missingDesc) fail(`${missingDesc} pages missing meta description`);
if (missingCanonical) fail(`${missingCanonical} pages missing absolute canonical URL`);
if (badH1) fail(`${badH1} pages without exactly one <h1>`);
if (badLang) fail(`${badLang} pages without exactly one <html lang>`);
if (badJsonLd) fail(`${badJsonLd} invalid JSON-LD blocks`);
if (!missingTitle && !missingDesc && !missingCanonical && !badH1 && !badLang && !badJsonLd) {
  ok(`${htmlFiles.length} HTML pages pass metadata, h1, lang and JSON-LD checks`);
}
const dupTitles = [...titles].filter(([, c]) => c > 1);
if (dupTitles.length) ok(`en duplicate titles: ${dupTitles.slice(0, 3).map(([t]) => t).join(" | ")}`);

// 4. Sitemap URLs resolve to built pages.
const sitemap = readFileSync(join(DIST, "sitemap-0.xml"), "utf8");
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
let sitemapBroken = 0;
for (const loc of locs) {
  const pathname = new URL(loc).pathname;
  const target = pathname === "/" ? "index.html" : join(pathname.replace(/^\//, "").replace(/\/$/, ""), "index.html");
  if (!existsSync(join(DIST, target))) {
    sitemapBroken++;
    if (sitemapBroken <= 3) fail(`sitemap URL without page: ${pathname}`);
  }
}
if (sitemapBroken === 0) ok(`${locs.length} sitemap URLs resolve to pages`);

// 5. Lightweight budgets.
const assetFiles = files.filter((f) => /(^|[\\/])dist[\\/]_astro[\\/]/.test(f.path));
const jsBytes = assetFiles.filter((f) => f.path.endsWith(".js")).reduce((a, f) => a + f.size, 0);
const cssBytes = assetFiles.filter((f) => f.path.endsWith(".css")).reduce((a, f) => a + f.size, 0);
const fontBytes = assetFiles.filter((f) => f.path.endsWith(".woff2")).reduce((a, f) => a + f.size, 0);
const maxHtml = Math.max(...htmlFiles.map((f) => f.size));
const toolsHtml = statSync(join(DIST, "tools/index.html")).size;
const homeHtml = statSync(join(DIST, "index.html")).size;
const ogBytes = walk(join(DIST, "og"))
  .filter((f) => f.path.endsWith(".png"))
  .reduce((a, f) => a + f.size, 0);
console.log(
  `budget: JS ${(jsBytes / 1024).toFixed(1)} KB, CSS ${(cssBytes / 1024).toFixed(1)} KB, fonts ${(fontBytes / 1024).toFixed(1)} KB, home HTML ${(homeHtml / 1024).toFixed(1)} KB, tools HTML ${(toolsHtml / 1024).toFixed(1)} KB, max HTML ${(maxHtml / 1024).toFixed(1)} KB, OG ${(ogBytes / 1048576).toFixed(1)} MB`,
);
if (jsBytes > 560 * 1024) fail(`JS budget exceeded: ${(jsBytes / 1024).toFixed(1)} KB > 560 KB`);
if (cssBytes > 130 * 1024) fail(`CSS budget exceeded: ${(cssBytes / 1024).toFixed(1)} KB > 130 KB`);
if (fontBytes > 260 * 1024) fail(`Font budget exceeded: ${(fontBytes / 1024).toFixed(1)} KB > 260 KB`);
if (toolsHtml > 320 * 1024) fail(`/tools/ HTML too large: ${(toolsHtml / 1024).toFixed(1)} KB > 320 KB`);
if (maxHtml > 380 * 1024) fail(`HTML budget exceeded: ${(maxHtml / 1024).toFixed(1)} KB > 380 KB`);
if (ogBytes > 8 * 1024 * 1024) fail(`OG image budget exceeded: ${(ogBytes / 1048576).toFixed(1)} MB > 8 MB`);

// 6. Every internal href/src resolves to a file in dist/.
function existsTarget(pathname) {
  let clean;
  try {
    clean = decodeURIComponent(pathname.split("?")[0].split("#")[0]);
  } catch {
    clean = pathname.split("?")[0].split("#")[0];
  }
  if (clean === "/") return existsSync(join(DIST, "index.html"));
  const rel = clean.replace(/^\//, "");
  const direct = join(DIST, rel);
  if (existsSync(direct) && statSync(direct).isFile()) return true;
  if (clean.endsWith("/") && existsSync(join(DIST, rel, "index.html"))) return true;
  if (!extname(clean) && existsSync(join(DIST, `${rel}.html`))) return true;
  if (!extname(clean) && existsSync(join(DIST, rel, "index.html"))) return true;
  return false;
}
const brokenLinks = new Map();
for (const f of htmlFiles) {
  const html = readFileSync(f.path, "utf8");
  for (const m of html.matchAll(/(?:href|src)="(\/[^"#?]*)(?:[?#][^"]*)?"/g)) {
    const target = m[1];
    if (target.startsWith("//")) continue;
    if (!existsTarget(target)) {
      if (!brokenLinks.has(target)) brokenLinks.set(target, []);
      brokenLinks.get(target).push(relative(DIST, f.path));
    }
  }
}
if (brokenLinks.size) {
  const sample = [...brokenLinks.entries()]
    .slice(0, 5)
    .map(([target, files]) => `${target} (in ${files.length} page(s), e.g. ${files[0]})`)
    .join("; ");
  fail(`${brokenLinks.size} broken internal link target(s): ${sample}`);
} else {
  ok(`all internal href/src targets resolve across ${htmlFiles.length} HTML pages`);
}

// 7. Canonical origin consistency (SITE_URL or default brand origin).
const expectedOrigin = (process.env.SITE_URL ?? "https://chronova.tools").replace(/\/$/, "");
let wrongCanonical = 0;
let wrongOgUrl = 0;
let wrongJsonLdUrl = 0;
const ABS_KEYS = new Set(["url", "item", "mainEntityOfPage", "logo", "image", "target", "@id"]);
function checkJsonLdUrls(value) {
  if (Array.isArray(value)) {
    for (const item of value) checkJsonLdUrls(item);
    return;
  }
  if (!value || typeof value !== "object") return;
  for (const [key, child] of Object.entries(value)) {
    if (typeof child === "string" && ABS_KEYS.has(key) && /^https?:\/\//.test(child)) {
      if (!child.startsWith(expectedOrigin)) wrongJsonLdUrl += 1;
    } else if (child && typeof child === "object") {
      checkJsonLdUrls(child);
    }
  }
}
for (const f of htmlFiles) {
  const html = readFileSync(f.path, "utf8");
  const canonical = html.match(/rel="canonical" href="([^"]*)"/)?.[1] ?? "";
  if (!canonical.startsWith(expectedOrigin)) wrongCanonical += 1;
  const ogUrl = html.match(/property="og:url" content="([^"]*)"/)?.[1];
  if (ogUrl !== undefined && !ogUrl.startsWith(expectedOrigin)) wrongOgUrl += 1;
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      checkJsonLdUrls(JSON.parse(m[1]));
    } catch {
      /* reported above */
    }
  }
}
if (wrongCanonical) fail(`${wrongCanonical} pages have canonical outside ${expectedOrigin}`);
if (wrongOgUrl) fail(`${wrongOgUrl} pages have og:url outside ${expectedOrigin}`);
if (wrongJsonLdUrl) fail(`${wrongJsonLdUrl} JSON-LD URLs outside ${expectedOrigin}`);
if (!wrongCanonical && !wrongOgUrl && !wrongJsonLdUrl) {
  ok(`canonical, og:url and JSON-LD URLs consistently use ${expectedOrigin}`);
}

console.log(`\n${failed === 0 ? "Site verification passed." : `${failed} site verification check(s) failed.`}`);
process.exit(failed === 0 ? 0 : 1);
