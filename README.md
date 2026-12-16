# Chronova

**Time, made simple.** A premium, minimal Time & Date Toolkit built with Astro, Tailwind CSS 4, and TypeScript.

Phase 2 is complete: **15 working time and date tools**, each on its own route with live calculation, validation, empty/error states, copyable results, a tailored FAQ, and related-tool links. Everything runs in the browser — no backend, no database, no accounts.

## Tech Stack

- [Astro](https://astro.build) 6 (static output)
- [Tailwind CSS 4](https://tailwindcss.com) via `@tailwindcss/vite`
- TypeScript (strict) with `astro check`
- [Lucide](https://lucide.dev) icons via `@lucide/astro`
- Inter Variable via `@fontsource-variable/inter`
- `@astrojs/sitemap`
- No client framework, no backend, no database

> `vite` is pinned as a devDependency to `^7.3.8` so that `@tailwindcss/vite` resolves the same Vite major as Astro 6.

## Commands

| Command            | Action                                                            |
| ------------------ | ----------------------------------------------------------------- |
| `npm install`      | Install dependencies                                              |
| `npm run dev`      | Start the dev server at `localhost:4321`                          |
| `npm run build`    | Build the production site to `./dist/`                            |
| `npm run preview`  | Preview the production build locally                              |
| `npm run check`    | Run `astro check` (TypeScript + Astro diagnostics)                |
| `npm test`         | Run the calculation unit checks (`node scripts/verify-calc.ts`)   |

`npm test` exercises the shared date/time math directly — leap years, month-end clamping, ISO weeks, age (including 29 February births), business days, DST offsets, and wall-time resolution for valid, skipped, and repeated local times.

## Configuration

Site metadata lives in `src/data/site.ts`. The canonical origin is configured in `astro.config.mjs` and defaults to the placeholder `https://chronova.example.com`. Set the `SITE_URL` environment variable once the production domain is finalised:

```bash
SITE_URL=https://your-domain.com npm run build
```

Canonical URLs, Open Graph URLs, `robots.txt`, and the sitemap all derive from this value.

## Tools

| Group                    | Tool                      | Route                        | What it does                                                                                                                                    |
| ------------------------ | ------------------------- | ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| World Time               | World Clock               | `/world-clock/`              | Live clocks for up to 12 cities in IANA timezones, 12/24-hour toggle, day/night labels; your list is saved in `localStorage`.                    |
| World Time               | Timezone Converter        | `/timezone-converter/`       | Converts a wall-clock time between any two IANA timezones; reports both occurrences of a repeated local time and explains times skipped by DST.  |
| World Time               | Time Difference Calculator| `/time-difference/`          | Offset difference between two zones on a chosen date, with sample local times for a fixed UTC reference instant.                                 |
| World Time               | Meeting Planner           | `/meeting-planner/`          | 24-hour grid for up to 6 participants and a date; highlights hours inside everyone's working window and falls back to the closest overlaps.      |
| Date Calculators         | Days Between Dates        | `/days-between-dates/`       | Days, weeks, and calendar span between two dates, with an option to include the end date.                                                       |
| Date Calculators         | Age Calculator            | `/age-calculator/`           | Exact age in years, months, and days at any reference date, plus total months, weeks, days, weekday born, and the next five birthdays.         |
| Date Calculators         | Date Calculator           | `/date-calculator/`          | Adds or subtracts years, months, weeks, and days from a date, applied years → months → days with month-end clamping.                             |
| Date Calculators         | Business Days Calculator  | `/business-days-calculator/` | Counts working days between two dates, optionally including the start date, excluding weekends, and honouring a user-supplied holiday list.      |
| Date Calculators         | Leap Year Calculator      | `/leap-year/`                | Gregorian leap-year check for years 1–9999 with a step-by-step explanation, days in the year/February, and nearby leap years.                     |
| Timers & Clocks          | Stopwatch                 | `/stopwatch/`                | Timestamp-based stopwatch with pause/resume, laps (lap and total times), and reset.                                                              |
| Timers & Clocks          | Timer                     | `/timer/`                    | Countdown timer in hours/minutes/seconds with presets, pause/resume/reset, a progress bar, and a sound + on-screen alert when time is up.        |
| Timers & Clocks          | Countdown Timer           | `/countdown/`                | Live days/hours/minutes/seconds countdown to any local date and time, with optional event name and a finished state.                            |
| Calendar & Date Utilities| Monthly Calendar          | `/monthly-calendar/`         | Keyboard-friendly Monday-first month view for years 1–9999 with ISO week numbers, today highlight, and a selected-date details panel.            |
| Calendar & Date Utilities| Week Number Calculator    | `/week-number/`              | ISO 8601 week number and week-year for any date, Monday–Sunday range, day of the year, and weeks in the ISO year.                               |
| Timestamp Tools          | Unix Timestamp Converter  | `/unix-timestamp-converter/` | Converts Unix timestamps (seconds or milliseconds, auto-detected or chosen) to UTC/ISO/local dates, and dates in any IANA timezone back to epoch.|

## Accuracy Notes

- **Timezones are real IANA zones.** Offsets come from the browser's `Intl.DateTimeFormat` timezone database for the specific instant or date in question — never from fixed hard-coded offsets. Labels such as `UTC+05:30` are derived from the zone's actual offset at that moment.
- **DST gaps and overlaps are handled explicitly.**
  - A local time that does not exist because clocks spring forward produces a clear error explaining the skipped hour, with the offsets before and after the jump.
  - A local time that occurs twice because clocks fall back is never silently resolved: the converter shows both candidate results (with their offsets and UTC instants), and single-instant tools (Countdown, Unix converter) target the first occurrence and say so in a note.
- **Calendar arithmetic is timezone-free.** Date calculators operate on civil dates via UTC-based date math, so results never shift because of the browser's local timezone or DST. Month arithmetic clamps to the last valid day (31 Jan + 1 month → 28/29 Feb).
- **Leap years follow the proleptic Gregorian rule** (divisible by 4; century years only when divisible by 400) for years 1–9999.
- **ISO weeks follow ISO 8601** (weeks run Monday–Sunday; week 1 contains the year's first Thursday; week-year is derived from the week's Thursday).
- **Timers use timestamps, not tick counts.** Timer, Stopwatch, and Countdown compute elapsed/remaining time from `performance.now()` / `Date.now()` targets, so throttled intervals in background tabs cannot cause drift. Timer and Stopwatch re-sync from the timestamp on `visibilitychange`.
- **Unix timestamps** treat `100,000,000,000` (absolute) as the boundary for auto-detection: larger values are read as milliseconds, smaller as seconds. Negative values are supported for pre-1970 dates.

## Project Structure

```text
scripts/
  verify-calc.ts          Calculation checks for shared date/time/math libraries
src/
  components/
    Header.astro          Site header: nav, search toggle, mobile menu
    Footer.astro          Footer: brand, link columns, legal
    SearchBar.astro       Client-side tool search with keyboard navigation
    ToolCard.astro        Reusable tool card
    CategoryCard.astro    Reusable category card
    SectionHeading.astro  Section title / eyebrow / action link
    LocalClock.astro      Live local time widget (browser timezone)
    Breadcrumbs.astro     Accessible breadcrumb trail
    ToolLayout.astro      Shared tool page shell: breadcrumbs, header, How to use, FAQ,
                          related tools, JSON-LD (WebApplication, FAQPage, BreadcrumbList)
    CopyButton.astro      Accessible copy-to-clipboard button
    ZoneSelect.astro      IANA timezone picker (popular cities + all zones)
  data/
    site.ts               Brand, nav, footer data
    categories.ts         7 tool categories
    tools.ts              15 tools: slug, name, summary, route, category, icon, keywords
  layouts/
    BaseLayout.astro      HTML shell, SEO meta, Open Graph, JSON-LD
  lib/
    icons.ts              Icon-name → Lucide component map
    date-math.ts          Civil-date arithmetic, parsing/formatting, ISO weeks, age,
                          business days, leap years
    timezone.ts           Zoned parts, offsets, wall-time resolution, conversion, formatting
    cities.ts             Curated city list with IANA zones and labels
    tool-ui.ts            DOM helpers, validation, duration formatting, copy handling
  pages/
    index.astro           Homepage
    tools/index.astro     All tools
    categories/…          Category index and detail pages
    about.astro, privacy.astro, terms.astro, 404.astro
    robots.txt.ts
    <tool>.astro          One top-level page per tool (15 files)
  styles/
    global.css            Tailwind 4 theme tokens + component primitives
```

## Design System

Tokens are defined in `src/styles/global.css` using Tailwind 4's `@theme`:

- **Colours:** `canvas`, `surface`, `surface-subtle`, `surface-hover`, `ink`, `ink-secondary`, `ink-muted`, `line`, `line-strong`, `accent`, `accent-strong`, `accent-soft`, `accent-line`
- **Typography:** Inter Variable (`font-sans`), tight tracking for headings, `tabular-nums` for clock digits and results
- **Radii:** `rounded-card` (14px), `rounded-control` (10px)
- **Shadows:** `shadow-soft`, `shadow-lifted`
- **Base primitives:** `.btn-primary`, `.btn-secondary`, `.btn-ghost`, `.btn-accent`, `.input`, `.card`, `.card-interactive`, `.eyebrow`, `.kbd`, `.prose-doc`, `.container-page`, `.container-narrow`
- **Tool primitives:** `.panel`, `.field-label`, `.field-hint`, `.field-error`, `.result-box`, `.result-label`, `.result-stat`, `.segmented`, `.badge`, `.badge-accent`

Every tool page shares the same structure through `ToolLayout.astro`: breadcrumbs, an icon + category label, one `<h1>`, a short intro, the interactive panel, a "How to use" list, an FAQ, and three related-tool cards filled from the tool registry.

## Routes

| Route                        | Description                                              |
| ---------------------------- | -------------------------------------------------------- |
| `/`                          | Homepage                                                 |
| `/tools/`                    | All 15 tools with search and category filtering          |
| `/<tool>/`                   | Each of the 15 tools (see table above)                   |
| `/categories/`               | All 7 categories                                         |
| `/categories/<category>/`    | Category detail with its tools or an empty state         |
| `/about/`                    | About Chronova                                           |
| `/privacy/`                  | Privacy policy                                           |
| `/terms/`                    | Terms of use                                             |
| `/404`                       | Not found page                                           |
| `/robots.txt`                | Generated from the configured site origin                |
| `/sitemap-index.xml`         | Sitemap covering all tool, category, and static routes   |

## Known Limitations

- **No external time source.** Clocks and "today" depend on the device clock and the browser's bundled timezone data; historical pre-1970 offsets depend on the browser's ICU build.
- **Business days:** weekends are fixed as Saturday/Sunday (can be turned off to count every day), holidays must be supplied by you as `YYYY-MM-DD` values, and ranges over roughly a million days are rejected to keep results exact and the page responsive.
- **Meeting Planner:** uses a one-hour grid in the first participant's timezone, supports up to 6 participants, and assumes the same working-hour window for everyone; slots where a participant's local time is skipped or repeated by DST are labelled accordingly.
- **World Clock:** limited to 12 cities; saved zones/formats live only in this browser's `localStorage`.
- **Timer:** the alarm uses the Web Audio API, so it depends on the device volume and browser autoplay rules (the visual/announced "Time's up" state always fires). While entirely hidden for a long time, the browser may delay the tick that plays the sound, but the remaining time and completion state are always computed from the target timestamp. Maximum duration is 99:59:59.
- **Countdown:** not persisted across reloads; target times are interpreted in the browser's local timezone (shown on the page). A repeated local time targets the first occurrence, with a visible note.
- **Unix Timestamp Converter:** supported range is years 1–9999 (the native `Date` range). Auto-detect is a digit-count heuristic that is reliable for contemporary timestamps; choose the unit explicitly for unusual magnitudes.
- **Native date/time inputs:** validation relies on the browser's `input type="date"` / `input type="time"` controls; unsupported or incomplete values simply keep the empty state, while out-of-range or missing values are reported by the calculators.
- **Copy buttons:** use the Clipboard API with a legacy `execCommand("copy")` fallback, so copying depends on browser permissions/context.

## Adding or Changing a Tool

1. Tools are registered in `src/data/tools.ts` (slug, name, summary, route, category, icon, keywords). The search index, category pages, homepage counts, and related-tool cards read from this file.
2. Each tool is a top-level page `src/pages/<slug>.astro` that wraps its UI in `ToolLayout` with unique `seoTitle`, `seoDescription`, intro, how-to steps, FAQs, and related slugs.
3. Put reusable math in `src/lib/` (`date-math.ts`, `timezone.ts`) and add matching checks to `scripts/verify-calc.ts`. Keep logic separate from DOM code; tool page scripts handle UI state and call the shared helpers.
