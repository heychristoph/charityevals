// The amount a charity's page is worked out for, and the charity the reader picked to set beside it.
// Both live in the page's URL only (?gift=250, ?compare=<charity id>), so a link carries them, and
// neither follows the reader to another page: a page opens at $1,000, the amount every story is written
// for, with nothing beside it. The site never picks a comparison itself: `compare` is only ever what the
// reader chose. Assumption values (set=, values=) and edits (n.…) sit beside them in the same URL.
import { useSyncExternalStore } from "react";
import { editQuery } from "./query";
import { STORY_GIFT } from "./story";

export const DEFAULT_GIFT = STORY_GIFT;
/** A typo's ceiling: no number past this means anything for one gift. */
const MAX_GIFT = 1e9;
const GIFT_PARAM = "gift";
const COMPARE_PARAM = "compare";

/** An amount as typed or in a link ("250", "$1,500", "2500.50"), in dollars, or undefined if it isn't one
 * a gift could be. Cents are kept to two places. */
export function parseGift(text: string | null | undefined): number | undefined {
  if (!text) return undefined;
  const cleaned = text.replace(/[$,\s]/g, "");
  if (!/^\d+(\.\d*)?$|^\.\d+$/.test(cleaned)) return undefined;
  const n = Math.round(Number(cleaned) * 100) / 100;
  return n > 0 && n <= MAX_GIFT ? n : undefined;
}

/** What a link may name to compare with: a charity id's shape, nothing else. */
const isId = (s: string | null): s is string => !!s && /^[a-z0-9-]{1,80}$/.test(s);

let gift = DEFAULT_GIFT;
let compare: string | undefined;
let loaded = false;
const listeners = new Set<() => void>();

function ensureLoaded() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  const q = new URLSearchParams(window.location.search);
  gift = parseGift(q.get(GIFT_PARAM)) ?? DEFAULT_GIFT;
  const c = q.get(COMPARE_PARAM);
  compare = isId(c) ? c : undefined;
}

function persist() {
  const add: [string, string][] = [];
  if (gift !== DEFAULT_GIFT) add.push([GIFT_PARAM, String(gift)]);
  if (compare) add.push([COMPARE_PARAM, compare]);
  try {
    history.replaceState(history.state, "", editQuery(window.location.href, (k) => k === GIFT_PARAM || k === COMPARE_PARAM, add));
  } catch {
    /* no history (a test or an old browser): the page still follows */
  }
  listeners.forEach((l) => l());
}

export function setGift(value: number) {
  ensureLoaded();
  if (value === gift) return;
  gift = value;
  persist();
}

/** The charity to set beside this one, or undefined to remove it. */
export function setCompare(id: string | undefined) {
  ensureLoaded();
  if (id === compare) return;
  compare = isId(id ?? null) ? id : undefined;
  persist();
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => void listeners.delete(l);
};

/** The amount, $1,000 until the reader (or their link) says otherwise; the server renders $1,000. */
export function useGift(): number {
  return useSyncExternalStore(subscribe, () => (ensureLoaded(), gift), () => DEFAULT_GIFT);
}

/** The charity the reader picked to compare with, if any; the server renders none. */
export function useCompare(): string | undefined {
  return useSyncExternalStore(subscribe, () => (ensureLoaded(), compare), () => undefined);
}

/** A link to another charity's page at the same amount. */
export function withGiftParam(href: string, value: number): string {
  return value === DEFAULT_GIFT ? href : `${href}?${GIFT_PARAM}=${value}`;
}
