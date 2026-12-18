import { readFileSync } from "node:fs";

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

let failed = 0;
for (const [ok, name, detail] of checks) {
  if (!ok) {
    failed += 1;
    console.log(`FAIL: ${name} ${detail}`);
  }
}
console.log(`\n${checks.length - failed} passed, ${failed} failed.`);
process.exit(failed === 0 ? 0 : 1);
