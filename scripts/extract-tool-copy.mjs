/**
 * Dumps the <ToolLayout …> props (seoTitle/seoDescription/intro/howTo/faqs)
 * for every tool page, grouped by category, so translations can be written
 * against the exact English source.
 *
 * Usage: node scripts/extract-tool-copy.mjs [slug …]
 */
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { categories } from "../src/data/categories.ts";
import { tools } from "../src/data/tools.ts";

const pagesDir = join(process.cwd(), "src", "pages");
const only = process.argv.slice(2);
const categoryOf = new Map(tools.map((tool) => [tool.slug, tool.category]));

const grouped = new Map(categories.map((category) => [category.slug, []]));
const pending = [];

for (const file of readdirSync(pagesDir)) {
  if (!file.endsWith(".astro")) continue;
  const src = readFileSync(join(pagesDir, file), "utf8");
  const match = src.match(/<ToolLayout[\s\S]*?\n>/);
  if (!match) continue;
  const slug = match[0].match(/slug="([^"]+)"/)?.[1];
  if (!slug) continue;
  if (only.length > 0 && !only.includes(slug)) continue;
  pending.push({ slug, props: match[0] });
}

for (const entry of pending) {
  const category = categoryOf.get(entry.slug) ?? "uncategorised";
  if (!grouped.has(category)) grouped.set(category, []);
  grouped.get(category).push(entry);
}

const lines = [];
for (const [category, entries] of grouped) {
  if (entries.length === 0) continue;
  lines.push(`\n${"=".repeat(70)}\n## ${category} (${entries.length})\n${"=".repeat(70)}`);
  for (const entry of entries) {
    lines.push(`\n--- ${entry.slug} ---`);
    lines.push(entry.props);
  }
}

const out = join(process.cwd(), "scripts", "tool-copy-dump.txt");
writeFileSync(out, lines.join("\n"), "utf8");
console.log(`Wrote ${out} (${lines.length} lines, ${pending.length} tools)`);
