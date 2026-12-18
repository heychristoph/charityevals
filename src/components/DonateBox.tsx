import { waysIn, type Giving } from "../lib/giving";
import { useGivingCountry, nameOf } from "./GivingCountry";
import "./donate.css";

// The donate button on a charity's page: one button, to the best route for the visitor's country (the
// charity's own entity there, else an effective-giving organisation, an evaluator, a platform), saying in
// its label when the gift is tax-deductible there. The country is detected or chosen on the rankings
// (GivingCountry.tsx); the route it takes is in the button's tooltip.

export default function DonateButton({ charity, name, donate, donateVia, giving, from, named = false }: {
  charity: string;
  name: string;
  /** The charity's donate link (charities/<id>.json), for countries with no deductible route. */
  donate?: string;
  donateVia?: string;
  giving?: Giving;
  /** Where the button is, for the donate_click event when it isn't a charity's page or the rankings ("quiz"). */
  from?: string;
  /** Say the charity's name on the button: away from its page, "Donate" alone wouldn't say to whom. */
  named?: boolean;
}) {
  const { country } = useGivingCountry();
  const best = waysIn(giving, country)[0];
  const href = best?.url ?? donate ?? giving?.ways.find((w) => w.via === "charity")?.url;
  if (!href) return null;
  const where = country && nameOf(country);
  const title = best
    ? `Tax-deductible in ${where}${best.via === "charity" && best.name === name ? "" : ` through ${best.name}`}${best.note ? ` (${best.note})` : ""}`
    : `Donate to ${name}${donateVia ? ` via ${donateVia}` : ""}${giving?.none ? `. ${giving.none}` : ""}`;
  return (
    <a className="donate-button" href={href} rel="noopener" title={title} data-track="donate" data-charity={charity} data-track-detail={best?.via ?? "direct"} data-track-key={from}>
      {named ? `Donate to ${name}` : "Donate"}{best && <span className="donate-tax"> · tax-deductible in {where}</span>}<span aria-hidden="true"> ↗</span>
    </a>
  );
}
