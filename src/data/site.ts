export const site = {
  name: "Chronova",
  tagline: "Time, made simple.",
  description:
    "Chronova is a clean, fast time and date toolkit — world clocks, date calculators, timers, meeting planners and developer utilities in one place.",
  /** Production origin (override at build time with SITE_URL). */
  url: "https://chronova.tools",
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
  { label: "Contact", href: "/contact" },
];

export const footerColumns: { title: string; links: NavLink[] }[] = [
  {
    title: "Product",
    links: [
      { label: "All tools", href: "/tools" },
      { label: "History & favorites", href: "/history" },
      { label: "Categories", href: "/categories" },
      { label: "Guides", href: "/guides" },
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Popular",
    links: [
      { label: "World clock", href: "/world-clock/" },
      { label: "Timezone converter", href: "/timezone-converter/" },
      { label: "Days between dates", href: "/days-between-dates/" },
      { label: "Unix timestamp", href: "/unix-timestamp-converter/" },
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
