/**
 * Browser-side loader for the per-locale search/palette index.
 * Shares one fetch promise across components and client-side navigations.
 */
export type SearchIndexEntry = {
  kind: "tool" | "guide";
  href: string;
  name: string;
  summary: string;
  category: string;
  haystack: string;
  featured: boolean;
};

declare global {
  interface Window {
    __cvSearchIndex?: Map<string, Promise<SearchIndexEntry[]>>;
  }
}

export function loadSearchIndex(url: string): Promise<SearchIndexEntry[]> {
  const cache = (window.__cvSearchIndex ??= new Map());
  const existing = cache.get(url);
  if (existing) return existing;

  const promise = fetch(url, { headers: { Accept: "application/json" } })
    .then((response) => (response.ok ? response.json() : []))
    .then((data): SearchIndexEntry[] => (Array.isArray(data) ? (data as SearchIndexEntry[]) : []))
    .catch((): SearchIndexEntry[] => []);

  cache.set(url, promise);
  return promise;
}
