export const site = {
  name: "Chronova",
  tagline: "Time, made simple.",
  description:
    "Chronova is a clean, fast time and date toolkit — world clocks, date calculators, timers, meeting planners and developer utilities in one place.",
  /** Placeholder until the production domain is finalised (override with SITE_URL). */
  url: "https://chronova.example.com",
  locale: "en_US",
  twitterHandle: "",
} as const;

export type NavLink = {
  label: string;
  href: string;
};

export const primaryNav: NavLink[] = [
  { label: "Tools", href: "/tools" },
  { label: "Categories", href: "/categories" },
  { label: "About", href: "/about" },
];

export const footerColumns: { title: string; links: NavLink[] }[] = [
  {
    title: "Product",
    links: [
      { label: "All tools", href: "/tools" },
      { label: "Categories", href: "/categories" },
      { label: "About", href: "/about" },
    ],
  },
  {
    title: "Popular",
    links: [
      { label: "World clock", href: "/tools/world-clock" },
      { label: "Date difference", href: "/tools/date-difference" },
      { label: "Countdown timer", href: "/tools/countdown-timer" },
      { label: "Unix timestamp", href: "/tools/unix-timestamp" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
    ],
  },
];
