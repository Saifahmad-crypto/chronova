import type { Locale } from "./config";
import type { Category } from "@/data/categories";
import type { Guide } from "@/data/guides";

/**
 * Localized *body* content (Phase 2). Every field is optional: tools and
 * pages fall back to their English source per field, so translation can
 * happen incrementally without ever showing a blank page.
 */
export type Faq = { question: string; answer: string };

export type ToolContent = {
  seoTitle?: string;
  seoDescription?: string;
  intro?: string;
  howTo?: string[];
  faqs?: Faq[];
};

export type CategoryContent = {
  name: string;
  shortName: string;
  description: string;
  example: string;
};

export type GuideSectionContent = { heading: string; paragraphs: string[]; bullets?: string[] };

export type GuideContent = {
  title?: string;
  description?: string;
  readingTime?: string;
  updated?: string;
  intro?: string;
  sections?: GuideSectionContent[];
  takeaways?: string[];
};

type Bundle<T> = { default: Record<string, T> };

// Each locale contributes plain record files:
//   ./content/<locale>/tools/<category>.ts   → Record<toolSlug, ToolContent>
//   ./content/<locale>/categories.ts         → Record<categorySlug, CategoryContent>
//   ./content/<locale>/guides.ts             → Record<guideSlug, GuideContent>
const toolBundles = import.meta.glob<Bundle<ToolContent>>("./content/*/tools/*.ts", { eager: true });
const categoryBundles = import.meta.glob<Bundle<CategoryContent>>("./content/*/categories.ts", {
  eager: true,
});
const guideBundles = import.meta.glob<Bundle<GuideContent>>("./content/*/guides.ts", { eager: true });

/** Path looks like "./content/hi/tools/world-time.ts" → "hi". */
const localeOf = (path: string): string => path.split("/")[2] ?? "";

const merge = <T>(bundles: Record<string, Bundle<T>>): Map<string, Record<string, T>> => {
  const merged = new Map<string, Record<string, T>>();
  for (const [path, mod] of Object.entries(bundles)) {
    const locale = localeOf(path);
    if (!locale) continue;
    merged.set(locale, { ...(merged.get(locale) ?? {}), ...mod.default });
  }
  return merged;
};

const toolsByLocale = merge(toolBundles);
const categoriesByLocale = merge(categoryBundles);
const guidesByLocale = merge(guideBundles);

/** Localized body copy for a tool, or undefined when English should be used. */
export function getToolContent(locale: Locale, slug: string): ToolContent | undefined {
  return toolsByLocale.get(locale)?.[slug];
}

/** Localized copy for a category, or undefined when English should be used. */
export function getCategoryContent(locale: Locale, slug: string): CategoryContent | undefined {
  return categoriesByLocale.get(locale)?.[slug];
}

/** English category with any localized fields applied on top. */
export function localizedCategory(locale: Locale, category: Category): Category {
  const overlay = getCategoryContent(locale, category.slug);
  return overlay ? { ...category, ...overlay } : category;
}

/** Localized body copy for a guide, or undefined when English should be used. */
export function getGuideContent(locale: Locale, slug: string): GuideContent | undefined {
  return guidesByLocale.get(locale)?.[slug];
}

/** English guide with any localized fields applied on top (per-field fallback). */
export function localizedGuide(locale: Locale, guide: Guide): Guide {
  const overlay = getGuideContent(locale, guide.slug);
  return overlay ? { ...guide, ...overlay } : guide;
}
