import { useEffect, useId, useMemo, useRef, useState } from "react";
import { COUNTRIES, countryCode, waysIn, deductibleCountries, type Giving, type Way } from "../lib/giving";
import { inSentence } from "../engine/countries";
import "./donate.css";

// The donate box on a charity's page: a button to give, and where the gift is tax-deductible from the
// country the visitor gives from. That country is the visitor's own choice if they made one (kept in this
// browser), else the one Cloudflare sees their connection come from (/api/country, worker/country.ts),
// else the region of their browser's language. The page says which, and the visitor can change it.

const CHOSEN = "charityevals:giving-country";
const DETECTED = "charityevals:detected-country";

type Source = "chosen" | "detected" | "language";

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
const nameOf = (c: string) => names?.of(c) ?? c;
const listed = (cs: string[]) => cs.map(nameOf).sort((a, b) => a.localeCompare(b));

/** "A, B and C". */
function and(items: string[]): string {
  return items.length <= 1 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

const host = (u: string) => new URL(u).hostname.replace(/^www\./, "");

function WayLink({ way, charity, className, children }: { way: Way; charity: string; className?: string; children: React.ReactNode }) {
  return (
    <a className={className} href={way.url} rel="noopener" data-track="donate" data-charity={charity} data-track-detail={way.via}>
      {children}
    </a>
  );
}

export default function DonateBox({ charity, name, donate, donateVia, giving, file }: {
  charity: string;
  name: string;
  /** The charity's donate link (charities/<id>.json), for countries with no deductible route. */
  donate?: string;
  donateVia?: string;
  giving?: Giving;
  /** The giving file on GitHub, where its sources are. */
  file?: string;
}) {
  const id = useId();
  const [country, setCountry] = useState<string | undefined>();
  const [source, setSource] = useState<Source | undefined>();
  const [ready, setReady] = useState(false);
  // A country the visitor picks while detection is still on its way wins over what detection finds.
  const picked = useRef(false);

  useEffect(() => {
    const chosen = stored("local", CHOSEN);
    if (chosen) {
      setCountry(chosen);
      setSource("chosen");
      setReady(true);
      return;
    }
    const cached = stored("session", DETECTED);
    if (cached) {
      setCountry(cached);
      setSource("detected");
      setReady(true);
      return;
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
    };
  }, []);

  const deductible = useMemo(() => deductibleCountries(giving), [giving]);
  const options = useMemo(() => {
    const first = new Set(deductible);
    const byName = (a: string, b: string) => nameOf(a).localeCompare(nameOf(b));
    return { deductible: [...deductible].sort(byName), others: COUNTRIES.filter((c) => !first.has(c)).sort(byName) };
  }, [deductible]);

  const ways = waysIn(giving, country);
  const best = ways[0];
  const direct = donate ?? giving?.ways.find((w) => w.via === "charity")?.url;
  if (!best && !direct) return null;

  const choose = (c: string) => {
    const code = countryCode(c);
    picked.current = true;
    setCountry(code);
    setSource(code ? "chosen" : undefined);
    store("local", CHOSEN, code);
  };

  const label = (
    <label htmlFor={id} className="donate-from">
      Giving from{" "}
      <select id={id} className="donate-country" value={country ?? ""} onChange={(e) => choose(e.target.value)} aria-describedby={`${id}-how`}>
        <option value="">{ready ? "choose your country" : "…"}</option>
        {options.deductible.length > 0 && (
          <optgroup label={`Tax-deductible for ${name}`}>
            {options.deductible.map((c) => <option key={c} value={c}>{nameOf(c)}</option>)}
          </optgroup>
        )}
        <optgroup label={options.deductible.length ? "Other countries" : "Countries"}>
          {options.others.map((c) => <option key={c} value={c}>{nameOf(c)}</option>)}
        </optgroup>
      </select>
      {source && source !== "chosen" && (
        <span className="donate-how muted" id={`${id}-how`}>{source === "detected" ? " (from your connection)" : " (from your browser's language)"}</span>
      )}
    </label>
  );

  const where = country ? inSentence(nameOf(country)) : undefined;
  const others = ways.slice(1);
  const elsewhere = deductible.filter((c) => c !== country);

  return (
    <div className="donate-box" data-country={country ?? ""}>
      {best ? (
        <WayLink way={best} charity={charity} className="donate-button">
          {best.via === "charity" ? `Donate to ${best.name}` : `Donate via ${best.name}`}<span aria-hidden="true"> ↗</span>
        </WayLink>
      ) : (
        <a className="donate-button" href={direct} rel="noopener" data-track="donate" data-charity={charity} data-track-detail="direct">
          Donate to {name}{donateVia && ` via ${donateVia}`}<span aria-hidden="true"> ↗</span>
        </a>
      )}
      <div className="donate-where small">
        {label}
        {!ready ? null : !giving ? (
          <p>We haven't yet checked where gifts to {name} are tax-deductible.</p>
        ) : best ? (
          <p>
            Tax-deductible in {where}
            {best.via !== "charity" ? <> through {best.name}, which passes your gift on to {name}</> : best.name === name ? <>: {name} is registered there</> : <> through {best.name}</>}
            {best.note && <> ({best.note.replace(/\.$/, "")})</>}.
            {best.about && <> {best.about}</>}
          </p>
        ) : country ? (
          <p>
            We know of no way to deduct a gift to {name} in {where}.
            {elsewhere.length > 0 && <> It is tax-deductible in {elsewhere.length > 6 ? `${elsewhere.length} other countries` : and(listed(elsewhere))}.</>}
          </p>
        ) : (
          <p>Choose your country to see where a gift to {name} is tax-deductible.</p>
        )}
        {ready && giving && (others.length > 0 || elsewhere.length > 6) && (
          <details className="donate-more">
            <summary>{others.length > 0 ? `${others.length} other ${others.length === 1 ? "way" : "ways"} from ${where}` : `All ${deductible.length} countries`}</summary>
            {others.length > 0 && (
              <ul>
                {others.map((w) => (
                  <li key={w.via + w.url}>
                    <WayLink way={w} charity={charity}>{w.name}</WayLink> <span className="muted">({host(w.url)})</span>
                    {w.note && <span className="muted"> · {w.note}</span>}
                    {w.about && <span className="muted"> · {w.about}</span>}
                  </li>
                ))}
              </ul>
            )}
            <p className="muted">
              Tax-deductible in {and(listed(deductible))}.{" "}
              Checked {new Date(giving.checked).toLocaleDateString("en-GB", { month: "long", year: "numeric" })}; tax rules differ by donor, so check with the route before you rely on it.
              {file && <> <a href={file}>Sources</a>.</>}
            </p>
          </details>
        )}
      </div>
    </div>
  );
}
