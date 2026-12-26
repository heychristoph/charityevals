// /search-index.json: one entry per charity with a page here, for the header search box
// (src/scripts/site-search.ts, src/lib/search.ts). Loaded the first time the box is used, not with the page.
import type { APIRoute } from "astro";
import { CAUSE_LABEL } from "../components/Rankings.tsx";
import { charityHref, lib } from "../lib/data";
import { shortForms, type SearchEntry } from "../lib/search";

export const GET: APIRoute = () => {
  const entries: SearchEntry[] = [...lib.charities.values()]
    .filter((c) => charityHref(lib, c.id)?.startsWith("/"))
    .map((c) => ({ id: c.id, name: c.name, aka: shortForms(c.name), cause: c.cause === "meta" ? "Effective giving" : (CAUSE_LABEL[c.cause] ?? c.cause) }))
    .sort((a, b) => a.name.localeCompare(b.name));
  return new Response(JSON.stringify(entries), { headers: { "Content-Type": "application/json" } });
};
