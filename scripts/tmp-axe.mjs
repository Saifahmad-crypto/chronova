import { chromium } from "playwright-core";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const AXE_PATH = join(process.cwd(), "node_modules", "axe-core", "axe.min.js");
const axeSource = readFileSync(AXE_PATH, "utf8");

function findChrome() {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH;
  const candidates = [
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
    "/usr/bin/google-chrome",
  ];
  return candidates.find((path) => existsSync(path));
}

const url = process.argv[2];
const reduce = process.argv[3] !== "noreduce";

const chromePath = findChrome();
const browser = await chromium.launch(chromePath ? { executablePath: chromePath, headless: true } : { headless: true });
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
if (reduce) await page.emulateMedia({ reducedMotion: "reduce" });
await page.goto(url, { waitUntil: "networkidle" });
await page.addScriptTag({ content: axeSource });
const results = await page.evaluate(async () => {
  return await window.axe.run(document, {
    runOnly: { type: "tag", values: ["wcag2a", "wcag2aa"] },
  });
});
for (const v of results.violations) {
  console.log(`VIOLATION: ${v.id} (${v.impact}) x${v.nodes.length}`);
  for (const n of v.nodes) {
    console.log("  target:", JSON.stringify(n.target));
    console.log("  html:", n.html.slice(0, 300));
    console.log("  summary:", (n.failureSummary || "").replace(/\s+/g, " ").slice(0, 400));
  }
}
if (results.violations.length === 0) console.log("no violations");
await browser.close();
