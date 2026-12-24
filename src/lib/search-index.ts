import { tools } from "@/data/tools";
import { categories } from "@/data/categories";
import { guides } from "@/data/guides";
import { localePath, type Locale } from "@/i18n/config";
import { localizedTool } from "@/i18n/tools";
import { localizedCategory, localizedGuide } from "@/i18n/content";
import { t } from "@/i18n/strings";

export type SearchIndexEntry = {
  kind: "tool" | "guide";
  href: string;
  name: string;
  summary: string;
  category: string;
  haystack: string;
  featured: boolean;
};

/** Public URL of the prebuilt search/palette index for a locale. */
export function searchIndexHref(locale: Locale): string {
  return localePath(locale, "/search-index.json");
}

/**
 * Builds one shared index for the command palette, inline search and recent
 * lists. Served as static JSON per locale so pages don't inline a copy.
 */
export function buildSearchIndex(locale: Locale): SearchIndexEntry[] {
  const categoryNames = new Map(
    categories.map((category) => [category.slug, localizedCategory(locale, category).name]),
  );

  return [
    ...tools.map((tool) => {
      const copy = localizedTool(locale, tool.slug);
      const name = copy?.name ?? tool.name;
      const summary = copy?.summary ?? tool.summary;
      return {
        kind: "tool" as const,
        href: localePath(locale, tool.route),
        name,
        summary,
        category: categoryNames.get(tool.category) ?? t(locale, "palette.toolCategory"),
        // Keep the English name/summary in the haystack so cross-language
        // queries still match on locale pages.
        haystack: [name, summary, tool.name, tool.summary, tool.category, ...tool.keywords]
          .join(" ")
          .toLowerCase(),
        featured: Boolean(tool.featured),
      };
    }),
    // Guides are searchable alongside tools; the palette links straight to them.
    ...guides.map((raw) => {
      const guide = localizedGuide(locale, raw);
      return {
        kind: "guide" as const,
        href: localePath(locale, `/guides/${guide.slug}/`),
        name: guide.title,
        summary: guide.description.length > 130 ? `${guide.description.slice(0, 127)}…` : guide.description,
        category: t(locale, "palette.guideCategory"),
        // English title/description stay in the haystack for cross-language matches.
        haystack: [guide.title, guide.description, raw.title, raw.description, "guide how to explained"]
          .join(" ")
          .toLowerCase(),
        featured: false,
      };
    }),
  ];
}
