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
  | "globe-lines"
  | "clock"
  | "calendar-days"
  | "calendar-range"
  | "calendar-plus"
  | "calendar-clock"
  | "calendar-check"
  | "timer"
  | "hourglass"
  | "alarm-clock"
  | "users"
  | "briefcase"
  | "cake"
  | "code"
  | "sparkles";

export const categories: Category[] = [
  {
    slug: "world-time",
    name: "World Time & Timezones",
    shortName: "World Time",
    description:
      "Compare local times across cities and convert between IANA timezones, with daylight saving handled.",
    icon: "globe",
    example: "World clock, timezone converter & time difference",
  },
  {
    slug: "date-calculators",
    name: "Date Calculators",
    shortName: "Date Calculators",
    description:
      "Work out durations, deadlines, ages, and differences between dates — using calendar dates, independent of timezone.",
    icon: "calendar-days",
    example: "Days between dates, age & business days",
  },
  {
    slug: "timers-clocks",
    name: "Timers & Clocks",
    shortName: "Timers & Clocks",
    description:
      "A stopwatch, a countdown timer, and a date countdown — accurate even when the tab is in the background.",
    icon: "timer",
    example: "Stopwatch, timer & event countdown",
  },
  {
    slug: "meeting-scheduling",
    name: "Meeting & Scheduling",
    shortName: "Scheduling",
    description:
      "Overlay working hours across timezones and pick a meeting time that works for everyone.",
    icon: "users",
    example: "Meeting planner & working-hour overlap",
  },
  {
    slug: "calendar-holidays",
    name: "Calendar & Holidays",
    shortName: "Calendar & Holidays",
    description:
      "Browse months, check ISO week numbers, and understand the calendar rules behind every date.",
    icon: "calendar-check",
    example: "Monthly calendar & ISO week numbers",
  },
  {
    slug: "developer-tools",
    name: "Timestamp & Developer Tools",
    shortName: "Developer Tools",
    description:
      "Convert Unix timestamps to ISO dates and back, with explicit timezone handling for date inputs.",
    icon: "code",
    example: "Unix timestamp converter",
  },
  {
    slug: "personal-time",
    name: "Personal Time Utilities",
    shortName: "Personal Time",
    description:
      "Small everyday helpers for routines and planning — sleep cycles, due dates, caffeine, reminders and more.",
    icon: "sparkles",
    example: "Sleep calculator, reminders & caffeine half-life",
  },
];

export const categoryBySlug = new Map(categories.map((category) => [category.slug, category]));

export function getCategory(slug: string): Category | undefined {
  return categoryBySlug.get(slug);
}
