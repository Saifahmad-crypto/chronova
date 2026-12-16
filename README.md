# Chronova

**Time, made simple.** A premium, minimal Time & Date Toolkit built with Astro, Tailwind CSS 4, and TypeScript.

This repository currently contains **Phase 1 — Foundation**: the design system, global layout, homepage, category architecture, reusable components, routing, and SEO setup. Interactive tools arrive in later phases.

## Tech Stack

- [Astro](https://astro.build) 6 (static output)
- [Tailwind CSS 4](https://tailwindcss.com) via `@tailwindcss/vite`
- TypeScript (strict)
- [Lucide](https://lucide.dev) icons via `@lucide/astro`
- Inter Variable via `@fontsource-variable/inter`
- `@astrojs/sitemap`
- No backend, no database, no client framework

> `vite` is pinned as a devDependency to `^7.3.8` so that `@tailwindcss/vite` resolves the same Vite major as Astro 6.

## Commands

| Command           | Action                                          |
| ----------------- | ----------------------------------------------- |
| `npm install`     | Install dependencies                            |
| `npm run dev`     | Start the dev server at `localhost:4321`        |
| `npm run build`   | Build the production site to `./dist/`          |
| `npm run preview` | Preview the production build locally            |
| `npm run check`   | Run `astro check` (TypeScript + Astro diagnostics) |

## Configuration

Site metadata lives in `src/data/site.ts`. The canonical origin is configured in `astro.config.mjs` and defaults to the placeholder `https://chronova.example.com`. Set the `SITE_URL` environment variable once the production domain is finalised:

```bash
SITE_URL=https://your-domain.com npm run build
```

Canonical URLs, Open Graph URLs, `robots.txt`, and the sitemap all derive from this value.

## Project Structure

```text
public/
  favicon.svg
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
  data/
    site.ts               Brand, nav, footer data
    categories.ts         The 7 tool categories
    tools.ts              6 placeholder tools (one per future tool route)
  layouts/
    BaseLayout.astro      HTML shell, SEO meta, Open Graph, JSON-LD slot
  lib/
    icons.ts              Icon-name → Lucide component map
  pages/
    index.astro           Homepage
    tools/index.astro     All tools
    tools/[slug].astro    Tool placeholder pages
    categories/index.astro
    categories/[slug].astro
    about.astro
    privacy.astro
    terms.astro
    404.astro
    robots.txt.ts
  styles/
    global.css            Tailwind 4 theme tokens + component primitives
```

## Design System

Tokens are defined in `src/styles/global.css` using Tailwind 4's `@theme`:

- **Colours:** `canvas`, `surface`, `surface-subtle`, `surface-hover`, `ink`, `ink-secondary`, `ink-muted`, `line`, `line-strong`, `accent`, `accent-strong`, `accent-soft`, `accent-line`
- **Typography:** Inter Variable (`font-sans`), tight tracking for headings, `tabular-nums` for clock digits
- **Radii:** `rounded-card` (14px), `rounded-control` (10px), `rounded-xl` for hero controls
- **Shadows:** `shadow-soft`, `shadow-lifted`
- **Primitives:** `.btn-primary`, `.btn-secondary`, `.btn-ghost`, `.btn-accent`, `.input`, `.card`, `.card-interactive`, `.eyebrow`, `.kbd`, `.prose-doc`, `.container-page`, `.container-narrow`

## Routes

| Route                  | Description                                      |
| ---------------------- | ------------------------------------------------ |
| `/`                    | Homepage                                         |
| `/tools/`              | All tools                                        |
| `/tools/[slug]/`       | Placeholder page for each of the 6 planned tools |
| `/categories/`         | All 7 categories                                 |
| `/categories/[slug]/`  | Category detail with its tools or an empty state |
| `/about/`              | About Chronova                                   |
| `/privacy/`            | Privacy policy                                   |
| `/terms/`              | Terms of use                                     |
| `/404`                 | Not found page                                   |
| `/robots.txt`          | Generated from the configured site origin        |

## What's Real vs. Placeholder

- The **local clock** is live and updates every second using the browser's own clock and timezone.
- **Search** filters the built-in tool list entirely on the client, with keyboard navigation.
- Tool detail pages are honest placeholders and are marked `noindex` and excluded from the sitemap until their tools are implemented.

## Adding a Tool (Next Phases)

1. Add the tool to `src/data/tools.ts` (slug, name, summary, category, icon, keywords). The `/tools/[slug]/` route and search index update automatically.
2. Build the interactive UI in a dedicated component and render it inside `src/pages/tools/[slug].astro`.
3. Remove the `noindex` prop from that page and drop the sitemap exclusion in `astro.config.mjs` once the tool is live.
