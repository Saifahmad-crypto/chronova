import { readFileSync, readdirSync } from "node:fs";

const read = (p) => readFileSync(`dist/${p}`, "utf8");
const checks = [];
const check = (name, ok, detail = "") => checks.push([ok, name, detail]);

// Hindi tool page
const hi = read("hi/world-clock/index.html");
check("hi lang attr", hi.includes('<html lang="hi">'));
check("hi h1 localized", /<h1[^>]*>\s*वर्ल्ड क्लॉक\s*<\/h1>/.test(hi));
check("hi nav localized", />\s*टूल्स\s*</.test(hi));
check("hi footer tagline", hi.includes("समय, सरल"));
check("hi canonical", hi.includes('rel="canonical" href="https://chronova.example.com/hi/world-clock/"'));
check("hi hreflang es", hi.includes('hreflang="es" href="https://chronova.example.com/es/world-clock/"'));
check("hi switcher", />\s*हिन्दी\s*</.test(hi));

// Spanish tools index
const es = read("es/tools/index.html");
check("es lang attr", es.includes('<html lang="es">'));
check("es h1", /<h1[^>]*>\s*Todas las herramientas\s*<\/h1>/.test(es));
check("es tool card localized", es.includes("Reloj mundial"));
check("es canonical", es.includes('rel="canonical" href="https://chronova.example.com/es/tools/"'));

// English unchanged
const en = read("tools/index.html");
check("en lang attr", en.includes('<html lang="en">'));
check("en h1", /<h1[^>]*>\s*All tools\s*<\/h1>/.test(en));
check("en canonical", en.includes('rel="canonical" href="https://chronova.example.com/tools/"'));
check("en hreflang hi alternate", en.includes('hreflang="hi" href="https://chronova.example.com/hi/tools/"'));
check("en no locale prefix in nav", en.includes('href="/tools/"'));

// English tool page keeps English name
const enTool = read("world-clock/index.html");
check("en tool h1 English", /<h1[^>]*>\s*World Clock\s*<\/h1>/.test(enTool));
check("en tool canonical", enTool.includes('rel="canonical" href="https://chronova.example.com/world-clock/"'));

// Hindi category page (dynamic route wrapper)
const hiCat = read("hi/categories/timers-clocks/index.html");
check("hi category page built", hiCat.includes('<html lang="hi">'));

// Hindi guide page
const hiGuide = read("hi/guides/ist-vs-utc-indian-standard-time/index.html");
check("hi guide page built", hiGuide.includes('<html lang="hi">'));

// ---------------------------------------------------------------------------
// Phase 2: localized *content* (tool bodies, categories, guides, static pages)
// ---------------------------------------------------------------------------

// Hindi tool body (timers-clocks overlay)
const hiAlarm = read("hi/alarm-clock/index.html");
check("hi tool seoTitle localized", hiAlarm.includes("ऑनलाइन अलार्म क्लॉक"));
check("hi tool intro localized", hiAlarm.includes("लाइव काउंटडाउन"));
check("hi tool faq localized", hiAlarm.includes("क्या अलार्म टैब बंद करने पर भी चलेगा"));
check("hi tool h1 not English", !hiAlarm.includes(">Alarm Clock<"));

// Spanish tool body (personal-time overlay)
const esWeekly = read("es/weekly-planner/index.html");
check("es tool seoTitle localized", esWeekly.includes("Planificador semanal"));
check("es tool intro localized", esWeekly.includes("bloques de tiempo"));
check("es tool faq localized", esWeekly.includes("¿Cómo se manejan los solapamientos"));
check("es tool h1 not English", !esWeekly.includes(">Weekly Planner<"));

// Spanish tool body from a second category (developer-tools overlay)
const esUnix = read("es/unix-timestamp-converter/index.html");
check("es developer tool localized", esUnix.includes("Convierte entre timestamps Unix"));

// Hindi category page (content overlay via categories.ts)
const hiWorldTime = read("hi/categories/world-time/index.html");
check("hi category h1 localized", hiWorldTime.includes("वर्ल्ड टाइम और टाइमज़ोन"));
check("hi category h1 not English", !hiWorldTime.includes("World Time &amp; Timezones"));

// Guides hub (strings overlay)
const hiGuidesHub = read("hi/guides/index.html");
check("hi guides hub h1", hiGuidesHub.includes("समय, आसान शब्दों में"));
const esGuidesHub = read("es/guides/index.html");
check("es guides hub h1", esGuidesHub.includes("El tiempo, explicado"));

// Guide detail body (guides.ts overlay) — localized title must replace the English h1;
// the English title may still appear inside search-index haystacks (cross-language matching).
check("hi guide body localized", hiGuide.includes("IST बनाम UTC: भारतीय मानक समय को समझना"));
check("hi guide h1 not English", !/<h1[^>]*>\s*Understanding Indian Standard Time\s*<\/h1>/.test(hiGuide));
check("hi guide takeaways localized", hiGuide.includes("मुख्य बातें"));
const esGuide = read("es/guides/unix-timestamps-explained/index.html");
check(
  "es guide body localized",
  esGuide.includes("Marcas de tiempo Unix explicadas (segundos, milisegundos y zonas horarias)"),
);
check(
  "es guide h1 not English",
  !/<h1[^>]*>\s*Unix Timestamps Explained[^<]*<\/h1>/.test(esGuide),
);
check("es guide takeaways localized", esGuide.includes("Ideas clave"));

// Static legal pages (strings overlay)
const hiPrivacy = read("hi/privacy/index.html");
check("hi privacy localized", hiPrivacy.includes("गोपनीयता नीति"));
check("hi privacy not English", !hiPrivacy.includes(">Privacy Policy<"));
const esTerms = read("es/terms/index.html");
check("es terms localized", !esTerms.includes(">Terms of Use<"));
const hiContact = read("hi/contact/index.html");
check("hi contact localized", !hiContact.includes(">Get in touch<"));
const esAbout = read("es/about/index.html");
check("es about localized", !esAbout.includes("The tools shouldn't be."));

// Audience collection pages (strings overlay)
const esFreelancers = read("es/tools/for-freelancers/index.html");
check("es collection localized", esFreelancers.includes("Herramientas para freelancers"));
check("es collection eyebrow", esFreelancers.includes("Colecciones"));
const hiStudents = read("hi/tools/for-students/index.html");
check("hi collection localized", hiStudents.includes("छात्रों के लिए टूल्स"));
check("hi collection not English", !hiStudents.includes(">Tools for Students<"));

// 404 page builds with the English strings (static404.html, always locale en)
const notFound = read("404.html");
check("404 built", notFound.includes("This page slipped out of time."));
check("404 view count dynamic", notFound.includes("View all 82"));

// Offline fallback carries all three locales for client-side swapping
const offline = read("offline/index.html");
check("offline i18n payload", offline.includes('data-offline-i18n') && offline.includes('"hi"') && offline.includes('"es"'));
check("offline swap script", offline.includes("data-offline-title"));

// strings.ts key parity — every key exists exactly once per locale
{
  const src = readFileSync(new URL("../src/i18n/strings.ts", import.meta.url), "utf8");
  const counts = { en: 0, hi: 0, es: 0 };
  let current = null;
  for (const line of src.split(/\r?\n/)) {
    const open = line.match(/^  (en|hi|es): \{$/);
    if (open) {
      current = open[1];
      continue;
    }
    if (current) {
      if (/^  \},?$/.test(line)) {
        current = null;
        continue;
      }
      if (/^    "[^"]+":/.test(line)) counts[current] += 1;
    }
  }
  check(
    "strings key parity (en=hi=es)",
    counts.en === counts.hi && counts.hi === counts.es && counts.en > 250,
    `en=${counts.en} hi=${counts.hi} es=${counts.es}`,
  );
}

// Per-tool UI overlay parity — every page fallback key must exist in hi + es,
// and overlays must not invent keys the page doesn't know.
{
  const stringsSrc = readFileSync(new URL("../src/i18n/strings.ts", import.meta.url), "utf8");
  const commonKeys = new Set([...stringsSrc.matchAll(/"uiCommon\.(\w+)":/g)].map((m) => m[1]));

  const overlayByLocale = {};
  for (const locale of ["hi", "es"]) {
    const dir = new URL(`../src/i18n/content/${locale}/tools/`, import.meta.url);
    overlayByLocale[locale] = {};
    for (const file of readdirSync(dir).filter((f) => f.endsWith(".ts"))) {
      const mod = await import(new URL(file, dir).href);
      for (const [slug, entry] of Object.entries(mod.default ?? {})) {
        if (entry.ui) overlayByLocale[locale][slug] = entry.ui;
      }
    }
  }

  const pagesDir = new URL("../src/pages/", import.meta.url);
  let converted = 0;
  for (const file of readdirSync(pagesDir).filter((f) => f.endsWith(".astro"))) {
    const src = readFileSync(new URL(file, pagesDir), "utf8");
    const match = src.match(/useToolUi\(\s*locale,\s*"([\w-]+)",\s*\{([\s\S]*?)\n\s*\}\s*\)/);
    if (!match) continue;
    converted += 1;
    const slug = match[1];
    // Keys are declared one per line at 2-space indent; scanning raw text would
    // also match "word:" inside string values (e.g. "browser's timezone:").
    const keys = [...match[2].matchAll(/^  (\w+):\s*"/gm)].map((m) => m[1]);
    for (const locale of ["hi", "es"]) {
      const ui = overlayByLocale[locale][slug];
      const missing = keys.filter((k) => !ui || !(k in ui));
      const extra = ui ? Object.keys(ui).filter((k) => !keys.includes(k) && !commonKeys.has(k)) : [];
      check(
        `tool ui ${locale}: ${slug}`,
        missing.length === 0 && extra.length === 0,
        `missing=[${missing.join(",")}] extra=[${extra.join(",")}]`,
      );
    }
  }
  check("tool ui: at least one page converted", converted >= 1, `converted=${converted}`);
}

let failed = 0;
for (const [ok, name, detail] of checks) {
  if (!ok) {
    failed += 1;
    console.log(`FAIL: ${name} ${detail}`);
  }
}
console.log(`\n${checks.length - failed} passed, ${failed} failed.`);
process.exit(failed === 0 ? 0 : 1);
