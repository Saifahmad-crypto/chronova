export type Category = {
  slug: string;
  name: string;
  shortName: string;
  description: string;
  icon: IconName;
  /** A short, human-friendly example of what lives here. */
  example: string;
};

export type IconName =
  | "globe"
  | "calendar-days"
  | "timer"
  | "users"
  | "calendar-check"
  | "code"
  | "sparkles";

export const categories: Category[] = [
  {
    slug: "world-time",
    name: "World Time & Timezones",
    shortName: "World Time",
    description:
      "Compare local times across cities and convert between timezones without the mental math.",
    icon: "globe",
    example: "City clocks & timezone converters",
  },
  {
    slug: "date-calculators",
    name: "Date Calculators",
    shortName: "Date Calculators",
    description:
      "Work out durations, deadlines, and differences between any two dates in seconds.",
    icon: "calendar-days",
    example: "Date difference & age calculators",
  },
  {
    slug: "timers-clocks",
    name: "Timers & Clocks",
    shortName: "Timers & Clocks",
    description:
      "Focused countdowns, stopwatches, and interval timers that stay out of your way.",
    icon: "timer",
    example: "Countdown timers & stopwatches",
  },
  {
    slug: "meeting-scheduling",
    name: "Meeting & Scheduling",
    shortName: "Scheduling",
    description:
      "Find the overlap between calendars and pick meeting times that work for everyone.",
    icon: "users",
    example: "Meeting planners & time overlap",
  },
  {
    slug: "calendar-holidays",
    name: "Calendar & Holidays",
    shortName: "Calendar & Holidays",
    description:
      "Browse calendars, week numbers, and public holidays for countries around the world.",
    icon: "calendar-check",
    example: "Holiday calendars & week numbers",
  },
  {
    slug: "developer-tools",
    name: "Timestamp & Developer Tools",
    shortName: "Developer Tools",
    description:
      "Convert Unix timestamps, format ISO dates, and handle time in code with confidence.",
    icon: "code",
    example: "Unix timestamps & ISO 8601",
  },
  {
    slug: "personal-time",
    name: "Personal Time Utilities",
    shortName: "Personal Time",
    description:
      "Small everyday helpers — sleep, routines, and time-of-day planning made simple.",
    icon: "sparkles",
    example: "Sleep & routine planners",
  },
];

export const categoryBySlug = new Map(categories.map((category) => [category.slug, category]));

export function getCategory(slug: string): Category | undefined {
  return categoryBySlug.get(slug);
}
