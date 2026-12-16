import type { IconName } from "./categories";

export type Tool = {
  slug: string;
  name: string;
  summary: string;
  /** Category slug from src/data/categories.ts */
  category: string;
  icon: IconName;
  /** Extra keywords used by the site search. */
  keywords: string[];
  featured?: boolean;
};

/**
 * Phase 1 placeholders. Each entry has its own route awaiting a real tool,
 * so navigation never dead-ends. Implement tools in later phases.
 */
export const tools: Tool[] = [
  {
    slug: "world-clock",
    name: "World Clock",
    summary:
      "See the current time in major cities around the world side by side, with clear day and night cues.",
    category: "world-time",
    icon: "globe",
    keywords: ["world time", "cities", "timezone", "clock", "new york", "london", "tokyo"],
    featured: true,
  },
  {
    slug: "date-difference",
    name: "Date Difference Calculator",
    summary:
      "Count the days, weeks, months, and years between two dates — including business days.",
    category: "date-calculators",
    icon: "calendar-days",
    keywords: ["duration", "between dates", "days between", "business days", "deadline"],
    featured: true,
  },
  {
    slug: "countdown-timer",
    name: "Countdown Timer",
    summary:
      "Set a countdown for focus sessions, cooking, launches, or anything with a deadline.",
    category: "timers-clocks",
    icon: "timer",
    keywords: ["timer", "countdown", "focus", "pomodoro", "egg timer"],
    featured: true,
  },
  {
    slug: "age-calculator",
    name: "Age Calculator",
    summary:
      "Find exact age in years, months, days, and hours — plus the next birthday countdown.",
    category: "date-calculators",
    icon: "calendar-check",
    keywords: ["age", "birthday", "years old", "next birthday"],
    featured: true,
  },
  {
    slug: "unix-timestamp",
    name: "Unix Timestamp Converter",
    summary:
      "Convert Unix timestamps to readable dates and back, in seconds or milliseconds.",
    category: "developer-tools",
    icon: "code",
    keywords: ["unix", "epoch", "timestamp", "iso 8601", "developer", "convert"],
    featured: true,
  },
  {
    slug: "meeting-planner",
    name: "Meeting Planner",
    summary:
      "Overlay timezones to find a meeting slot that works across everyone's working hours.",
    category: "meeting-scheduling",
    icon: "users",
    keywords: ["meeting", "schedule", "overlap", "timezones", "team", "availability"],
    featured: true,
  },
];

export function getTool(slug: string): Tool | undefined {
  return tools.find((tool) => tool.slug === slug);
}

export function toolsInCategory(categorySlug: string): Tool[] {
  return tools.filter((tool) => tool.category === categorySlug);
}
