import type { APIRoute } from "astro";
import { buildSearchIndex } from "@/lib/search-index";

export const GET: APIRoute = () =>
  new Response(JSON.stringify(buildSearchIndex("en")), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
