// Finding a charity by name from the header search box (src/scripts/site-search.ts). The index is small
// (one entry per charity with a page, /search-index.json), so matching runs in the browser: names, short
// forms (AMF, HKI, the bracketed part of "ALLFED (Alliance to Feed the Earth in Disasters)") and the cause,
// ignoring case, accents and punctuation, with one typo allowed in each longer word.

export type SearchEntry = {
  /** Charity id: its page is /<id>. */
  id: string;
  name: string;
  /** Short forms and other names. */
  aka: string[];
  /** The cause, as the rankings name it. */
  cause: string;
};

/** Lower case, no accents, punctuation as spaces. */
export function normalize(s: string): string {
  return s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

const words = (s: string) => normalize(s).split(" ").filter(Boolean);
const SMALL = new Set(["of", "the", "for", "and", "to", "in", "a", "on"]);

/** Short forms worth matching: the initials of a name of three or more words (Against Malaria Foundation:
 * amf), and a part in brackets or before one ("ALLFED (Alliance ...)": allfed, and the long form). */
export function shortForms(name: string): string[] {
  const out = new Set<string>();
  const bracket = name.match(/^(.*?)\s*\((.+)\)\s*$/);
  if (bracket) {
    out.add(bracket[1]);
    out.add(bracket[2]);
  }
  for (const part of bracket ? [bracket[1], bracket[2]] : [name]) {
    const w = words(part).filter((x) => !SMALL.has(x));
    if (w.length >= 3) out.add(w.map((x) => x[0]).join(""));
  }
  return [...out].filter((s) => normalize(s) !== normalize(name));
}

/** Whether two words are at most one edit apart (one letter added, dropped, changed or two swapped). */
export function oneEdit(a: string, b: string): boolean {
  if (a === b) return true;
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && i < b.length && a[i] === b[i]) i++;
  const ra = a.slice(i + 1), rb = b.slice(i + 1);
  if (a.length === b.length) return ra === rb || (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2));
  return a.length > b.length ? a.slice(i + 1) === b.slice(i) : a.slice(i) === b.slice(i + 1);
}

/** How well one typed word fits one word of a name: 3 starts it, 2 within one typo of it (or of its
 * start, for a word still being typed), 0 not at all. Typos only count in words of four letters or more. */
function wordFit(q: string, w: string, last: boolean): number {
  if (w.startsWith(q)) return 3;
  if (q.length < 4) return 0;
  if (oneEdit(q, w)) return 2;
  if (last && w.length > q.length && oneEdit(q, w.slice(0, q.length))) return 2;
  return 0;
}

/** A score for one field (a name or a short form) against the typed words: every word must fit some
 * word of the field, in any order. 0 when one doesn't. */
function fieldScore(qs: string[], field: string): number {
  const fw = words(field);
  if (!fw.length) return 0;
  let total = 0;
  for (let i = 0; i < qs.length; i++) {
    let best = 0;
    for (const w of fw) best = Math.max(best, wordFit(qs[i], w, i === qs.length - 1));
    if (!best) return 0;
    total += best;
  }
  const whole = normalize(field), q = qs.join(" ");
  if (whole === q) return 100;
  if (whole.startsWith(q)) return 60 + total;
  return 20 + total;
}

/** The charities that fit the query, best first. */
export function search(index: SearchEntry[], query: string, limit = 8): SearchEntry[] {
  const qs = words(query);
  if (!qs.length) return [];
  const scored: { e: SearchEntry; s: number }[] = [];
  for (const e of index) {
    const name = fieldScore(qs, e.name);
    const aka = Math.max(0, ...e.aka.map((a) => fieldScore(qs, a) - 5));
    const cause = fieldScore(qs, e.cause) ? 10 : 0;
    const s = Math.max(name, aka, cause);
    if (s > 0) scored.push({ e, s });
  }
  return scored.sort((a, b) => b.s - a.s || a.e.name.localeCompare(b.e.name)).slice(0, limit).map((x) => x.e);
}

/** The nearest names for a query that found nothing: by whole-name typos beyond one per word. */
export function nearest(index: SearchEntry[], query: string, limit = 3): SearchEntry[] {
  const q = normalize(query);
  if (q.length < 3) return [];
  const dist = (a: string, b: string) => {
    const row = Array.from({ length: b.length + 1 }, (_, j) => j);
    for (let i = 1; i <= a.length; i++) {
      let prev = row[0];
      row[0] = i;
      for (let j = 1; j <= b.length; j++) {
        const t = row[j];
        row[j] = Math.min(row[j] + 1, row[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
        prev = t;
      }
    }
    return row[b.length];
  };
  return index
    .map((e) => ({ e, d: Math.min(dist(q, normalize(e.name).slice(0, q.length + 2)), ...e.aka.map((a) => dist(q, normalize(a)))) }))
    .filter((x) => x.d <= Math.max(2, Math.floor(q.length / 3)))
    .sort((a, b) => a.d - b.d)
    .slice(0, limit)
    .map((x) => x.e);
}
