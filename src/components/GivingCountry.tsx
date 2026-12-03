import { useEffect, useId, useMemo, useRef, useState } from "react";
import { COUNTRIES, countryCode } from "../lib/giving";
import "./donate.css";

// The country a visitor gives from, shared by the donate box on charity pages (DonateBox) and the
// rankings' tax-deductible filter (Rankings). It is the visitor's own choice if they made one (kept in this
// browser), else the one Cloudflare sees their connection come from (/api/country, worker/country.ts),
// else the region of their browser's language. The page says which, and the visitor can change it.

const CHOSEN = "charityevals:giving-country";
const DETECTED = "charityevals:detected-country";
/** Sent on window when the visitor picks a country, so every island on the page follows. */
const PICKED = "charityevals:giving-country";

export type Source = "chosen" | "detected" | "language";

function stored(kind: "local" | "session", key: string): string | undefined {
  try {
    return countryCode((kind === "local" ? localStorage : sessionStorage).getItem(key));
  } catch {
    return undefined;
  }
}
function store(kind: "local" | "session", key: string, value: string | undefined) {
  try {
    const s = kind === "local" ? localStorage : sessionStorage;
    if (value) s.setItem(key, value);
    else s.removeItem(key);
  } catch {
    /* storage blocked: the choice lasts for this page only */
  }
}

/** The region of the browser's first language that names one ("de-AT" → AT). */
function languageCountry(): string | undefined {
  for (const l of navigator.languages ?? [navigator.language]) {
    try {
      const region = new Intl.Locale(l).maximize().region;
      if (countryCode(region)) return region;
    } catch {
      /* not a locale */
    }
  }
  return undefined;
}

const names = (() => {
  try {
    return new Intl.DisplayNames(["en"], { type: "region" });
  } catch {
    return undefined;
  }
})();
export const nameOf = (c: string) => names?.of(c) ?? c;
export const listed = (cs: string[]) => cs.map(nameOf).sort((a, b) => a.localeCompare(b));

/** "A, B and C". */
export function and(items: string[]): string {
  return items.length <= 1 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

/** The visitor's giving country, where it came from, whether the lookup is done, and a way to change it. */
export function useGivingCountry() {
  const [country, setCountry] = useState<string | undefined>();
  const [source, setSource] = useState<Source | undefined>();
  const [ready, setReady] = useState(false);
  // A country the visitor picks while detection is still on its way wins over what detection finds.
  const picked = useRef(false);

  useEffect(() => {
    const follow = (e: Event) => {
      picked.current = true;
      setCountry((e as CustomEvent<string | undefined>).detail);
      setSource((e as CustomEvent<string | undefined>).detail ? "chosen" : undefined);
      setReady(true);
    };
    window.addEventListener(PICKED, follow);
    const chosen = stored("local", CHOSEN);
    const cached = stored("session", DETECTED);
    if (chosen || cached) {
      setCountry(chosen ?? cached);
      setSource(chosen ? "chosen" : "detected");
      setReady(true);
      return () => window.removeEventListener(PICKED, follow);
    }
    let live = true;
    const fallback = () => {
      if (picked.current) return;
      const l = languageCountry();
      setCountry(l);
      setSource(l ? "language" : undefined);
    };
    fetch("/api/country", { credentials: "omit" })
      .then((r) => (r.ok ? r.json() : undefined))
      .then((j: { country?: string | null } | undefined) => {
        if (!live) return;
        const c = countryCode(j?.country);
        if (c) store("session", DETECTED, c);
        if (picked.current) return;
        if (c) {
          setCountry(c);
          setSource("detected");
        } else fallback();
      })
      .catch(() => live && fallback())
      .finally(() => live && setReady(true));
    return () => {
      live = false;
      window.removeEventListener(PICKED, follow);
    };
  }, []);

  const choose = (c: string) => {
    const code = countryCode(c);
    store("local", CHOSEN, code);
    window.dispatchEvent(new CustomEvent(PICKED, { detail: code }));
  };
  return { country, source, ready, choose };
}

/** A country menu that reads as part of a sentence, the countries in `first` listed first under their
 * own heading, with where the country came from after it. */
export function CountrySelect({ country, source, ready, choose, first = [], firstLabel, className = "" }: ReturnType<typeof useGivingCountry> & {
  first?: string[];
  firstLabel?: string;
  className?: string;
}) {
  const id = useId();
  // Country names come from the browser's Intl, which names some differently from the server's: the
  // list is filled in once the page has hydrated, so the two never disagree.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const options = useMemo(() => {
    const top = new Set(first);
    const byName = (a: string, b: string) => nameOf(a).localeCompare(nameOf(b));
    return { first: [...top].sort(byName), others: COUNTRIES.filter((c) => !top.has(c)).sort(byName) };
  }, [first.join()]);
  return (
    <>
      <select id={id} className={`giving-country ${className}`} value={country ?? ""} onChange={(e) => choose(e.target.value)} aria-describedby={`${id}-how`}>
        <option value="">{ready ? "choose your country" : "…"}</option>
        {mounted && options.first.length > 0 && (
          <optgroup label={firstLabel}>
            {options.first.map((c) => <option key={c} value={c}>{nameOf(c)}</option>)}
          </optgroup>
        )}
        {mounted && (
          <optgroup label={options.first.length ? "Other countries" : "Countries"}>
            {options.others.map((c) => <option key={c} value={c}>{nameOf(c)}</option>)}
          </optgroup>
        )}
      </select>
      {source && source !== "chosen" && (
        <span className="giving-how muted" id={`${id}-how`}>{source === "detected" ? " (from your connection)" : " (from your browser's language)"}</span>
      )}
    </>
  );
}
