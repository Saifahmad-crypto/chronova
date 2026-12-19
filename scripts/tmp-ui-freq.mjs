import { readFileSync, readdirSync, existsSync, statSync } from "node:fs";
import { join } from "node:path";

// Count English text-node frequency across built hi tool pages (UI still English there).
const distHi = join(process.cwd(), "dist", "hi");
const counts = new Map();
let pages = 0;

for (const dir of readdirSync(distHi)) {
  const f = join(distHi, dir, "index.html");
  if (!existsSync(f) || !statSync(f).isFile()) continue;
  const html = readFileSync(f, "utf8");
  // Text nodes: >text< where text has letters and no tags/braces
  const nodes = html.match(/>([^<>{}]+)</g) || [];
  let onPage = false;
  for (const raw of nodes) {
    const text = raw.slice(1, -1).replace(/\s+/g, " ").trim();
    if (text.length < 2 || text.length > 60) continue;
    if (!/[A-Za-z]/.test(text)) continue;
    // Skip obvious non-UI (brand, kbd, numbers+units, meta)
    if (/^[\d\s.,:+\-–—/%]+$/.test(text)) continue;
    counts.set(text, (counts.get(text) || 0) + 1);
    onPage = true;
  }
  if (onPage) pages += 1;
}

const sorted = [...counts.entries()].sort((a, b) => b[1] - a[1]);
console.log(`pages: ${pages}, unique strings: ${sorted.length}`);
console.log("\n-- frequency >= 5 --");
for (const [text, n] of sorted) if (n >= 5) console.log(`${String(n).padStart(4)}  ${text}`);
