# Changelog

All notable changes to Chronova are documented in this file. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses
[Semantic Versioning](https://semver.org/).

## [Unreleased]

### Added

- **10 new tools** (60 total):
  - Pomodoro Timer — focus/break sprints, cycle tracking, alarm and saved settings.
  - Sleep Calculator — bedtimes for a wake-up time and wake-up times for a bedtime.
  - Weekly Timesheet Calculator — day-by-day hours, unpaid breaks and estimated pay.
  - Time Card Calculator — single-shift hours with overtime rules and estimated pay.
  - Pregnancy Due Date Calculator — estimated due date, gestational age and trimester.
  - Cron Expression Explainer — plain-English 5-field cron descriptions and next runs.
  - Date Duration Calculator — years/months/days plus totals and working days.
  - Meeting Cost Calculator — person-hours, per-minute cost and annualised weekly cost.
  - Caffeine Half-Life Calculator — remaining caffeine, thresholds and a 12-hour outlook.
  - Age Difference Calculator — exact gap between two dates of birth.
- **Guides** section at `/guides/` with eight explainers: IST vs UTC, ISO week
  numbers, daylight saving time, Unix timestamps, working days, cross-timezone
  scheduling, 12-hour vs 24-hour time, and the Pomodoro Technique.
- **Pinned tools / favourites**: pin up to 12 tools from any tool page; pinned tools
  appear on the homepage and sync across tabs.
- **Smart persistence**: Timer, Stopwatch, Countdown, Meeting Planner and the new
  timesheet/time card tools restore their state after a reload. Timer keeps up to
  six custom presets.
- **Local notifications**: optional browser notifications for date reminders,
  countdown completion and Pomodoro phases (permission is requested only on click).
- **Shareable meeting links**: the Meeting Planner encodes non-default zones, date
  and hours in the URL and offers a Copy link button.
- **Command palette actions**: theme toggle, system theme, preferences, copy page
  link, clear recent tools and install app alongside tool search.
- **PWA improvements**: install prompt in the preferences panel, service-worker
  update toast with a Reload action, and a warmed offline cache (`chronova-offline-v2`).
- **Guides** column link in the footer and navigation polish.
- **CI workflow** (`.github/workflows/ci.yml`) running `astro check`, build and
  calculation tests on pushes and pull requests.

### Changed

- Product categories refreshed with live examples and updated ordering.
- Toast notifications support an optional action button and custom duration.
- About and tools directory counts now derive from the tool registry.

## [1.0.0] — Earlier phases

- Initial Chronova launch: 50 offline time and date tools across 7 categories,
  including world clocks, timezone conversion, meeting planner, date calculators,
  calendar and holiday tools, timers, timestamp utilities and Indian festival dates.
- Light/dark/system themes, command palette, recent tools, copyable results,
  installable PWA with offline service worker, accessibility and contrast polish.
