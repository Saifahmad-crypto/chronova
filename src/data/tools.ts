import type { IconName } from "./categories";

export type Tool = {
  slug: string;
  name: string;
  summary: string;
  /** Canonical route for the tool page. */
  route: string;
  /** Category slug from src/data/categories.ts */
  category: string;
  icon: IconName;
  /** Extra keywords used by the site search. */
  keywords: string[];
  featured?: boolean;
};

export const tools: Tool[] = [
  {
    slug: "world-clock",
    name: "World Clock",
    summary: "See the current local time in cities around the world, side by side and updating live.",
    route: "/world-clock/",
    category: "world-time",
    icon: "globe",
    keywords: ["world time", "cities", "timezone", "clock", "new york", "london", "tokyo"],
    featured: true,
  },
  {
    slug: "timezone-converter",
    name: "Timezone Converter",
    summary: "Convert a date and time from one IANA timezone to another, with daylight saving handled.",
    route: "/timezone-converter/",
    category: "world-time",
    icon: "globe-lines",
    keywords: ["convert time", "timezone converter", "utc", "ist", "est", "pst", "meeting time"],
    featured: true,
  },
  {
    slug: "time-difference",
    name: "Time Difference Calculator",
    summary: "Find how many hours and minutes separate two cities or timezones on any date.",
    route: "/time-difference/",
    category: "world-time",
    icon: "clock",
    keywords: ["time difference", "offset", "hours ahead", "behind", "utc offset"],
  },
  {
    slug: "meeting-planner",
    name: "Meeting Planner",
    summary: "Compare working hours across several cities and spot the times that suit everyone.",
    route: "/meeting-planner/",
    category: "meeting-scheduling",
    icon: "users",
    keywords: ["meeting", "schedule", "overlap", "timezones", "team", "availability"],
  },
  {
    slug: "days-between-dates",
    name: "Days Between Dates",
    summary: "Count the exact number of days, weeks, and calendar months between two dates.",
    route: "/days-between-dates/",
    category: "date-calculators",
    icon: "calendar-range",
    keywords: ["days between", "date difference", "duration", "how many days", "deadline"],
    featured: true,
  },
  {
    slug: "age-calculator",
    name: "Age Calculator",
    summary: "Work out exact age in years, months, and days — plus a countdown to the next birthday.",
    route: "/age-calculator/",
    category: "date-calculators",
    icon: "cake",
    keywords: ["age", "birthday", "years old", "date of birth", "next birthday"],
    featured: true,
  },
  {
    slug: "date-calculator",
    name: "Date Calculator",
    summary: "Add or subtract days, weeks, months, and years from any date with month-end handling.",
    route: "/date-calculator/",
    category: "date-calculators",
    icon: "calendar-plus",
    keywords: ["add days", "subtract days", "date math", "future date", "past date", "months"],
  },
  {
    slug: "business-days-calculator",
    name: "Business Days Calculator",
    summary: "Count working days between two dates, excluding weekends and optional holidays.",
    route: "/business-days-calculator/",
    category: "date-calculators",
    icon: "briefcase",
    keywords: ["working days", "business days", "weekdays", "holidays", "work deadline"],
  },
  {
    slug: "stopwatch",
    name: "Online Stopwatch",
    summary: "A precise browser stopwatch with start, pause, reset, and recorded laps.",
    route: "/stopwatch/",
    category: "timers-clocks",
    icon: "timer",
    keywords: ["stopwatch", "laps", "split", "timer", "elapsed"],
  },
  {
    slug: "timer",
    name: "Online Timer",
    summary: "Set a countdown duration, then start, pause, resume, and reset it with an alert when time is up.",
    route: "/timer/",
    category: "timers-clocks",
    icon: "hourglass",
    keywords: ["timer", "countdown", "pomodoro", "focus", "egg timer", "minutes"],
    featured: true,
  },
  {
    slug: "countdown",
    name: "Countdown Timer",
    summary: "Count down days, hours, minutes, and seconds to any future date and time.",
    route: "/countdown/",
    category: "timers-clocks",
    icon: "alarm-clock",
    keywords: ["countdown", "days until", "event countdown", "date countdown", "deadline"],
  },
  {
    slug: "monthly-calendar",
    name: "Monthly Calendar",
    summary: "An interactive month calendar with week navigation, today highlighting, and date details.",
    route: "/monthly-calendar/",
    category: "calendar-holidays",
    icon: "calendar-days",
    keywords: ["calendar", "month view", "today", "days", "week"],
  },
  {
    slug: "week-number",
    name: "Week Number Calculator",
    summary: "Find the ISO-8601 week number and week year for any date, with its Monday–Sunday range.",
    route: "/week-number/",
    category: "calendar-holidays",
    icon: "calendar-clock",
    keywords: ["week number", "iso week", "week of year", "cw", "calendar week"],
  },
  {
    slug: "leap-year",
    name: "Leap Year Calculator",
    summary: "Check whether any year is a leap year and see the Gregorian rule explained step by step.",
    route: "/leap-year/",
    category: "date-calculators",
    icon: "calendar-check",
    keywords: ["leap year", "29 february", "february 29", "366 days", "gregorian calendar"],
  },
  {
    slug: "unix-timestamp-converter",
    name: "Unix Timestamp Converter",
    summary: "Convert Unix timestamps to readable dates and dates back to epoch seconds or milliseconds.",
    route: "/unix-timestamp-converter/",
    category: "developer-tools",
    icon: "code",
    keywords: ["unix", "epoch", "timestamp", "iso 8601", "developer", "convert", "posix"],
    featured: true,
  },
];

export function getTool(slug: string): Tool | undefined {
  return tools.find((tool) => tool.slug === slug);
}

export function toolsInCategory(categorySlug: string): Tool[] {
  return tools.filter((tool) => tool.category === categorySlug);
}
