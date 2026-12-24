/**
 * Scans built hi/es tool pages for English-looking text nodes that the
 * per-tool UI localization may have missed. Review tool: output is meant
 * to be read by a human (allowlisted proper nouns, kbd keys, zone IDs and
 * format tokens are skipped).
 *
 * Usage: node scripts/scan-ui-english.mjs [locale ...]   (default: hi es)
 */
import { readFileSync, readdirSync, existsSync, statSync } from "node:fs";
import { join } from "node:path";

const locales = process.argv.slice(2).length > 0 ? process.argv.slice(2) : ["hi", "es"];

// Text that is allowed to stay English on localized pages.
const ALLOW = [
  /^(Chronova|Saif Ahmad|GitHub|X \(Twitter\)|LinkedIn|Instagram|YouTube|Discord|Slack)$/,
  /^(Esc|Ctrl|Alt|Shift|Enter|Tab|Space|Backspace|Delete|Home|End|PgUp|PgDn|Ins|Del)$/,
  /^(UTC|GMT|IST|DST|ISO|ICS|JSON|CSV|TSV|HTML|CSS|API|URL|UTC[+-]\d{2}:?\d{2})$/,
  /^(AM|PM|a\.m\.|p\.m\.|Noon|Midnight)$/,
  /^\d{4}-\d{2}-\d{2}/, // format tokens like 2025-01-15 (ISO)
  /^[A-Z][A-Za-z_]+\/[A-Za-z_+0-9\- ]+(\/[A-Za-z_+0-9\- ]+)*$/, // IANA zone IDs (America/New_York, America/Argentina/La Rioja)
  /^English$/, // native language name in the locale switcher
  /^[^A-Za-z]*$/, // no letters at all
  /^\W+$/, // punctuation only
  /^[\d\s.,:+\-–—/%()x×°]+$/, // numbers/units
  /^@\w+$/, // handles
  /^https?:\/\/\S+$/,
  /^\d+:\d+$/, // times / ratios like 16:8
  /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)( |$)/, // "Mon–Fri" fragments
  /— (United States|United Kingdom|India|Canada|Australia|Germany|France|Brazil|Mexico|Japan|Spain|Italy|the Netherlands|Sweden|Switzerland|Singapore|the United Arab Emirates|South Africa|South Korea|Indonesia|China|Nigeria|Kenya|Egypt|Turkey|Poland|Portugal|Greece|Argentina|Chile|Colombia|Peru|Thailand|Vietnam|Philippines|Malaysia|Pakistan|Bangladesh|Nepal|Sri Lanka|New Zealand|Ireland|Norway|Denmark|Finland|Belgium|Austria|Switzerland)$/,
  /^(New York|Los Angeles|Chicago|Toronto|Vancouver|Mexico City|São Paulo|Buenos Aires|London|Paris|Berlin|Madrid|Rome|Amsterdam|Stockholm|Istanbul|Moscow|Cairo|Lagos|Johannesburg|Nairobi|Dubai|Riyadh|Karachi|New Delhi|Dhaka|Kathmandu|Bangkok|Singapore|Hong Kong|Shanghai|Seoul|Tokyo|Jakarta|Sydney|Melbourne|Auckland|Honolulu|Anchorage|UTC) — /,
  /\b(Chime|Beep|Radar|Bells|Percussion)\b/, // alarm sound names
  /\b(HIIT|Tabata|EMOM|FTE|Net|LMP|LMT|GMT|UTC|ISO|Unix|Discord|WhatsApp|Slack|Zoom|Teams)\b/,
  /\b(googleapis|nager\.date|localStorage|AudioContext|serviceWorker)\b/,
  /^e\.g\. /,
  /^(Copy|Copied|Press Ctrl\+C)$/, // global copy feedback (localized separately via copy.*)
];

const isEnglishish = (text) => {
  if (!/[A-Za-z]{3}/.test(text)) return false;
  // Devanagari or Spanish accents → already localized
  if (/[\u0900-\u097F]/.test(text)) return false;
  if (/[À-ÿñÑáéíóúüÁÉÍÓÚÜ]/.test(text)) return false;
  const letters = text.replace(/[^A-Za-z]/g, "");
  if (letters.length < 4) return false;
  return true;
};

let total = 0;
for (const locale of locales) {
  const dir = join(process.cwd(), "dist", locale);
  if (!existsSync(dir)) {
    console.log(`-- dist/${locale} missing`);
    continue;
  }
  const rows = [];
  for (const entry of readdirSync(dir)) {
    const file = join(dir, entry, "index.html");
    if (!existsSync(file) || !statSync(file).isFile()) continue;
    // Strip non-visible markup (scripts/styles/templates/SVG/comments) so
    // serialized data and inline code don't flood the text scan.
    const html = readFileSync(file, "utf8")
      .replace(/<script\b[\s\S]*?<\/script>/gi, " ")
      .replace(/<style\b[\s\S]*?<\/style>/gi, " ")
      .replace(/<template\b[\s\S]*?<\/template>/gi, " ")
      .replace(/<svg\b[\s\S]*?<\/svg>/gi, " ")
      .replace(/<!--[\s\S]*?-->/g, " ");
    const nodes = html.match(/>([^<>{}]+)</g) || [];
    const hits = new Set();
    for (const raw of nodes) {
      const text = raw.slice(1, -1).replace(/\s+/g, " ").trim();
      if (text.length < 4 || text.length > 90) continue;
      if (!isEnglishish(text)) continue;
      if (ALLOW.some((re) => re.test(text))) continue;
      hits.add(text);
    }
    if (hits.size > 0) rows.push([entry, [...hits]]);
  }
  rows.sort((a, b) => b[1].length - a[1].length);
  console.log(`\n=== ${locale}: ${rows.length} page(s) with candidate English ===`);
  for (const [slug, hits] of rows) {
    total += hits.length;
    console.log(`\n[${slug}]`);
    for (const h of hits) console.log(`   ${h}`);
  }
}
console.log(`\nTOTAL candidates: ${total}`);
