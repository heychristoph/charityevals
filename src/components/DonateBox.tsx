import { useMemo } from "react";
import { waysIn, deductibleCountries, type Giving, type Way } from "../lib/giving";
import { useGivingCountry, CountrySelect, nameOf, listed, and } from "./GivingCountry";
import { inSentence } from "../engine/countries";
import "./donate.css";

// The donate box on a charity's page: a button to give, and where the gift is tax-deductible from the
// country the visitor gives from (GivingCountry.tsx), which they can change in place.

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
  const giver = useGivingCountry();
  const { country, ready } = giver;
  const deductible = useMemo(() => deductibleCountries(giving), [giving]);
  const ways = waysIn(giving, country);
  const best = ways[0];
  const direct = donate ?? giving?.ways.find((w) => w.via === "charity")?.url;
  if (!best && !direct) return null;

  const label = (
    <label className="donate-from">
      Giving from <CountrySelect {...giver} first={deductible} firstLabel={`Tax-deductible for ${name}`} />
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
