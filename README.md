# Chronova

**Time, made simple.** A premium, minimal Time & Date Toolkit built with Astro, Tailwind CSS 4, and TypeScript.

Chronova ships **82 working time and date tools** across 7 categories — each on its own route with live calculation, validation, empty/error states, copyable results, a tailored FAQ, and related-tool links. Everything runs in the browser: no backend, no database, no accounts, no API calls.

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

| Command                 | Action                                                                  |
| ----------------------- | ----------------------------------------------------------------------- |
| `npm install`           | Install dependencies                                                    |
| `npm run dev`           | Start the dev server at `localhost:4321`                                |
| `npm run build`         | Build the production site to `./dist/`                                  |
| `npm run preview`       | Preview the production build locally                                    |
| `npm run check`         | Run `astro check` (TypeScript + Astro diagnostics)                      |
| `npm test`              | Run the calculation and storage unit checks (`node scripts/verify-calc.ts`) |
| `npm run verify:i18n`   | Verify locale parity and localized tool overlays (run after build)      |
| `npm run verify:site`   | Post-build domain, SEO, JSON-LD, sitemap and asset-budget checks        |
| `npm run verify`        | Run check + tests + build + i18n/site verification in one go            |
| `npm run audit:e2e`     | Browser end-to-end audit (needs `npm run preview` running)              |
| `npm run audit:a11y`    | axe-core WCAG 2.1 A/AA sweep (needs `npm run preview` running)          |
| `npx --yes @lhci/cli@0.18.0 autorun` | Lighthouse CI performance, a11y, SEO and resource budgets (needs `npm run preview` running) |

`npm test` exercises the shared date/time math directly — leap years, month-end clamping, ISO weeks, age (including 29 February births), business days, DST offsets, wall-time resolution, calculation history persistence, and URL state serialisation.

## Configuration

Site metadata lives in `src/data/site.ts`. The canonical origin defaults to `https://chronova.tools` in `astro.config.mjs` and can be overridden with `SITE_URL` at build time (see `.env.example`):

```bash
SITE_URL=https://your-domain.com npm run build
```

Canonical URLs, Open Graph URLs, `robots.txt`, and the sitemap all derive from this value. `npm run verify:site` fails if the placeholder domain `chronova.example.com` appears anywhere in `dist/`.

## Deployment

The site is fully static (`dist/`). Security headers (CSP, HSTS, permissions policy) and long-lived immutable caching for `/_astro/*` are provided in `public/_headers` (Netlify/Cloudflare Pages), `vercel.json` (Vercel) and `netlify.toml` (Netlify build settings). Tool pages are embeddable (`?embed=1`), so the CSP allows framing via `frame-ancestors *` and no `X-Frame-Options` header is sent. Set `SITE_URL` in the hosting provider so the canonical origin is correct at build time; `npm run verify:site` checks that canonical, Open Graph and JSON-LD URLs all consistently use it.

### Embedding a tool

Any tool page can be embedded in an iframe by adding `?embed=1`, which hides the site header, footer, mobile bar and command palette. The toolbar's Embed button copies a ready-to-paste iframe snippet:

```html
<iframe src="https://chronova.tools/date-calculator/?embed=1" title="Date Calculator" loading="lazy" style="width:100%;height:640px;border:0;border-radius:12px" allow="clipboard-write"></iframe>
```

## Features

- **82 offline tools** — world clocks, timezones, date calculators, calendars, holidays, timers, timestamps, productivity and personal-time helpers.
- **Pinned tools** — pin up to 12 tools from any tool page; pinned tools appear on the homepage and sync across tabs.
- **Smart persistence** — Timer, Stopwatch, Countdown, Meeting Planner, Pomodoro, Timesheet and Time Card restore state from `localStorage`; Timer keeps up to six custom presets.
- **Local notifications** — optional browser notifications for date reminders, countdown completion and Pomodoro phases, requested only when you click to enable them.
- **Shareable meeting links** — Meeting Planner puts non-default zones, date and hours in the URL with a Copy link button.
- **Command palette** — `Ctrl/⌘ + K` searches tools and runs actions (theme, preferences, copy page link, clear recents, install app); the empty state shows your recent and most-used tools first.
- **Most-used tools** — the homepage tracks local usage stats and surfaces your frequent tools with a one-click reset.
- **Natural-language date phrases** — the Date Calculator understands `in 30 days`, `next Friday`, `2 weeks ago`, `in 3 business days`, `next month` and similar English, romanised Hindi/Devanagari and Spanish phrases.
- **Global history & favorites page** — `/history/` lists every pinned tool and your recent calculations (stored locally), with a one-click Restore deep link (`?restore=…`) that refills the original inputs and a Clear history action.
- **Persona onboarding** — first-time visitors can pick Student, Freelancer, Remote team or Developer; the choice is saved locally and surfaces a personalised "Picked for your workflow" section on the homepage.
- **Embeddable tools** — `?embed=1` strips site chrome for iframe embeds, and each tool toolbar offers a copyable embed snippet.
- **Guided tools with history & shareable state** — a mobile action bar, copy-all/CSV export, calculation history (last 6 snapshots per tool, stored locally), saveable presets for Pomodoro, Shift Planner and Meeting Planner, and opt-in URL sync on six tools so a calculation can be shared as a link.
- **Installable PWA** — service worker with a warmed offline cache (including maskable icons and an offline fallback page), install prompt in preferences, and an update toast with a Reload action.
- **Guides** — twelve plain-English explainers at `/guides/` with a sticky "On this page" scrollspy, covering IST vs UTC, ISO weeks, DST, Unix timestamps, working days, cross-timezone scheduling, 12h/24h time, Pomodoro and more.
- **Hindi & Spanish (i18n)** — site chrome, navigation, search, tool names/summaries, tool body copy (intros, how-to, FAQs, UI labels, errors) and guides are localized in Hindi (`/hi/`) and Spanish (`/es/`) via the header language switcher; every page ships `hreflang` alternates and localized JSON-LD.
- **Themes & accessibility** — light, dark and system modes, accent colours, font size, high-contrast and reduce-motion preferences, keyboard-friendly command palette, skip link, and reduced-motion-aware transitions.

## Tools by category

| Category | Count | Includes |
| --- | --- | --- |
| World Time | 10 | World Clock, Timezone Converter, Time Difference, Meeting Planner, UTC Converter, Sunrise & Sunset |
| Date Calculators | 16 | Days Between Dates, Age Calculator, Date Calculator, Business Days, Payment Due Date, Random Date, Recurring Date |
| Calendar & Holidays | 8 | Monthly/Yearly Calendar, Week Number, Holiday finders, Indian festivals |
| Timers & Clocks | 5 | Pomodoro Timer, Timer, Stopwatch, Countdown, Interval Timer |
| Developer Tools | 8 | Unix Timestamp Converter, ISO 8601, Cron Expression Explainer, time format |
| Meeting & Scheduling | 10 | Meeting Time Converter, Meeting Cost, Weekly Timesheet, Time Card, Bell Schedule, Decimal Hours |
| Personal Time | 15 | Date Reminder, Sleep Calculator, Pregnancy Due Date, Caffeine Half-Life, Retirement, Daily Planner, Work Hours |

See `src/data/tools.ts` for the full registry.

## Accuracy Notes

- **Timezones are real IANA zones.** Offsets come from the browser's `Intl.DateTimeFormat` timezone database for the specific instant or date in question — never from fixed hard-coded offsets. Labels such as `UTC+05:30` are derived from the zone's actual offset at that moment.
- **DST gaps and overlaps are handled explicitly.**
  - A local time that does not exist because clocks spring forward produces a clear error explaining the skipped hour, with the offsets before and after the jump.
  - A local time that occurs twice because clocks fall back is never silently resolved: the converter shows both candidate results (with their offsets and UTC instants), and single-instant tools (Countdown, Unix converter) target the first occurrence and say so in a note.
- **Calendar arithmetic is timezone-free.** Date calculators operate on civil dates via UTC-based date math, so results never shift because of the browser's local timezone or DST. Month arithmetic clamps to the last valid day (31 Jan + 1 month → 28/29 Feb).
- **Leap years follow the proleptic Gregorian rule** (divisible by 4; century years only when divisible by 400) for years 1–9999.
- **ISO weeks follow ISO 8601** (weeks run Monday–Sunday; week 1 contains the year's first Thursday; week-year is derived from the week's Thursday).
- **Timers use timestamps, not tick counts.** Timer, Stopwatch, Countdown and Pomodoro compute elapsed/remaining time from `performance.now()` / `Date.now()` targets, so throttled intervals in background tabs cannot cause drift.
- **Unix timestamps** treat `100,000,000,000` (absolute) as the boundary for auto-detection: larger values are read as milliseconds, smaller as seconds. Negative values are supported for pre-1970 dates.
- **Health and personal estimates** (sleep, pregnancy, caffeine) are general planning guides, not medical advice.

## Project Structure

```text
.github/workflows/ci.yml  CI: check, build, tests, i18n/site verification, e2e + a11y audits, Lighthouse CI
lighthouserc.cjs          Lighthouse CI assertions and resource budgets
scripts/
  verify-calc.ts          Calculation, history and URL-state checks
  verify-i18n.mjs         Locale parity + per-tool UI overlay checks
  verify-site.mjs         Placeholder domain, SEO, JSON-LD, sitemap and budget gates
  e2e-audit.mjs           Browser interaction smoke suite
  a11y-audit.mjs          axe-core accessibility sweep across built routes
  gen-og.ts               Regenerates per-tool Open Graph images (headless Chrome)
  gen-locale-pages.mjs    Generates locale route wrappers for tool pages
  scan-ui-english.mjs     Scans localized pages for untranslated UI text
templates/
  og.html                 OG image template used by gen-og.ts
src/
  components/
    Header.astro          Site header: nav, theme, preferences, mobile menu
    Footer.astro          Footer: brand, link columns, legal
    SearchBar.astro       Client-side tool search
    CommandPalette.astro  Tool search + actions (Ctrl/⌘ + K)
    ToolCard.astro        Reusable tool card
    CategoryCard.astro    Reusable category card
    SectionHeading.astro  Section title / eyebrow / action link
    LocalClock.astro      Live local time widget (browser timezone)
    Breadcrumbs.astro     Accessible breadcrumb trail
    ToolLayout.astro      Shared tool shell: breadcrumbs, header, pin button,
                          How to use, FAQ, related tools, JSON-LD
    CopyButton.astro      Accessible copy-to-clipboard button
    ZoneSelect.astro      IANA timezone picker (popular cities + all zones)
  data/
    site.ts               Brand, nav, footer data
    categories.ts         7 tool categories
    tools.ts              82 tools: slug, name, summary, route, category, icon, keywords
    guides.ts             Guide articles content
  i18n/
    config.ts             Locales (en/hi/es), localePath/stripLocale helpers
    strings.ts            Shared UI strings per locale + t() interpolation
    tools.ts              Localized tool names/summaries overlay
  layouts/
    BaseLayout.astro      HTML shell, SEO meta, PWA + service worker wiring
  lib/
    icons.ts              Icon-name → Lucide component map
    date-math.ts          Civil-date arithmetic, parsing/formatting, ISO weeks, age,
                          business days, leap years
    timezone.ts           Zoned parts, offsets, wall-time resolution, conversion, formatting
    cities.ts             Curated city list with IANA zones and labels
    tool-ui.ts            DOM helpers, notifications, toasts, copy handling, alarm
    prefs.ts              Theme/preferences and tool-state persistence helpers
    favorites.ts          Pinned tools storage and events
    history.ts            Local-only per-tool calculation history
    nl-date.ts            Natural-language date phrase parser (EN/HI/ES)
    url-state.ts          Opt-in form state <-> URL query synchronisation
    tools-filter.ts       /tools/ search, category filter, sort and compare logic
    export.ts             Copy-all / CSV export helpers
    tool-ui.ts            Unified toolbar, DOM helpers, notifications, toasts, copy handling
  pages/
    index.astro           Homepage with recent, pinned, persona picks + today widgets
    history.astro         Global favorites and calculation history page
    tools/index.astro     All tools with filter/sort/search
    guides/               Guides index and article pages
    categories/           Category index and detail pages
    about.astro, privacy.astro, terms.astro, 404.astro
    <tool>.astro          One top-level page per tool
  styles/
    global.css            Tailwind 4 theme tokens + component primitives
public/
  icon1.png               Site logo
  sw.js                   Service worker (warm offline cache, update flow)
```

## Design System

Tokens are defined in `src/styles/global.css` using Tailwind 4's `@theme`:

- **Colours:** `canvas`, `surface`, `surface-subtle`, `surface-hover`, `ink`, `ink-secondary`, `ink-muted`, `line`, `line-strong`, `accent`, `accent-strong`, `accent-soft`, `accent-line`
- **Typography:** Inter Variable (`font-sans`), tight tracking for headings, `tabular-nums` for clock digits and results
- **Radii:** `rounded-card` (14px), `rounded-control` (10px)
- **Shadows:** `shadow-soft`, `shadow-lifted`
- **Base primitives:** `.btn-primary`, `.btn-secondary`, `.btn-ghost`, `.btn-accent`, `.input`, `.card`, `.card-interactive`, `.eyebrow`, `.kbd`, `.prose-doc`, `.container-page`, `.container-narrow`
- **Tool primitives:** `.panel`, `.field-label`, `.field-hint`, `.field-error`, `.result-box`, `.result-label`, `.result-stat`, `.segmented`, `.badge`, `.badge-accent`
- **Motion:** subtle 150–350ms transitions using `cubic-bezier(0.22, 1, 0.36, 1)`, respecting `prefers-reduced-motion`.

Every tool page shares the same structure through `ToolLayout.astro`: breadcrumbs, an icon + category label, one `<h1>`, a short intro, the interactive panel, a "How to use" list, an FAQ, and three related-tool cards filled from the tool registry.

## Routes

| Route                        | Description                                              |
| ---------------------------- | -------------------------------------------------------- |
| `/`                          | Homepage                                                 |
| `/tools/`                    | All tools with search, category filter and sorting       |
| `/<tool>/`                   | Each tool page                                           |
| `/guides/`                   | Guides index                                             |
| `/guides/<slug>/`            | Guide articles                                           |
| `/categories/`               | All 7 categories                                         |
| `/categories/<category>/`    | Category detail with its tools                           |
| `/about/`                    | About Chronova                                           |
| `/privacy/`                  | Privacy policy                                           |
| `/terms/`                    | Terms of use                                             |
| `/404`                       | Not found page                                           |
| `/robots.txt`                | Generated from the configured site origin                |
| `/sitemap-index.xml`         | Sitemap covering tool, guide, category and static routes |

## Local data & privacy

Nothing you type is sent anywhere. The only storage used is `localStorage` for preferences (theme, recent tools, pinned tools, search history), calculation history (`chronova-calc-history`), opt-in tool state/presets, plus a service-worker cache for offline use. Keys include `chronova.timer.state`, `chronova.stopwatch.state`, `chronova.countdown.state`, `chronova.timer.presets`, `chronova.meeting-planner.state`, `chronova.pomodoro.state`, `chronova.timesheet.state`, `chronova.timecard.state`, `chronova-favorite-tools`, `chronova-persona` and `chronova-reminders-notified`.

## Known Limitations

- **No external time source.** Clocks and "today" depend on the device clock and the browser's bundled timezone data; historical pre-1970 offsets depend on the browser's ICU build.
- **Business days:** weekends are fixed as Saturday/Sunday (can be turned off to count every day), holidays must be supplied by you as `YYYY-MM-DD` values.
- **Meeting Planner:** uses a one-hour grid in the first participant's timezone, supports up to 6 participants, and assumes the same working-hour window for everyone; slots where a participant's local time is skipped or repeated by DST are labelled accordingly.
- **World Clock:** limited to 12 cities; saved zones/formats live only in this browser's `localStorage`.
- **Notifications:** require browser permission and a secure context; they are requested only when you click the enable button. Background tabs may delay alarm sounds, but countdown state is always computed from target timestamps.
- **Cron Expression Explainer:** supports standard 5-field Unix cron (no seconds field or `@daily`-style nicknames); next runs are previewed in the browser's local timezone.
- **Health and personal estimates:** sleep, pregnancy and caffeine tools are general planning guides, not medical advice.
- **Native date/time inputs:** validation relies on the browser's `input type="date"` / `input type="time"` controls; unsupported or incomplete values keep the empty state.
- **Copy buttons:** use the Clipboard API with a legacy `execCommand("copy")` fallback, so copying depends on browser permissions/context.

## Adding or Changing a Tool

1. Tools are registered in `src/data/tools.ts` (slug, name, summary, route, category, icon, keywords). The search index, category pages, homepage counts, sitemap and related-tool cards read from this file.
2. Each tool is a top-level page `src/pages/<slug>.astro` that wraps its UI in `ToolLayout` with unique `seoTitle`, `seoDescription`, intro, how-to steps, FAQs, and related slugs.
3. Put reusable math in `src/lib/` (`date-math.ts`, `timezone.ts`) and add matching checks to `scripts/verify-calc.ts`. Keep logic separate from DOM code; tool page scripts handle UI state and call the shared helpers.
4. Once a route goes live, add it to a warm-cache list in `public/sw.js` and bump the cache name when cached assets change.
5. Run `node scripts/gen-og.ts` to generate the tool's Open Graph image; `ToolLayout` picks up `/og/tools/<slug>.png` automatically when the file exists.
6. Add Hindi/Spanish pages via `node scripts/gen-locale-pages.mjs`, add tool name/summary overlays in `src/i18n/tools.ts` and body/UI overlays in `src/i18n/content/<locale>/tools/`, then run `npm run build && npm run verify:i18n`.
