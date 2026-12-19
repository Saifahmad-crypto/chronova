/**
 * WCAG 2.1 A/AA sweep with axe-core across every route of the built site.
 *
 * Usage:  npm run build && npm run preview (in another terminal)
 *         npm run audit:a11y
 *
 * Env: AUDIT_BASE (default http://localhost:4321), CHROME_PATH.
 * Exits non-zero when any serious or critical violation is found.
 */
import { chromium } from "playwright-core";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const BASE = process.env.AUDIT_BASE ?? "http://localhost:4321";
const AXE_PATH = join(process.cwd(), "node_modules", "axe-core", "axe.min.js");

function findChrome() {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH;
  const candidates = [
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
  ];
  return candidates.find((path) => existsSync(path));
}

if (!existsSync(AXE_PATH)) {
  console.error(`axe-core not found at ${AXE_PATH} — run npm install first.`);
  process.exit(1);
}
const axeSource = readFileSync(AXE_PATH, "utf8");

const chromePath = findChrome();
const browser = await chromium.launch(chromePath ? { executablePath: chromePath, headless: true } : { headless: true });
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
// Honor reduced motion so scroll-reveal elements are fully visible before axe
// scans them (avoids contrast false positives mid fade-in).
await page.emulateMedia({ reducedMotion: "reduce" });

// Discover every internal route from the tools index and homepage.
const routes = new Set([
  "/",
  "/tools/",
  "/guides/",
  "/about/",
  "/contact/",
  "/privacy/",
  "/offline/",
  // Locale hubs — crawling these covers the hi/es chrome and tool pages.
  "/hi/",
  "/es/",
]);
for (const seed of ["/", "/tools/", "/guides/", "/hi/tools/", "/es/tools/"]) {
  await page.goto(BASE + seed, { waitUntil: "networkidle" });
  const hrefs = await page.$$eval('a[href^="/"]', (links) =>
    [...new Set(links.map((a) => a.getAttribute("href")))].filter((h) => h && h !== "/"),
  );
  for (const href of hrefs) routes.add(href);
}
// Guide detail pages aren't all linked from the index hero; add them from the sitemap.
await page.goto(`${BASE}/guides/`, { waitUntil: "networkidle" });
const guideLinks = await page.$$eval('a[href^="/guides/"]', (links) =>
  [...new Set(links.map((a) => a.getAttribute("href")))].filter(Boolean),
);
for (const href of guideLinks) routes.add(href);

const sorted = [...routes].sort();
console.log(`Scanning ${sorted.length} routes with axe-core (wcag2a, wcag2aa)...`);

let totalViolations = 0;
const serious = [];
const byRule = new Map();

for (const route of sorted) {
  await page.goto(BASE + route, { waitUntil: "networkidle" });
  // Transient toasts (offline/online, copy feedback) can pop up mid-scan with
  // partial-opacity animations that axe flags as contrast failures.
  await page.addStyleTag({ content: "[data-toast-root]{display:none !important}" });
  await page.addScriptTag({ content: axeSource });
  const results = await page.evaluate(async () => {
    // @ts-expect-error injected at runtime
    return await window.axe.run(document, { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa"] } });
  });

  for (const violation of results.violations) {
    totalViolations += 1;
    byRule.set(violation.id, (byRule.get(violation.id) ?? 0) + 1);
    if (violation.impact === "serious" || violation.impact === "critical") {
      const detail = violation.nodes
        .slice(0, 3)
        .map((n) => `      ${JSON.stringify(n.target)} :: ${n.html.slice(0, 160)}`)
        .join("\n");
      serious.push(`${route} → ${violation.id} (${violation.impact}) × ${violation.nodes.length}: ${violation.help}\n${detail}`);
    }
  }
}

await browser.close();

if (byRule.size > 0) {
  console.log("\nViolations by rule:");
  for (const [id, count] of [...byRule.entries()].sort((a, b) => b[1] - a[1])) {
    console.log(`  ${String(count).padStart(4)}  ${id}`);
  }
}

if (serious.length > 0) {
  console.log(`\n${serious.length} serious/critical findings:`);
  for (const finding of serious) console.log(` - ${finding}`);
  process.exit(1);
}

console.log(`\nNo serious or critical violations. (${totalViolations} minor/moderate total)`);
