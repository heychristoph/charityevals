import { useEffect, useRef, useState } from "react";
import { countryCode } from "../lib/giving";

// The country a visitor gives from, shared by the donate button on charity pages (DonateBox), the "Give
// from" control in Your values (AssumptionsPanel) and the rankings' tax-deductible filter (Rankings). It is the visitor's own choice if they made one (kept in this
// browser), else the one Cloudflare sees their connection come from (/api/country, worker/country.ts),
// else the region of their browser's language. Your values names a detected country, and the visitor can change it there.

const CHOSEN = "charityevals:giving-country";
const DETECTED = "charityevals:detected-country";
/** Sent on window when the visitor picks a country, so every island on the page follows. */
const PICKED = "charityevals:giving-country";
/** Whether the rankings show only charities tax-deductible in that country, kept like the country. */
const FILTER = "charityevals:deductible-only";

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

/** Whether the rankings show only charities with a tax-deductible way to give from the visitor's country
 * (set in Your values, read by Rankings): shared by every island on the page and kept in the browser. */
export function useDeductibleFilter(): [boolean, (on: boolean) => void] {
  const [on, setOn] = useState(false);
  useEffect(() => {
    try {
      setOn(localStorage.getItem(FILTER) === "1");
    } catch {
      /* storage blocked */
    }
    const follow = (e: Event) => setOn((e as CustomEvent<boolean>).detail);
    window.addEventListener(FILTER, follow);
    return () => window.removeEventListener(FILTER, follow);
  }, []);
  const set = (v: boolean) => {
    try {
      if (v) localStorage.setItem(FILTER, "1");
      else localStorage.removeItem(FILTER);
    } catch {
      /* storage blocked: lasts for this page */
    }
    window.dispatchEvent(new CustomEvent(FILTER, { detail: v }));
  };
  return [on, set];
}
