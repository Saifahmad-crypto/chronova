/**
 * Generates locale wrapper pages for the pilot locales (hi, es).
 *
 * Each wrapper simply re-renders the English page under a locale-prefixed
 * route (e.g. /hi/world-clock/), so layout-level i18n (chrome, canonical,
 * hreflang, tool names) picks the locale up from the URL. Run after adding
 * a new tool page:  node scripts/gen-locale-pages.mjs
 */
import { mkdirSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { tools } from "../src/data/tools.ts";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const pagesDir = join(root, "src", "pages");
const locales = ["hi", "es"];

/** Routes to mirror, as page-relative file paths ("" = index page). */
const routes = [
  "", // homepage
  "about",
  "contact",
  "privacy",
  "terms",
  "tools/index",
  "tools/for-freelancers",
  "tools/for-remote-teams",
  "tools/for-students",
  "history",
  "categories/index",
  "guides/index",
  ...tools.map((tool) => tool.slug),
];

let written = 0;
let skipped = 0;

for (const locale of locales) {
  for (const route of routes) {
    const sourceRel = route === "" ? "index.astro" : `${route}.astro`;
    const sourcePath = join(pagesDir, sourceRel);
    if (!existsSync(sourcePath)) {
      console.error(`missing source: ${sourceRel}`);
      continue;
    }
    const targetPath = join(pagesDir, locale, `${route === "" ? "index" : route}.astro`);
    if (existsSync(targetPath)) {
      skipped += 1;
      continue;
    }
    mkdirSync(dirname(targetPath), { recursive: true });
    // Wrapper sits at src/pages/<locale>/<route>.astro; walk up one level per
    // directory in the route plus one for the locale folder itself.
    const depth = route === "" ? 1 : route.split("/").length;
    const up = "../".repeat(depth);
    writeFileSync(targetPath, `---\nimport Page from "${up}${sourceRel}";\n---\n\n<Page />\n`, "utf8");
    written += 1;
  }
}

// Dynamic routes: categories/[slug] and guides/[slug] re-declare getStaticPaths
// (Astro requires it on the page module itself) and forward props to the page.
const dynamicRoutes = [
  {
    kind: "categories",
    importLine: 'import { categories } from "@/data/categories";',
    paths: "categories.map((category) => ({ params: { slug: category.slug }, props: { category } }))",
    props: "category",
  },
  {
    kind: "guides",
    importLine: 'import { guides } from "@/data/guides";',
    paths: "guides.map((guide) => ({ params: { slug: guide.slug }, props: { guide } }))",
    props: "guide",
  },
];

for (const locale of locales) {
  for (const route of dynamicRoutes) {
    const targetPath = join(pagesDir, locale, route.kind, "[slug].astro");
    if (existsSync(targetPath)) {
      skipped += 1;
      continue;
    }
    mkdirSync(dirname(targetPath), { recursive: true });
    writeFileSync(
      targetPath,
      [
        "---",
        `import Page from "../../${route.kind}/[slug].astro";`,
        route.importLine,
        "export function getStaticPaths() {",
        `  return ${route.paths};`,
        "}",
        `const { ${route.props} } = Astro.props;`,
        "---",
        "",
        `<Page ${route.props}={${route.props}} />`,
        "",
      ].join("\n"),
      "utf8",
    );
    written += 1;
  }
}

console.log(`${written} locale wrappers written, ${skipped} already existed.`);
