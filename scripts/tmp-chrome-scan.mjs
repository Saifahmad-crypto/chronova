import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

// English-looking text nodes on key NON-tool hi pages (chrome leftovers).
const pages = [
  "dist/hi/index.html",
  "dist/hi/tools/index.html",
  "dist/hi/about/index.html",
  "dist/hi/contact/index.html",
  "dist/hi/privacy/index.html",
  "dist/hi/terms/index.html",
  "dist/hi/tools/world-clock/index.html",
  "dist/hi/guides/index.html",
];

// Known-OK English (brand, kbd, proper nouns, native language names)
const keep = /^(Chronova|Esc|Ctrl|Enter|Tab|Space|Space|English|Español|UTC|ISO|HTML|JSON|CSV|ICS|API|URL|PDF|AM|PM|GMT|DST|PWA|km|m\/s|kg|mi|°|×|↔|©|\?|!|@|#|\$|%|&|\(|\)|\[|\]|\{|\}|\/|\\|,|\.|:|;|\||-|–|—|_|=|\+|~|\^|\*|"|'|`|<|>|…|•|→|←|↑|↓|·)$/;

for (const page of pages) {
  const f = join(process.cwd(), page);
  if (!existsSync(f)) {
    console.log(`-- ${page}: MISSING`);
    continue;
  }
  const html = readFileSync(f, "utf8");
  const nodes = html.match(/>([^<>{}]+)</g) || [];
  const seen = new Set();
  for (const raw of nodes) {
    const text = raw.slice(1, -1).replace(/\s+/g, " ").trim();
    if (text.length < 3 || text.length > 90) continue;
    if (!/[A-Za-z]/.test(text)) continue;
    if (keep.test(text)) continue;
    // Latin-script only (hi/es localized text contains Devanagari/accented)
    if (/[À-ÿñÑáéíóúüÁÉÍÓÚÜ]/.test(text)) continue;
    if (!/[A-Za-z]{3}/.test(text)) continue;
    seen.add(text);
  }
  console.log(`\n-- ${page} (${seen.size}) --`);
  for (const t of seen) console.log(`   ${t}`);
}
