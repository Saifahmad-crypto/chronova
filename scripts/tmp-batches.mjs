import { tools } from "../src/data/tools.ts";
import { categories } from "../src/data/categories.ts";

const byCat = new Map();
for (const t of tools) {
  if (!byCat.has(t.category)) byCat.set(t.category, []);
  byCat.get(t.category).push(t.slug);
}
console.log(`tools: ${tools.length}, categories: ${categories.length}`);
for (const c of categories) {
  const slugs = byCat.get(c.slug) ?? [];
  console.log(`${c.slug} (${slugs.length}): ${slugs.join(", ")}`);
}
const rest = [...byCat.keys()].filter((k) => !categories.some((c) => c.slug === k));
for (const k of rest) console.log(`UNCATEGORISED ${k}: ${byCat.get(k).join(", ")}`);
