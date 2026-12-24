import { chromium } from "playwright-core";
import { existsSync } from "node:fs";

const BASE = process.env.AUDIT_BASE ?? "http://localhost:4321";

// Prefer an explicit browser, then common system installs, then Playwright's own.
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

function findEdge() {
  if (process.env.EDGE_PATH) return process.env.EDGE_PATH;
  const candidates = [
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
    "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
    "/usr/bin/microsoft-edge",
    "/usr/bin/microsoft-edge-stable",
  ];
  return candidates.find((path) => existsSync(path));
}

let passed = 0;
let failed = 0;
const failures = [];

function check(name, ok, detail = "") {
  if (ok) {
    passed += 1;
  } else {
    failed += 1;
    failures.push(`${name}${detail ? ` — ${detail}` : ""}`);
    console.log(`FAIL: ${name}${detail ? ` — ${detail}` : ""}`);
  }
}

const chromePath = findChrome();
const browser = await chromium.launch(chromePath ? { executablePath: chromePath, headless: true } : { headless: true });
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });

// Collect all tool routes from the tools index page.
await page.goto(`${BASE}/tools/`, { waitUntil: "networkidle" });
const toolHrefs = await page.$$eval('a[href^="/"]', (links) =>
  [...new Set(links.map((a) => a.getAttribute("href")))].filter((h) => h && h !== "/"),
);
console.log(`Discovered ${toolHrefs.length} internal links from /tools/`);

// Skip the first-visit welcome card during the interaction sweep; it is
// exercised deliberately in the persona onboarding check at the end.
await page.evaluate(() => {
  try {
    localStorage.setItem("chronova-onboarded", "1");
  } catch {
    /* ignore */
  }
});

const routes = ["/", ...toolHrefs, "/guides/", "/offline/", "/about/", "/contact/", "/privacy/"];

// 1. Every route returns 200, renders an h1, and throws no runtime errors.
const runtimeErrors = [];
page.on("pageerror", (error) => runtimeErrors.push(String(error)));
for (const route of routes) {
  runtimeErrors.length = 0;
  const response = await page.goto(BASE + route, { waitUntil: "domcontentloaded" });
  // Give deferred module scripts a moment to finish running.
  await page.waitForTimeout(120);
  check(`GET ${route}`, response && response.status() === 200, `status ${response?.status()}`);
  const h1 = await page.$("h1");
  check(`h1 on ${route}`, Boolean(h1));
  check(`no runtime errors on ${route}`, runtimeErrors.length === 0, runtimeErrors.join(" | "));
}

// 2. Tool count expectation.
await page.goto(`${BASE}/tools/`, { waitUntil: "networkidle" });
const toolCards = await page.$$eval('a[href$="/"]', (links) =>
  links.filter((a) => /\/[a-z0-9-]+\/$/.test(a.getAttribute("href") ?? "") && !/\/(tools|guides|categories)\//.test(a.getAttribute("href") ?? "")).length,
);
console.log(`Tool cards on /tools/: ${toolCards}`);

// 3. New tools exist with proper SEO.
for (const route of [
  "/shift-planner/",
  "/fasting-tracker/",
  "/interval-timer/",
  "/daily-planner/",
  "/recurring-date-calculator/",
  "/bell-schedule-generator/",
  "/retirement-calculator/",
  "/payment-due-date-calculator/",
  "/random-date-generator/",
  "/work-hours-converter/",
  "/decimal-hours-converter/",
  "/sunrise-sunset-calculator/",
  "/alarm-clock/",
  "/ics-event-generator/",
  "/moon-phase-calculator/",
  "/expiry-date-calculator/",
  "/flight-time-calculator/",
  "/time-calculator/",
  "/habit-streak-counter/",
  "/season-calculator/",
  "/pto-calculator/",
  "/weekly-planner/",
  "/hijri-date-converter/",
  "/golden-hour-calculator/",
  "/period-calculator/",
  "/overtime-pay-calculator/",
  "/pay-period-calculator/",
  "/cron-expression-generator/",
  "/multi-timer/",
  "/breathing-timer/",
  "/batch-timestamp-converter/",
  "/julian-date-converter/",
]) {
  await page.goto(BASE + route, { waitUntil: "networkidle" });
  const title = await page.title();
  check(`title on ${route}`, title.length > 10, title);
  const desc = await page.$eval('meta[name="description"]', (m) => m.content).catch(() => "");
  check(`meta description on ${route}`, desc.length > 40, desc.slice(0, 60));
  const og = await page.$eval('meta[property="og:image"]', (m) => m.content).catch(() => "");
  check(`og:image on ${route}`, og.includes("/og/"), og);
  const jsonLd = await page.$$('script[type="application/ld+json"]');
  check(`jsonld on ${route}`, jsonLd.length > 0);
}

// 4. Interaction smoke tests on new tools.
await page.goto(`${BASE}/shift-planner/`, { waitUntil: "networkidle" });
await page.click("#sp-generate");
const outputHidden = await page.$eval("#sp-output", (el) => el.hidden);
check("shift-planner generates roster", outputHidden === false);
const rowCount = await page.$$eval("#sp-table-body tr", (rows) => rows.length);
check("shift-planner renders 4 employee rows", rowCount === 4, `got ${rowCount}`);
const summaryCards = await page.$$eval("#sp-summary > div", (cards) => cards.length);
check("shift-planner renders summary cards", summaryCards === 4, `got ${summaryCards}`);

await page.goto(`${BASE}/fasting-tracker/`, { waitUntil: "networkidle" });
await page.click("#ft-start");
const endVisible = await page.$eval("#ft-end", (el) => !el.hidden);
check("fasting-tracker start shows end button", endVisible);
const statusText = await page.$eval("#ft-timer-status", (el) => el.textContent);
check("fasting-tracker shows in-progress status", (statusText ?? "").includes("progress"), statusText ?? "");
await page.click("#ft-end");
const startBack = await page.$eval("#ft-start", (el) => !el.hidden);
check("fasting-tracker end returns to start", startBack);

// New batch: daily planner adds a block with overlap detection.
await page.goto(`${BASE}/daily-planner/`, { waitUntil: "networkidle" });
await page.fill("#dp-title", "Deep work");
await page.fill("#dp-start", "09:00");
await page.fill("#dp-end", "10:30");
await page.click("#dp-add");
const blockCount = await page.$$eval("#dp-list li", (items) => items.length);
check("daily-planner adds a block", blockCount === 1, `got ${blockCount}`);
const statsText = await page.$eval("#dp-stats", (el) => el.textContent ?? "");
check("daily-planner shows planned total", statsText.includes("1h 30m"), statsText);

// Work hours converter updates live.
await page.goto(`${BASE}/work-hours-converter/`, { waitUntil: "networkidle" });
await page.fill("#wh-weekly", "25");
const fteText = await page.$eval("#wh-fte", (el) => el.textContent ?? "");
check("work-hours converter computes FTE", fteText.includes("63"), fteText);

// Recurring date finder returns a real date.
await page.goto(`${BASE}/recurring-date-calculator/`, { waitUntil: "networkidle" });
const foundDate = await page.$eval("#rd-out", (el) => el.textContent ?? "");
check("recurring-date finds a date", /\d{4}/.test(foundDate), foundDate);

// Decimal hours converts 7.5 → 7:30.
await page.goto(`${BASE}/decimal-hours-converter/`, { waitUntil: "networkidle" });
await page.fill("#dh-input", "7.5");
const converted = await page.$eval("#dh-out", (el) => el.textContent ?? "");
check("decimal-hours converts", converted.includes("7:30"), converted);

// New tools batch: 10 more tools.
await page.goto(`${BASE}/hijri-date-converter/`, { waitUntil: "networkidle" });
await page.fill("#hd-greg", "2024-03-11");
const hijriResult = await page.$eval("#hd-hijri-result", (el) => el.textContent ?? "");
check(
  "hijri converter converts Gregorian to Hijri",
  hijriResult.includes("Ramadan") && hijriResult.includes("1445"),
  hijriResult,
);

await page.goto(`${BASE}/golden-hour-calculator/`, { waitUntil: "networkidle" });
await page.selectOption("#gh-city", "new-york");
await page.fill("#gh-date", "2024-06-15");
const goldenSunrise = await page.$eval("#gh-sunrise", (el) => el.textContent ?? "");
const goldenMorning = await page.$eval("#gh-golden-am", (el) => el.textContent ?? "");
check(
  "golden-hour calculator shows sunrise and golden window",
  /\d{2}:\d{2}/.test(goldenSunrise) && /\d{2}:\d{2}\s+[–-]\s+\d{2}:\d{2}/.test(goldenMorning),
  `${goldenSunrise} | ${goldenMorning}`,
);

await page.goto(`${BASE}/period-calculator/`, { waitUntil: "networkidle" });
await page.fill("#pc-last", "2024-01-01");
await page.fill("#pc-cycle", "28");
const periodNext = await page.$eval("#pc-next", (el) => el.textContent ?? "");
const periodCount = await page.$$eval("#pc-upcoming li", (items) => items.length);
check(
  "period calculator predicts next period",
  /\b20\d{2}\b/.test(periodNext) && periodCount === 6,
  `${periodNext} | ${periodCount}`,
);

await page.goto(`${BASE}/overtime-pay-calculator/`, { waitUntil: "networkidle" });
await page.fill("#ot-rate", "20");
await page.fill("#ot-hours", "45");
await page.fill("#ot-standard", "40");
await page.fill("#ot-mult", "1.5");
const overtimeTotal = await page.$eval("#ot-total-pay", (el) => el.textContent ?? "");
check("overtime calculator computes total pay", overtimeTotal.includes("950"), overtimeTotal);

await page.goto(`${BASE}/pay-period-calculator/`, { waitUntil: "networkidle" });
await page.fill("#pp-anchor", "2024-01-01");
await page.selectOption("#pp-freq", "weekly");
const paydays = await page.$$eval("#pp-list li", (items) => items.map((li) => li.textContent ?? ""));
check(
  "pay period calculator lists 12 weekly paydays",
  paydays.length === 12 && paydays[0].includes("Jan 1, 2024"),
  paydays[0] ?? "",
);

await page.goto(`${BASE}/cron-expression-generator/`, { waitUntil: "networkidle" });
const cronExpr = await page.$eval("#cg-expr", (el) => el.textContent ?? "");
const cronRuns = await page.$$eval("#cg-runs li", (items) => items.length);
check("cron generator builds expression and runs", cronExpr === "0 9 * * 1-5" && cronRuns === 5, `${cronExpr} | ${cronRuns}`);
await page.fill("#cg-minute", "99");
const cronErrorShown = await page.$eval("#cg-error", (el) => !el.hidden);
check("cron generator flags invalid field", cronErrorShown);

await page.evaluate(() => {
  try {
    localStorage.removeItem("chronova.multi-timer.state");
  } catch {
    /* ignore */
  }
});
await page.goto(`${BASE}/multi-timer/`, { waitUntil: "networkidle" });
await page.fill("#mt-name", "Pasta");
await page.fill("#mt-minutes", "1");
await page.fill("#mt-seconds", "0");
await page.click("#mt-add");
await page.click('[data-mt-action="toggle"]');
const multiRunning = await page.$eval('[data-mt-action="toggle"]', (el) => el.textContent ?? "");
const multiCount = await page.$$eval("#mt-list li", (items) => items.length);
check("multi-timer adds and starts a timer", multiRunning === "Pause" && multiCount === 1, `${multiRunning} | ${multiCount}`);
await page.click('[data-mt-action="reset"]');
const multiReset = await page.$eval('[data-mt-action="toggle"]', (el) => el.textContent ?? "");
check("multi-timer reset returns to start", multiReset === "Start", multiReset);
await page.click('[data-mt-action="remove"]');
const multiEmpty = await page.$eval("#mt-empty", (el) => !el.hidden);
check("multi-timer removes a timer and shows empty state", multiEmpty);

await page.goto(`${BASE}/breathing-timer/`, { waitUntil: "networkidle" });
await page.selectOption("#bt-pattern", "478");
const breathDesc = await page.$eval("#bt-desc", (el) => el.textContent ?? "");
await page.click("#bt-toggle");
const breathRunning = await page.$eval("#bt-toggle", (el) => el.textContent ?? "");
const breathCount = await page.$eval("#bt-count", (el) => el.textContent ?? "");
check(
  "breathing timer starts with 4-7-8 guidance",
  breathDesc.includes("7") && breathRunning === "Pause" && /\d+s/.test(breathCount),
  `${breathDesc} | ${breathCount}`,
);
await page.click("#bt-toggle");

await page.goto(`${BASE}/batch-timestamp-converter/`, { waitUntil: "networkidle" });
await page.fill("#bts-input", "1710000000\n1710003600000");
const batchRows = await page.$$eval("#bts-body tr", (rows) => rows.length);
const batchIso = await page.$eval("#bts-body tr td:last-child", (el) => el.textContent ?? "");
check(
  "batch timestamp converter converts a pasted list",
  batchRows === 2 && batchIso === "2024-03-09T16:00:00.000Z",
  `${batchRows} | ${batchIso}`,
);

await page.goto(`${BASE}/julian-date-converter/`, { waitUntil: "networkidle" });
await page.fill("#jd-date", "2000-01-01");
const julianJdn = await page.$eval("#jd-jdn", (el) => el.textContent ?? "");
const julianMidnight = await page.$eval("#jd-jd", (el) => el.textContent ?? "");
await page.fill("#jd-value", "2451545");
const julianUtc = await page.$eval("#jd-utc", (el) => el.textContent ?? "");
check(
  "julian converter maps 2000-01-01 to JDN 2451545",
  julianJdn === "2451545" && julianMidnight === "2451544.5" && julianUtc === "2000-01-01 12:00:00 UTC",
  `${julianJdn} | ${julianMidnight} | ${julianUtc}`,
);

// 5. Header preferences: new appearance controls work.
await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
await page.click("[data-prefs-toggle]");
const accentBtn = await page.$('[data-pref-accent="violet"]');
check("prefs panel has accent swatches", Boolean(accentBtn));
if (accentBtn) {
  await accentBtn.click();
  const accent = await page.$eval("html", (el) => el.dataset.accent);
  check("accent violet applies to <html>", accent === "violet", String(accent));
}
const fontBtn = await page.$('[data-pref-font="lg"]');
check("prefs panel has font size control", Boolean(fontBtn));
if (fontBtn) {
  await fontBtn.click();
  const size = await page.$eval("html", (el) => el.dataset.fontSize);
  check("font size lg applies", size === "lg", String(size));
}
const contrastToggle = await page.$("[data-pref-contrast]");
check("prefs panel has high contrast toggle", Boolean(contrastToggle));
if (contrastToggle) {
  await contrastToggle.check();
  const on = await page.$eval("html", (el) => el.classList.contains("contrast-high"));
  check("high contrast applies", on === true);
  await contrastToggle.uncheck();
}
const motionToggle = await page.$("[data-pref-motion]");
check("prefs panel has reduce-motion toggle", Boolean(motionToggle));
if (motionToggle) {
  await motionToggle.check();
  const on = await page.$eval("html", (el) => el.classList.contains("reduce-motion"));
  check("reduce motion applies", on === true);
  await motionToggle.uncheck();
}
const usageSection = await page.$("[data-usage-list]");
check("prefs panel has usage stats", Boolean(usageSection));
// Reset prefs back to defaults.
await page.evaluate(() => {
  const prefs = JSON.parse(localStorage.getItem("chronova-prefs") ?? "{}");
  prefs.accent = "default";
  prefs.fontSize = "md";
  prefs.highContrast = false;
  prefs.reduceMotion = false;
  localStorage.setItem("chronova-prefs", JSON.stringify(prefs));
});

// 6. Onboarding card appears on first visit and persists dismissal.
const fresh = await browser.newPage();
await fresh.goto(BASE, { waitUntil: "networkidle" });
const onboard = await fresh.$("[role='dialog'][aria-label='Welcome to Chronova']");
check("onboarding card shows on first visit", Boolean(onboard));
if (onboard) {
  await fresh.click("[data-onboard-start]");
  const gone = await fresh.$("[role='dialog'][aria-label='Welcome to Chronova']");
  check("onboarding dismisses", gone === null);
  await fresh.reload({ waitUntil: "networkidle" });
  const again = await fresh.$("[role='dialog'][aria-label='Welcome to Chronova']");
  check("onboarding stays dismissed", again === null);
}
await fresh.close();

// 7. Theme toggle still works.
await page.goto(BASE, { waitUntil: "networkidle" });
const before = await page.$eval("html", (el) => el.classList.contains("dark"));
await page.click("[data-theme-toggle]");
const after = await page.$eval("html", (el) => el.classList.contains("dark"));
check("theme toggle flips dark", before !== after);
await page.click("[data-theme-toggle]");

// 8. Service worker file version.
const sw = await page.evaluate(async () => (await fetch("/sw.js")).text());
check("sw cache is v10", sw.includes("chronova-offline-v10"));
check("sw precaches maskable icon", sw.includes("/icon-maskable-512.png"));
check("sw precaches shift-planner", sw.includes("/shift-planner/"));
check("sw precaches fasting-tracker", sw.includes("/fasting-tracker/"));
check("sw precaches history page", sw.includes('"/history/"'));
check("sw precaches locale history pages", sw.includes('"/hi/history/"') && sw.includes('"/es/history/"'));
for (const icon of ["/icon-maskable-192.png", "/icon-maskable-512.png"]) {
  const res = await page.goto(BASE + icon, { waitUntil: "domcontentloaded" });
  check(`maskable icon ${icon}`, res && res.status() === 200, `status ${res?.status()}`);
}

// 8b. PWA offline: precached pages load and the offline fallback renders without a network.
const offlineCtx = await browser.newContext({ serviceWorkers: "allow" });
const offlinePage = await offlineCtx.newPage();
await offlinePage.goto(`${BASE}/`, { waitUntil: "load" });
const swControlling = await offlinePage
  .evaluate(async () => {
    if (!("serviceWorker" in navigator)) return false;
    await Promise.race([
      navigator.serviceWorker.ready,
      new Promise((_, reject) => setTimeout(() => reject(new Error("sw timeout")), 15000)),
    ]);
    for (let i = 0; i < 60 && !navigator.serviceWorker.controller; i += 1) {
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
    return Boolean(navigator.serviceWorker.controller);
  })
  .catch(() => false);
check("service worker controls the page", swControlling === true);
if (swControlling) {
  await offlineCtx.setOffline(true);
  await offlinePage.goto(`${BASE}/history/`, { waitUntil: "domcontentloaded" }).catch(() => null);
  const offlineHistory = await offlinePage.$eval("h1", (el) => el.textContent?.trim() ?? "").catch(() => "");
  check("offline history page loads from cache", offlineHistory.includes("History"), offlineHistory);
  await offlinePage.goto(`${BASE}/hi/history/`, { waitUntil: "domcontentloaded" }).catch(() => null);
  const offlineHiHistory = await offlinePage.$eval("h1", (el) => el.textContent?.trim() ?? "").catch(() => "");
  check("offline hi history page loads from cache", offlineHiHistory.includes("इतिहास"), offlineHiHistory);
  await offlinePage.goto(`${BASE}/age-calculator/`, { waitUntil: "domcontentloaded" }).catch(() => null);
  const offlineFallback = await offlinePage
    .$eval("[data-offline-title]", (el) => el.textContent?.trim() ?? "")
    .catch(() => "");
  check("offline fallback renders for uncached route", offlineFallback.length > 0, offlineFallback);
  await offlineCtx.setOffline(false);
}
await offlineCtx.close();

// 9. A11y basics across key routes.
const a11yRoutes = [
  "/",
  "/tools/",
  "/shift-planner/",
  "/fasting-tracker/",
  "/interval-timer/",
  "/daily-planner/",
  "/guides/",
  "/about/",
  "/contact/",
];
for (const route of a11yRoutes) {
  await page.goto(BASE + route, { waitUntil: "networkidle" });
  const lang = await page.$eval("html", (el) => el.getAttribute("lang"));
  check(`lang on ${route}`, Boolean(lang));
  const imgNoAlt = await page.$$eval("img", (imgs) => imgs.filter((i) => i.getAttribute("alt") === null).length);
  check(`all img have alt on ${route}`, imgNoAlt === 0, `${imgNoAlt} missing`);
  const btnNoName = await page.$$eval("button", (btns) =>
    btns.filter((b) => !(b.textContent?.trim() || b.getAttribute("aria-label") || b.getAttribute("title"))).length,
  );
  check(`all buttons named on ${route}`, btnNoName === 0, `${btnNoName} unnamed`);
  const inputsNoLabel = await page.$$eval("input, select, textarea", (els) =>
    els.filter((el) => {
      if (el.getAttribute("aria-label") || el.getAttribute("aria-labelledby")) return false;
      if (el.id && document.querySelector(`label[for="${el.id}"]`)) return false;
      if (el.closest("label")) return false;
      return true;
    }).length,
  );
  check(`all form controls labelled on ${route}`, inputsNoLabel === 0, `${inputsNoLabel} unlabelled`);
  const h1Count = await page.$$eval("h1", (els) => els.length);
  check(`exactly one h1 on ${route}`, h1Count === 1, `got ${h1Count}`);
}

// 10. Contrast check: body text vs background in light + dark.
const contrastSample = async () =>
  page.evaluate(() => {
    const lum = (c) => {
      const [r, g, b] = c.match(/\d+(\.\d+)?/g).slice(0, 3).map(Number);
      const f = (v) => {
        v /= 255;
        return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
      };
      return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
    };
    const bg = getComputedStyle(document.body).backgroundColor;
    const el = document.querySelector("p, li, span");
    const fg = el ? getComputedStyle(el).color : getComputedStyle(document.body).color;
    const l1 = lum(fg);
    const l2 = lum(bg);
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  });

await page.goto(BASE, { waitUntil: "networkidle" });
const lightRatio = await contrastSample();
check("light mode contrast >= 4.5", lightRatio >= 4.5, lightRatio.toFixed(2));
await page.evaluate(() => {
  localStorage.setItem("chronova-theme", "dark");
});
await page.reload({ waitUntil: "networkidle" });
const darkRatio = await contrastSample();
check("dark mode contrast >= 4.5", darkRatio >= 4.5, darkRatio.toFixed(2));
await page.evaluate(() => localStorage.setItem("chronova-theme", "light"));

// 10b. Footer mega-links and guide scrollspy TOC.
await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
const footerCatLinks = await page.$$eval('footer nav[aria-label="Categories"] a', (a) => a.length);
check("footer has category mega-links", footerCatLinks >= 7, `got ${footerCatLinks}`);
const footerGuideLinks = await page.$$eval('footer nav[aria-label="Guides"] a', (a) => a.length);
check("footer has guide links", footerGuideLinks >= 5, `got ${footerGuideLinks}`);
const footerCollectionLinks = await page.$$eval('footer nav[aria-label="Collections"] a', (a) => a.length);
check("footer has collection links", footerCollectionLinks >= 3, `got ${footerCollectionLinks}`);

await page.goto(`${BASE}/guides/ist-vs-utc-indian-standard-time/`, { waitUntil: "networkidle" });
const tocLinks = await page.$$eval("[data-toc-link]", (a) => a.length);
check("guide page has a sticky TOC", tocLinks >= 3, `got ${tocLinks}`);
const sectionIds = await page.$$eval("[data-guide-section]", (els) => els.every((el) => Boolean(el.id)));
check("guide sections have ids for scrollspy", sectionIds);

// 10c. Palette searches guides too; tools expose HowTo JSON-LD.
await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
await page.keyboard.press("Control+k");
await page.waitForTimeout(200);
await page.keyboard.type("pomodoro technique");
await page.waitForTimeout(250);
const guideHit = await page.$$eval('[data-palette-list] a[href^="/guides/"]', (a) => a.length);
check("palette finds guides", guideHit > 0, `got ${guideHit}`);
await page.keyboard.press("Escape");

// Shared search index: home inline search and localized search link to the locale route.
await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
await page.fill("#home-search-input", "pomodoro");
await page.waitForTimeout(250);
const homeSearchHit = await page.$$eval("[data-search-results] a[href^='/pomodoro-timer/']", (a) => a.length);
check("home search lists matching tools", homeSearchHit > 0, `got ${homeSearchHit}`);
await page.goto(`${BASE}/hi/`, { waitUntil: "networkidle" });
await page.fill("#home-search-input", "pomodoro");
await page.waitForTimeout(250);
const hiSearchHref = await page.$eval("[data-search-results] a", (a) => a.getAttribute("href") ?? "").catch(() => "");
check("hi home search links to localized tool", hiSearchHref.startsWith("/hi/"), hiSearchHref);

// Recents and pinned tools resolve to locale-prefixed links on localized home.
await page.goto(`${BASE}/date-calculator/`, { waitUntil: "networkidle" });
await page.waitForTimeout(300);
const favPressed = await page.$eval("[data-favorite-toggle]", (el) => el.getAttribute("aria-pressed"));
if (favPressed !== "true") await page.click("[data-favorite-toggle]");
await page.goto(`${BASE}/hi/`, { waitUntil: "networkidle" });
await page.waitForTimeout(300);
const hiRecentHref = await page.$eval("[data-recent-list] a", (a) => a.getAttribute("href") ?? "").catch(() => "");
const hiPinnedHref = await page.$eval("[data-pinned-list] a", (a) => a.getAttribute("href") ?? "").catch(() => "");
check("hi home recents link to localized tool", hiRecentHref.startsWith("/hi/"), hiRecentHref);
check("hi home pinned list links to localized tool", hiPinnedHref.startsWith("/hi/"), hiPinnedHref);

// Localized date examples and FAQ copy use the active locale.
await page.goto(`${BASE}/hi/date-calculator/`, { waitUntil: "networkidle" });
const hiExample = await page.$eval("[data-dc-example]", (el) => el.textContent?.trim() ?? "");
check("hi date phrase examples are Devanagari", /[\u0900-\u097F]/.test(hiExample), hiExample);
await page.click("[data-dc-example]");
await page.waitForTimeout(150);
const hiExampleDays = await page.$eval("#dc-days", (el) => el.value);
check("hi localized phrase example applies a shift", Number(hiExampleDays) > 0, hiExampleDays);
await page.goto(`${BASE}/es/daily-planner/`, { waitUntil: "networkidle" });
const esFaqText = await page.$$eval("#faq-heading ~ div details summary", (els) =>
  els.map((el) => el.textContent?.trim() ?? "").join(" | "),
);
check(
  "es daily-planner FAQ is translated",
  esFaqText.includes("bloques") && !esFaqText.includes("If blocks overlap"),
  esFaqText.slice(0, 120),
);

await page.goto(`${BASE}/stopwatch/`, { waitUntil: "networkidle" });
const howToJsonLd = await page.$$eval('script[type="application/ld+json"]', (scripts) =>
  scripts.some((s) => {
    try {
      const parsed = JSON.parse(s.textContent ?? "[]");
      return Array.isArray(parsed) ? parsed.some((e) => e["@type"] === "HowTo") : parsed["@type"] === "HowTo";
    } catch {
      return false;
    }
  }),
);
check("tool page ships HowTo JSON-LD", howToJsonLd);

// 10d. Regression: payment due date renders a populated result, lead and stats.
await page.goto(`${BASE}/payment-due-date-calculator/`, { waitUntil: "networkidle" });
await page.fill("#dd-invoice", "2026-01-15");
await page.waitForTimeout(150);
const dueOut = await page.$eval("#dd-out", (el) => el.textContent?.trim() ?? "");
const dueLead = await page.$eval("#dd-lead", (el) => el.textContent?.trim() ?? "");
const dueRaw = await page.$eval("#dd-raw", (el) => el.textContent?.trim() ?? "");
const dueDays = await page.$eval("#dd-days", (el) => el.textContent?.trim() ?? "");
check("payment due date fills due date", dueOut.length > 5 && dueOut !== "--", dueOut);
check("payment due date fills lead", dueLead.includes("Net 30"), dueLead);
check("payment due date fills raw date", dueRaw.length > 5, dueRaw);
check("payment due date fills calendar days", /^\d+ days$/.test(dueDays), dueDays);

// 10e. URL sync restores shared inputs and writes changes back to the query string.
await page.goto(`${BASE}/unix-timestamp-converter/?ut-ts=1700000000`, { waitUntil: "networkidle" });
await page.waitForTimeout(500);
const restoredTs = await page.$eval("#ut-ts", (el) => el.value);
check("url sync restores query input", restoredTs === "1700000000", restoredTs);
// History capture enables after 1.1s to avoid recording page defaults.
await page.waitForTimeout(1300);
await page.fill("#ut-ts", "1710000000");
await page.waitForTimeout(1300);
check("url sync writes query after edit", page.url().includes("ut-ts=1710000000"), page.url());
const historyRows = await page.$$eval("[data-history-list] li", (rows) => rows.length);
check("calculation history renders entries", historyRows > 0, `got ${historyRows}`);

// 10f. Offline fallback page ships social metadata.
await page.goto(`${BASE}/offline/`, { waitUntil: "domcontentloaded" });
const offlineOg = await page.$eval('meta[property="og:image"]', (m) => m.content).catch(() => "");
check("offline page has og:image", offlineOg.includes("/og-image.png"), offlineOg);

// 10g. Natural-language date phrases fill the calculator form.
await page.goto(`${BASE}/date-calculator/`, { waitUntil: "networkidle" });
await page.fill("#dc-phrase", "in 30 days");
await page.click("#dc-phrase-apply");
await page.waitForTimeout(150);
const phraseDays = await page.$eval("#dc-days", (el) => el.value);
const phraseOut = await page.$eval("#dc-out-value", (el) => el.textContent?.trim() ?? "");
check("date phrase sets 30-day shift", phraseDays === "30", phraseDays);
check("date phrase produces a result date", phraseOut.length > 4 && phraseOut !== "--", phraseOut);

await page.fill("#dc-phrase", "next Friday");
await page.click("#dc-phrase-apply");
await page.waitForTimeout(150);
const phraseWeekday = await page.$eval("#dc-out-weekday", (el) => el.textContent ?? "");
check("next Friday resolves to a Friday", phraseWeekday.includes("Friday"), phraseWeekday);

await page.fill("#dc-phrase", "banana");
await page.click("#dc-phrase-apply");
const phraseErrHidden = await page.$eval("#dc-phrase-error", (el) => el.hidden);
check("unrecognised date phrase shows an error", phraseErrHidden === false);

await page.fill("#dc-phrase", "3 महीने बाद");
await page.click("#dc-phrase-apply");
await page.waitForTimeout(150);
const devMonths = await page.$eval("#dc-months", (el) => el.value);
const devOp = await page.$eval('[data-dc-op="add"]', (el) => el.getAttribute("aria-pressed"));
check("Devanagari phrase sets 3 months add", devMonths === "3" && devOp === "true", `${devMonths}/${devOp}`);

await page.fill("#dc-phrase", "hace 2 semanas");
await page.click("#dc-phrase-apply");
await page.waitForTimeout(150);
const esWeeks = await page.$eval("#dc-weeks", (el) => el.value);
const esOp = await page.$eval('[data-dc-op="subtract"]', (el) => el.getAttribute("aria-pressed"));
check("Spanish phrase sets 2 weeks subtract", esWeeks === "2" && esOp === "true", `${esWeeks}/${esOp}`);

await page.fill("#dc-phrase", "in 3 business days");
await page.click("#dc-phrase-apply");
await page.waitForTimeout(150);
const bizDays = await page.$eval("#dc-days", (el) => el.value);
const bizIso = await page.$eval("#dc-out-iso", (el) => el.textContent?.trim() ?? "");
const bizCount = Number(bizDays);
check(
  "business-day phrase fills a worked-day shift",
  Number.isInteger(bizCount) && bizCount >= 3 && bizCount <= 5 && /^\d{4}-\d{2}-\d{2}$/.test(bizIso),
  `${bizDays}/${bizIso}`,
);

await page.fill("#dc-phrase", "50000 years from now");
await page.click("#dc-phrase-apply");
await page.waitForTimeout(150);
const rangeErrHidden = await page.$eval("#dc-phrase-error", (el) => el.hidden);
const rangeErrText = await page.$eval("#dc-phrase-error", (el) => el.textContent?.trim() ?? "");
check("out-of-range date phrase shows a range error", rangeErrHidden === false && rangeErrText.length > 0, rangeErrText);

// Month-end clamping is applied by the calculator (31 Jan + 1 month → 28/29 Feb).
await page.fill("#dc-start", "2026-01-31");
await page.fill("#dc-years", "0");
await page.fill("#dc-months", "1");
await page.fill("#dc-weeks", "0");
await page.fill("#dc-days", "0");
await page.waitForTimeout(150);
const jan31 = await page.$eval("#dc-out-iso", (el) => el.textContent?.trim() ?? "");
check("month-end clamp: 31 Jan + 1 month → 28 Feb 2026", jan31 === "2026-02-28", jan31);

await page.fill("#dc-start", "2028-01-31");
await page.waitForTimeout(150);
const leapClamp = await page.$eval("#dc-out-iso", (el) => el.textContent?.trim() ?? "");
check("month-end clamp in leap year → 29 Feb 2028", leapClamp === "2028-02-29", leapClamp);

// 10h. Embed mode strips site chrome and the toolbar exposes embed code.
await page.goto(`${BASE}/date-calculator/?embed=1`, { waitUntil: "networkidle" });
const embedAttr = await page.evaluate(() => document.documentElement.dataset.embed);
const headerDisplay = await page.$eval("[data-header]", (el) => getComputedStyle(el).display).catch(() => "missing");
const footerDisplay = await page.$eval("footer", (el) => getComputedStyle(el).display).catch(() => "missing");
check("embed=1 sets embed mode", embedAttr === "true", String(embedAttr));
check("embed mode hides header", headerDisplay === "none", headerDisplay);
check("embed mode hides footer", footerDisplay === "none", footerDisplay);
const embedBtn = await page.$("[data-toolbar-embed]");
check("toolbar has embed button", Boolean(embedBtn));
const embedCrumbDisplay = await page.$eval("[data-tool-breadcrumbs]", (el) => getComputedStyle(el).display).catch(() => "missing");
const embedToolbarDisplay = await page.$eval("[data-tool-toolbar]", (el) => getComputedStyle(el).display).catch(() => "missing");
const embedSecondaryVisible = await page.$$eval("[data-tool-secondary]", (els) =>
  els.filter((el) => getComputedStyle(el).display !== "none").length,
);
check("embed mode hides breadcrumbs", embedCrumbDisplay === "none", embedCrumbDisplay);
check("embed mode hides toolbar", embedToolbarDisplay === "none", embedToolbarDisplay);
check("embed mode hides secondary sections", embedSecondaryVisible === 0, `got ${embedSecondaryVisible}`);

await page.goto(`${BASE}/date-calculator/`, { waitUntil: "networkidle" });
const noEmbedAttr = await page.evaluate(() => document.documentElement.dataset.embed);
check("normal mode clears embed mode", noEmbedAttr === undefined, String(noEmbedAttr));

// 10i. Global history & favorites page lists saved items and deep-links restore.
await page.goto(`${BASE}/date-calculator/`, { waitUntil: "networkidle" });
await page.waitForTimeout(1300);
await page.fill("#dc-days", "7");
await page.waitForTimeout(1300);
const favBeforeHistory = await page.$eval("[data-favorite-toggle]", (el) => el.getAttribute("aria-pressed"));
if (favBeforeHistory !== "true") await page.click("[data-favorite-toggle]");
await page.goto(`${BASE}/history/`, { waitUntil: "networkidle" });
const historyPageTitle = await page.$eval("h1", (el) => el.textContent?.trim() ?? "");
check("history page renders heading", historyPageTitle.includes("History"), historyPageTitle);
const favCards = await page.$$eval("[data-history-favorites] > *", (els) => els.length);
check("history page lists pinned tools", favCards > 0, `got ${favCards}`);
const restoreHref = await page.$eval("[data-history-page-list] a", (a) => a.getAttribute("href")).catch(() => "");
check("history page links to restore snapshot", Boolean(restoreHref && restoreHref.includes("?restore=")), String(restoreHref));
if (restoreHref) {
  await page.goto(`${BASE}${restoreHref}`, { waitUntil: "networkidle" });
  await page.waitForTimeout(500);
  const restoredDays = await page.$eval("#dc-days", (el) => el.value);
  check("restore deep link refills the tool", restoredDays === "7", restoredDays);
}

await page.goto(`${BASE}/hi/history/`, { waitUntil: "networkidle" });
const hiHistoryTitle = await page.$eval("h1", (el) => el.textContent?.trim() ?? "");
check("hi history page localized", hiHistoryTitle.includes("इतिहास"), hiHistoryTitle);
await page.goto(`${BASE}/history/`, { waitUntil: "networkidle" });
await page.click("[data-history-page-clear]");
await page.waitForTimeout(150);
const clearedRows = await page.$$eval("[data-history-page-list] li", (els) => els.length);
check("history page clear empties list", clearedRows === 0, `got ${clearedRows}`);

await page.goto(`${BASE}/date-calculator/?restore=123456`, { waitUntil: "networkidle" });
await page.waitForTimeout(300);
const missingRestoreUrl = page.url();
const missingRestoreToast = await page.$eval("[data-toast-root]", (el) => el.textContent?.trim() ?? "").catch(() => "");
check("missing restore strips query param", !missingRestoreUrl.includes("restore="), missingRestoreUrl);
check("missing restore shows feedback toast", missingRestoreToast.length > 0, missingRestoreToast);

// 10j. Persona onboarding personalises the homepage.
await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
await page.evaluate(() => {
  localStorage.removeItem("chronova-onboarded");
  localStorage.removeItem("chronova-persona");
});
await page.reload({ waitUntil: "networkidle" });
const personaEmptyVisible = await page.$eval("[data-persona-empty]", (el) => !el.hidden);
const personaPanelsInitial = await page.$$eval("[data-persona-panel]", (els) => els.filter((el) => !el.hidden).length);
check("persona picker shows empty state before choosing", personaEmptyVisible && personaPanelsInitial === 0, `empty=${personaEmptyVisible} panels=${personaPanelsInitial}`);
const personaButtons = await page.$$("[data-onboard-persona]");
check("onboarding offers persona choices", personaButtons.length >= 4, `got ${personaButtons.length}`);
if (personaButtons.length > 0) {
  await personaButtons[0].click();
  await page.waitForTimeout(200);
  const personaSectionVisible = await page.$eval("[data-persona-section]", (el) => !el.hidden);
  const personaPanelVisible = await page.$$eval("[data-persona-panel]", (els) => els.filter((el) => !el.hidden).length);
  check("persona section appears on homepage", personaSectionVisible);
  check("exactly one persona panel is shown", personaPanelVisible === 1, `got ${personaPanelVisible}`);
  const emptyHiddenAfter = await page.$eval("[data-persona-empty]", (el) => el.hidden);
  check("persona empty state hides after picking", emptyHiddenAfter);
}
const freelancerOption = await page.$("[data-persona-option='freelancer']");
check("homepage persona picker is available", Boolean(freelancerOption));
if (freelancerOption) {
  await freelancerOption.click();
  await page.waitForTimeout(200);
  const activePanels = await page.$$eval("[data-persona-panel]", (els) =>
    els.filter((el) => !el.hidden).map((el) => el.getAttribute("data-persona-panel")),
  );
  const pickedPressed = await page.$eval("[data-persona-option='freelancer']", (el) => el.getAttribute("aria-pressed"));
  const storedPersona = await page.evaluate(() => localStorage.getItem("chronova-persona"));
  check("persona can be changed after onboarding", activePanels.length === 1 && activePanels[0] === "freelancer", activePanels.join(","));
  check("persona picker marks selection pressed", pickedPressed === "true", String(pickedPressed));
  check("persona change is saved locally", storedPersona === "freelancer", String(storedPersona));
}

// 11. OG images exist for the new tools (served from public/).
for (const og of [
  "/og/tools/shift-planner.png",
  "/og/tools/fasting-tracker.png",
  "/og/tools/interval-timer.png",
  "/og/tools/daily-planner.png",
  "/og/tools/retirement-calculator.png",
  "/og/tools/bell-schedule-generator.png",
  "/og/tools/decimal-hours-converter.png",
  "/og/tools/alarm-clock.png",
  "/og/tools/weekly-planner.png",
  "/og/tools/hijri-date-converter.png",
  "/og/tools/golden-hour-calculator.png",
  "/og/tools/period-calculator.png",
  "/og/tools/overtime-pay-calculator.png",
  "/og/tools/pay-period-calculator.png",
  "/og/tools/cron-expression-generator.png",
  "/og/tools/multi-timer.png",
  "/og/tools/breathing-timer.png",
  "/og/tools/batch-timestamp-converter.png",
  "/og/tools/julian-date-converter.png",
  "/og/guides/ist-vs-utc-indian-standard-time.png",
  "/og/categories/date-calculators.png",
  "/og/home.png",
]) {
  const res = await page.goto(BASE + og, { waitUntil: "domcontentloaded" });
  check(`OG image ${og}`, res && res.status() === 200, `status ${res?.status()}`);
}

// 12. Mobile viewport smoke (390×844): no horizontal overflow, menu and tools usable.
const mobileCtx = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
});
await mobileCtx.addInitScript(() => {
  try {
    localStorage.setItem("chronova-onboarded", "1");
    localStorage.setItem("chronova-theme", "light");
  } catch {
    /* ignore */
  }
});
const mobile = await mobileCtx.newPage();
for (const route of ["/", "/tools/", "/date-calculator/", "/history/", "/hi/"]) {
  await mobile.goto(BASE + route, { waitUntil: "networkidle" });
  const overflow = await mobile.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  check(`mobile no horizontal overflow on ${route}`, overflow <= 1, `overflow ${overflow}px`);
  const mobileH1 = await mobile.$("h1");
  check(`mobile renders h1 on ${route}`, Boolean(mobileH1));
}
await mobile.goto(BASE + "/", { waitUntil: "networkidle" });
const menuToggle = await mobile.$("[data-menu-toggle]");
check("mobile header exposes menu toggle", Boolean(menuToggle));
if (menuToggle) {
  const menuVisibleBefore = await menuToggle.isVisible();
  check("mobile menu toggle is visible", menuVisibleBefore);
  await menuToggle.click();
  await mobile.waitForTimeout(150);
  const menuOpen = await mobile.$eval("#mobile-menu", (el) => !el.hidden);
  const expanded = await menuToggle.getAttribute("aria-expanded");
  check("mobile menu opens and updates aria-expanded", menuOpen && expanded === "true", `${menuOpen}/${expanded}`);
  await menuToggle.click();
  await mobile.waitForTimeout(150);
  const menuClosed = await mobile.$eval("#mobile-menu", (el) => el.hidden);
  check("mobile menu closes again", menuClosed);
}
await mobile.goto(`${BASE}/date-calculator/`, { waitUntil: "networkidle" });
await mobile.fill("#dc-phrase", "in 30 days");
await mobile.click("#dc-phrase-apply");
await mobile.waitForTimeout(150);
const mobileDays = await mobile.$eval("#dc-days", (el) => el.value);
check("mobile date calculator applies phrase", mobileDays === "30", mobileDays);
await mobileCtx.close();

// 13. Cross-browser smoke: Microsoft Edge (Chromium) renders and runs the tool.
const edgePath = findEdge();
if (edgePath) {
  const edgeBrowser = await chromium.launch({ executablePath: edgePath, headless: true });
  const edgePage = await edgeBrowser.newPage({ viewport: { width: 1280, height: 900 } });
  await edgePage.goto(`${BASE}/`, { waitUntil: "networkidle" });
  check("edge: home renders h1", Boolean(await edgePage.$("h1")));
  const edgeThemeBefore = await edgePage.$eval("html", (el) => el.classList.contains("dark"));
  await edgePage.click("[data-theme-toggle]");
  const edgeThemeAfter = await edgePage.$eval("html", (el) => el.classList.contains("dark"));
  check("edge: theme toggle flips", edgeThemeBefore !== edgeThemeAfter);
  await edgePage.goto(`${BASE}/date-calculator/`, { waitUntil: "networkidle" });
  await edgePage.fill("#dc-phrase", "in 30 days");
  await edgePage.click("#dc-phrase-apply");
  await edgePage.waitForTimeout(150);
  const edgeDays = await edgePage.$eval("#dc-days", (el) => el.value);
  check("edge: date calculator phrase works", edgeDays === "30", edgeDays);
  const edgeSw = await edgePage.evaluate(async () => (await fetch("/sw.js")).text()).catch(() => "");
  check("edge: service worker asset served", edgeSw.includes("chronova-offline-v10"));
  await edgeBrowser.close();
} else {
  console.log("Microsoft Edge not found — skipping Edge smoke (set EDGE_PATH to enable).");
}

await browser.close();

console.log(`\n${passed} passed, ${failed} failed.`);
if (failures.length) {
  console.log("\nFailures:");
  for (const f of failures) console.log(` - ${f}`);
}
process.exit(failed === 0 ? 0 : 1);
