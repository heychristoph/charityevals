// When a charity or model page's own content last changed: the newest commit to its model file (and the
// files it extends), its write-up or its charity's file (scripts/sitemap-lastmod.mjs, which the sitemap's
// <lastmod> uses too, so the page, its JSON-LD and the sitemap give one date). Build time only.
import { lastmodFor } from "../../scripts/sitemap-lastmod.mjs";
const SITE = "https://charityevals.org";

let lastmod: ((url: string) => string | undefined) | undefined;

/** The ISO date a page at `path` last changed, or undefined (a page without a model, or no git). */
export function updatedOn(path: string): string | undefined {
  lastmod ??= lastmodFor(__REPO_ROOT__);
  return lastmod(new URL(path, SITE).href);
}

/** "3 December 2026". */
export const longDate = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
