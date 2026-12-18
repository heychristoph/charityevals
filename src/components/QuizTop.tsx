import { Fragment } from "react";
import { lib, charityHref } from "../lib/data";
import { useAssumptionValues, useResults } from "../lib/use-results";
import { givingOf } from "../lib/giving-data";
import DonateButton from "./DonateBox";

/** The three charities at the top of the rankings at the current values, as one sentence, and a donate
 * button for the first: the values quiz's result (Quiz.tsx, loaded only once a result is shown, since it
 * needs the models) and a shared result's page (QuizShared.tsx). The same rankings the home page shows,
 * worked out once for every island (src/lib/use-results.ts). */
export default function QuizTop({ lead }: { lead: string }) {
  const av = useAssumptionValues();
  const site = useResults();
  if (site.av !== av) return <p className="quiz-top muted" role="status">Working out the rankings on these values…</p>;
  const top = site.results.slice(0, 3);
  if (!top.length) return null;
  const first = top[0].charity;
  return (
    // Hidden while a page that opened on a link's values still shows the defaults' rankings (Base.astro,
    // html.awaiting-values): a shared result never flashes someone else's top three.
    <div className="quiz-top" role="status" data-awaits-values>
      <p>
        {lead},{" "}
        {top.map((r, i) => {
          const href = charityHref(lib, r.charity.id);
          return (
            <Fragment key={r.charity.id}>
              {i > 0 && (i === top.length - 1 ? " and " : ", ")}
              {href ? <a href={href}>{r.charity.name}</a> : r.charity.name}
            </Fragment>
          );
        })}{" "}
        do most per dollar.
      </p>
      <DonateButton charity={first.id} name={first.name} donate={first.donate} donateVia={first.donate_via} giving={givingOf(first.id)} from="quiz" named />
    </div>
  );
}
