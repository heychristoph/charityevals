// The giving/ files, checked, for the site's pages (src/lib/giving.ts). npm run check reads them too.
import { lib } from "./data";
import { loadGiving, type Giving } from "./giving";
import intermediaries from "../../giving/intermediaries.json";

const files = import.meta.glob<{ default: unknown }>("../../giving/charities/*.json", { eager: true });
const lists = import.meta.glob<{ default: unknown }>("../../giving/lists/*.json", { eager: true });
const loaded = loadGiving(
  intermediaries,
  Object.values(files).map((f) => f.default),
  new Set(lib.charities.keys()),
  new Map([...lib.charities.values()].map((c) => [c.id, c.name])),
  Object.values(lists).map((f) => f.default),
);
if (loaded.errors.length) throw new Error(`Giving errors (run npm run check):\n${loaded.errors.join("\n")}`);

/** A charity's ways to give and where each is tax-deductible; undefined where nobody has checked yet. */
export const givingOf = (charity: string): Giving | undefined => loaded.byCharity.get(charity);
/** Charities whose routes have been checked. */
export const givingCharities = [...loaded.byCharity.keys()];
