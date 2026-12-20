/**
 * Lighthouse CI configuration — performance, accessibility, SEO and
 * resource budgets for the key templates. Run locally with:
 *   npm run build && npx @lhci/cli autorun
 */
module.exports = {
  ci: {
    collect: {
      url: [
        "http://localhost:4321/",
        "http://localhost:4321/tools/",
        "http://localhost:4321/date-calculator/",
        "http://localhost:4321/world-clock/",
        "http://localhost:4321/guides/",
      ],
      numberOfRuns: 1,
      settings: {
        preset: "desktop",
        chromeFlags: "--no-sandbox",
      },
    },
    assert: {
      assertions: {
        "categories:performance": ["warn", { minScore: 0.9 }],
        "categories:accessibility": ["error", { minScore: 0.95 }],
        "categories:best-practices": ["error", { minScore: 0.9 }],
        "categories:seo": ["error", { minScore: 0.95 }],
        "cumulative-layout-shift": ["error", { maxNumericValue: 0.1 }],
        "total-blocking-time": ["warn", { maxNumericValue: 300 }],
        "resource-summary:script:size": ["error", { maxNumericValue: 350000 }],
        "resource-summary:stylesheet:size": ["error", { maxNumericValue: 150000 }],
        "resource-summary:font:size": ["error", { maxNumericValue: 250000 }],
        "resource-summary:total:size": ["error", { maxNumericValue: 1500000 }],
      },
    },
    upload: {
      target: "temporary-public-storage",
    },
  },
};
