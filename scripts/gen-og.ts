/**
 * Generates Open Graph images for every tool, guide and category that
 * doesn't have one yet, plus the homepage card. Renders the shared template
 * with the icon/title/summary and takes a headless Chrome screenshot
 * (1200×630).
 *
 * Usage:  node scripts/gen-og.ts          (only missing images)
 *         node scripts/gen-og.ts --all    (regenerate everything)
 *
 * Chrome location can be overridden with the CHROME_PATH env variable.
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, unlinkSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { tools } from "../src/data/tools.ts";
import { guides } from "../src/data/guides.ts";
import { categories } from "../src/data/categories.ts";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const templatePath = join(root, "templates", "og.html");
const outDir = join(root, "public", "og", "tools");
const chromePath =
  process.env.CHROME_PATH ?? "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const regenerateAll = process.argv.includes("--all");

/** Minimal Lucide-style icon markup per IconName (24×24, stroke based). */
const ICONS: Record<string, string> = {
  globe:
    '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
  "globe-lines":
    '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/><path d="M2 7a20 20 0 0 1 20 0"/><path d="M2 17a20 20 0 0 0 20 0"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6h4"/>',
  "calendar-days":
    '<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/><path d="M8 14h.01"/><path d="M12 14h.01"/><path d="M16 14h.01"/><path d="M8 18h.01"/><path d="M12 18h.01"/><path d="M16 18h.01"/>',
  "calendar-range":
    '<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/><path d="M17 14h-6"/><path d="M13 18H7"/><path d="M7 14h.01"/><path d="M17 18h.01"/>',
  "calendar-plus":
    '<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/><path d="M12 14v4"/><path d="M10 16h4"/>',
  "calendar-clock":
    '<path d="M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h5"/><path d="M17.5 17.5 16 16.3V14"/><circle cx="16" cy="16" r="6"/>',
  "calendar-check":
    '<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/><path d="m9 16 2 2 4-4"/>',
  timer: '<path d="M10 2h4"/><path d="M12 14v-4"/><circle cx="12" cy="14" r="8"/>',
  hourglass:
    '<path d="M5 22h14"/><path d="M5 2h14"/><path d="M17 22v-4.17a2 2 0 0 0-.59-1.42L12 12l-4.41 4.41A2 2 0 0 0 7 17.83V22"/><path d="M7 2v4.17a2 2 0 0 0 .59 1.42L12 12l4.41-4.41A2 2 0 0 0 17 6.17V2"/>',
  "alarm-clock":
    '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2"/><path d="M5 3 2 6"/><path d="M22 6l-3-3"/><path d="m6.38 18.7 4.38-4.38"/><path d="m17.62 18.7-4.38-4.38"/>',
  users:
    '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  briefcase:
    '<rect width="20" height="14" x="2" y="7" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
  cake:
    '<path d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8"/><path d="M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1"/><path d="M2 21h20"/><path d="M7 8v3"/><path d="M12 8v3"/><path d="M17 8v3"/><path d="M7 4h.01"/><path d="M12 4h.01"/><path d="M17 4h.01"/>',
  code: '<path d="m16 18 6-6-6-6"/><path d="m8 6-6 6 6 6"/>',
  sparkles:
    '<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3Z"/><path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/>',
};

/** Shortens a summary so it fits on one or two lines of the template. */
function trimSummary(summary: string, max = 78): string {
  const plain = summary.replace(/\s+/g, " ").trim();
  if (plain.length <= max) return plain;
  const cut = plain.slice(0, max);
  return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
}

/** Long titles get a smaller font so they stay on one line. */
function titleStyle(name: string): string {
  if (name.length > 30) return "font-size: 44px";
  if (name.length > 22) return "font-size: 56px";
  if (name.length > 16) return "font-size: 66px";
  return "";
}

/** Re-encode the screenshot as a palette PNG (roughly 4–5× smaller, visually identical). */
async function optimisePng(path: string): Promise<void> {
  const original = readFileSync(path);
  const optimised = await sharp(original)
    .png({ compressionLevel: 9, palette: true, quality: 90, effort: 10 })
    .toBuffer();
  if (optimised.length < original.length) writeFileSync(path, optimised);
}

async function main() {
  if (!existsSync(templatePath)) {
    console.error(`Template not found: ${templatePath}`);
    process.exit(1);
  }
  if (!existsSync(chromePath)) {
    console.error(`Chrome not found: ${chromePath} (set CHROME_PATH)`);
    process.exit(1);
  }
  const template = readFileSync(templatePath, "utf8");
  const skipExisting = !regenerateAll;
  let generated = 0;
  let skipped = 0;

  type OgItem = { slug: string; name: string; summary: string; icon: string; outPath: string };

  const items: OgItem[] = [
    ...tools.map((tool) => ({
      slug: tool.slug,
      name: tool.name,
      summary: tool.summary,
      icon: ICONS[tool.icon] ?? ICONS.clock,
      outPath: join(outDir, `${tool.slug}.png`),
    })),
    ...guides.map((guide) => ({
      slug: `guide-${guide.slug}`,
      name: guide.title,
      summary: guide.description,
      icon: ICONS.sparkles,
      outPath: join(root, "public", "og", "guides", `${guide.slug}.png`),
    })),
    ...categories.map((category) => ({
      slug: `category-${category.slug}`,
      name: category.name,
      summary: category.description,
      icon: ICONS[category.icon] ?? ICONS.clock,
      outPath: join(root, "public", "og", "categories", `${category.slug}.png`),
    })),
    {
      slug: "home",
      name: "Chronova",
      summary: "72 time and date tools — clocks, timers, date math and planners. All local, private and free.",
      icon: ICONS.clock,
      outPath: join(root, "public", "og", "home.png"),
    },
  ];

  for (const item of items) {
    if (skipExisting && existsSync(item.outPath)) {
      skipped += 1;
      continue;
    }
    mkdirSync(dirname(item.outPath), { recursive: true });

    const html = template
      .replace("{{ICON}}", item.icon)
      .replace("{{TITLE_STYLE}}", titleStyle(item.name))
      .replace("{{TITLE}}", item.name)
      .replace("{{SUB}}", trimSummary(item.summary).replace(/&/g, "&amp;").replace(/</g, "&lt;"));

    const htmlPath = join(dirname(item.outPath), `${item.slug}.html`);
    writeFileSync(htmlPath, html, "utf8");
    try {
      execFileSync(
        chromePath,
        [
          "--headless=new",
          "--disable-gpu",
          "--hide-scrollbars",
          "--force-device-scale-factor=1",
          "--window-size=1200,630",
          `--screenshot=${item.outPath}`,
          `file:///${htmlPath.replace(/\\/g, "/")}`,
        ],
        { stdio: "ignore", timeout: 30_000 },
      );
    } catch (error) {
      console.error(`FAIL ${item.slug}: ${String(error)}`);
      continue;
    } finally {
      // The intermediate HTML isn't needed in the repo output.
      try {
        if (existsSync(htmlPath)) unlinkSync(htmlPath);
      } catch {
        /* ignore */
      }
    }

    if (existsSync(item.outPath)) {
      try {
        await optimisePng(item.outPath);
      } catch (error) {
        console.error(`WARN ${item.slug}: PNG optimisation skipped (${String(error)})`);
      }
      generated += 1;
      console.log(`ok   ${item.slug}.png`);
    } else {
      console.error(`FAIL ${item.slug}.png (no output)`);
    }
  }

  console.log(`\n${generated} generated, ${skipped} already existed.`);
}

main();
