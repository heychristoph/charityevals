import { useId, useLayoutEffect, useRef, useState } from "react";
import { AlertTriangle } from "lucide-react";
import { lib, modelUrl, charityHref } from "../lib/data";
import { ideaResults, useResults, type CharityResult, type IdeaResult } from "../lib/use-results";
import type { Basis } from "../engine/ranking";
import { useFigure, type Figure } from "../lib/metric";
import { DOMAIN, ZONE, START, xFor, tickLabel, clipSpan, pctStr } from "./scale";
import CharityLogo from "./CharityLogo";
import InfoTip from "./InfoTip";
import { useGivingCountry, CountrySelect, nameOf } from "./GivingCountry";
import { givingOf, givingCharities } from "../lib/giving-data";
import { waysIn } from "../lib/giving";
import { inSentence } from "../engine/countries";
import "./rankings.css";

export const CAUSE_LABEL: Record<string, string> = {
  "global-health": "Global health",
  "animal-welfare": "Animal welfare",
  "catastrophic-risk": "Catastrophic risk",
  climate: "Climate",
};

const pct = (v: number) => pctStr(xFor(v, 100));

/** Gridlines at the powers of ten of the chosen measure, placed on the one healthy-years scale: the
 * bars never move, only what the axis reads. Every third one is labelled bold, as before. */
function ticksFor(fig: Figure): { at: number; label: string; major: boolean }[] {
  const out: { at: number; label: string; major: boolean }[] = [];
  const f = fig.factor;
  if (!(f > 0)) return out;
  for (let k = Math.ceil(Math.log10(DOMAIN[0] * f) - 1e-9); k <= Math.floor(Math.log10(DOMAIN[1] * f) + 1e-9); k++) {
    const t = 10 ** k;
    out.push({ at: t / f, label: `${fig.metric.prefix ?? ""}${tickLabel(t)}${fig.metric.suffix ?? ""}`, major: ((k % 3) + 3) % 3 === 0 });
  }
  return out;
}

/** Narrowest range bar, in % of the track: a range narrower than the dot would hide behind it. */
const MIN_SPAN = 4;

/** The range bar's ends on the log scale in % of the track, widened around the row's figure to at least
 * MIN_SPAN; undefined when the whole range is at or below zero. A range reaching zero or harm starts at
 * `barLow` (its lowest simulated 5% step above zero) and shows the rest as a stub in the ≤0 zone. */
export function barSpan(low: number, high: number, central: number, barLow?: number): [number, number] | undefined {
  const a = Math.min(low, high), b = Math.max(low, high);
  if (b <= 0) return undefined;
  const start = a > 0 ? a : barLow;
  if (start === undefined) return undefined;
  let lo = xFor(start, 100);
  let hi = xFor(b, 100);
  if (hi - lo < MIN_SPAN) {
    // Around the figure when it is on the bar's span, else around the span itself (a net harm's positive
    // tail), and never into the zero zone.
    const centre = central >= start && central <= b ? xFor(central, 100) : (lo + hi) / 2;
    const mid = Math.min(Math.max(centre, START + MIN_SPAN / 2), 100 - MIN_SPAN / 2);
    lo = Math.min(lo, mid - MIN_SPAN / 2);
    hi = Math.max(hi, mid + MIN_SPAN / 2);
  }
  return [lo, hi];
}

/** The range in the right-hand column: "0.4 to 12", one way for every range. */
function rangeText(fig: Figure, low: number, high: number): string {
  const [x, y] = [fig.format(Math.min(low, high)), fig.format(Math.max(low, high))];
  return x === y ? x : `${x} to ${y}`;
}

/** Vertical offset of each evaluator's dot on a row with several, so they never sit on each other. */
const LANE = 11;

/** How an evaluator's figure was formed, for its dot's tooltip (src/engine/ranking.ts). */
const BASIS: Record<Basis, (n: number) => string> = {
  single: () => "",
  weighted: (n) => `, ${n} programs weighted by funding`,
  median: (n) => `, median of ${n} programs`,
};

/** Most a row slides when it changes rank: long moves start this far away, so a row that jumps
 * many places doesn't fly across the page. */
const MAX_SLIDE = 160;

/** Rows slide to their new rank when assumptions change (FLIP), so the visitor sees the reorder.
 * Positions come from layout (offsetTop), which ignores a slide still running: measuring on screen
 * while dragging a slider added each new slide onto the last and threw rows out of the list. */
function useFlip(order: string) {
  const refs = useRef(new Map<string, HTMLElement>());
  const last = useRef(new Map<string, number>());
  useLayoutEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    for (const [id, el] of refs.current) {
      const top = el.offsetTop;
      const prev = last.current.get(id);
      if (prev !== undefined && prev !== top && !reduce) {
        for (const a of el.getAnimations()) a.cancel();
        const from = Math.max(-MAX_SLIDE, Math.min(MAX_SLIDE, prev - top));
        el.animate([{ transform: `translateY(${from}px)` }, { transform: "none" }], {
          duration: 420,
          easing: "cubic-bezier(0.16, 1, 0.3, 1)",
        });
      }
      last.current.set(id, top);
    }
  }, [order]);
  return (id: string) => (el: HTMLElement | null) => {
    if (el) refs.current.set(id, el);
    else refs.current.delete(id);
  };
}

/** The charity that runs an idea today, linked to its page here or, without one, its own website. */
function RunBy({ charity, name }: { charity: string; name: string }) {
  const href = charityHref(lib, charity);
  if (!href) return <>{name}</>;
  return href.startsWith("/") ? <a className="r-owner" href={href}>{name}</a> : <a className="r-owner" href={href} rel="noopener">{name}</a>;
}

/** The rankings; a hub page shows them filtered to one cause or one evaluator's charities. With `ideas`,
 * the Ideas page: every purely theoretical model, a row each, on the same scale but not ranked with the
 * charities (src/lib/use-results.ts ideaResults). */
export default function Rankings({ cause, owner, ideas = false }: { cause?: string; owner?: string; ideas?: boolean }) {
  const site = useResults();
  const { results: all, av } = site;
  const fig = useFigure(lib, av);
  const ticks = ticksFor(fig);
  const shown: (CharityResult | IdeaResult)[] = (ideas ? ideaResults(site) : all).filter((r) => (!cause || r.charity.cause === cause) && (!owner || r.evaluators.some((x) => x.owner === owner)));
  // Only charities a gift to is tax-deductible in the visitor's country (giving/, GivingCountry.tsx). Ideas
  // have no charity to give to, so their list has no filter.
  const giver = useGivingCountry();
  const [deductibleOnly, setDeductibleOnly] = useState(false);
  const filterId = useId();
  const filtering = !ideas && deductibleOnly;
  const results = filtering ? shown.filter((r) => waysIn(givingOf(r.charity.id), giver.country).length > 0) : shown;
  const checked = shown.filter((r) => givingOf(r.charity.id)).length;
  const where = giver.country ? inSentence(nameOf(giver.country)) : undefined;
  const keyOf = (r: CharityResult | IdeaResult) => ("model" in r ? r.model.id : r.charity.id);
  const flipRef = useFlip(results.map(keyOf).join());
  // A hub page shows its ideas under its rankings: each list needs its own caption id.
  const captionId = ideas ? "ideas-caption" : "rankings-caption";

  return (
    <>
    {!ideas && (
      <div className="r-filter small">
        <div className="r-filter-row">
          <input type="checkbox" id={filterId} checked={deductibleOnly} onChange={(e) => setDeductibleOnly(e.target.checked)} />
          <label htmlFor={filterId}>Only charities with a tax-deductible way to give from</label>{" "}
          <CountrySelect {...giver} />
        </div>
        {filtering && (
          <p className="r-filter-note muted" role="status">
            {!giver.country
              ? "Choose your country to see which charities have a tax-deductible way to give from it."
              : <>{results.length === 0 ? "None" : results.length} of the {checked} {checked === 1 ? "charity" : "charities"} here whose ways to give we've checked {results.length === 1 ? "has" : "have"} one from {where}. We've only checked {givingCharities.length} charities so far, so a charity missing from this list may still be tax-deductible there.</>}
          </p>
        )}
      </div>
    )}
    <figure className="rankings" aria-labelledby={captionId} data-awaits-values>
      <div className="r-axis">
        <div className="r-unit tip-host">
          <span id={captionId}>{fig.metric.unit}</span>{"\u00a0"}<InfoTip label={`What's ${fig.metric.label.toLowerCase()}?`}>
            {fig.metric.about}{fig.metric.id === "daly" && <> <a href="/method#healthy-years">More</a></>}
          </InfoTip>
        </div>
        <div className="r-track" aria-hidden>
          <span className="r-tick num r-tick-zero" style={{ left: 0, width: pctStr(ZONE) }}>≤0</span>
          {/* The scale's first power of ten sits beside the ≤0 label: its gridline stays, its label goes. */}
          {ticks.slice(1).map((t) => (
            <span key={t.label} className={`r-tick num ${t.major ? "" : "r-tick-minor"}`} style={{ left: pct(t.at) }}>{t.label}</span>
          ))}
        </div>
        <div className="r-range-head tip-host">
          Likely range{"\u00a0"}<InfoTip label="What's the likely range?">
            Nine in ten of each model's simulated outcomes fall in it. Hover a range for the best guess. <a href="/method#ranges">More</a>
          </InfoTip>
        </div>
      </div>

      <ol className="r-list">
        {results.map((r, i) => {
          const c = r.charity;
          // An idea's row names the idea and links to its model; a charity's names the charity.
          const idea = "model" in r ? r : undefined;
          const name = idea ? idea.idea : c.name;
          const key = keyOf(r);
          const multi = r.evaluators.length > 1;
          const warns = [...new Map(r.evaluators.flatMap((x) => x.flags.filter((f) => f.level === "warn")).map((f) => [f.short, f])).values()];
          const owners = r.evaluators.map((x) => lib.owners.get(x.owner)!);
          const clampedLow = (r.barLow ?? r.low) > 0 && (r.barLow ?? r.low) < DOMAIN[0];
          const reachesZero = Math.min(r.low, r.high) <= 0;
          const clampedHigh = r.high > DOMAIN[1];
          const span = barSpan(r.low, r.high, r.central, r.barLow);
          return (
            <li key={key} ref={flipRef(key)} className="r-row" style={{ ["--cause" as string]: `var(--cause-${c.cause})` }}>
              <div className="r-name tip-host">
                <CharityLogo id={c.id} name={c.name} size={32} lazy={i >= 6} className="r-logo" />
                <div>
                  <a href={idea ? modelUrl(lib, idea.model) : `/${c.id}`} className="r-link">{name}</a>
                  <div className="r-meta small">
                    <a className="r-cause" href={`/causes/${c.cause}`}>{CAUSE_LABEL[c.cause]}</a>
                    <span className="muted"> · {owners.map((o, k) => <span key={o.id}>{k > 0 && ", "}<a className="r-owner" href={`/evaluators/${o.id}`}>{o.short}</a></span>)}{idea?.model.theoretical?.runs && <> · run by <RunBy charity={c.id} name={c.name} /></>}</span>
                    {warns.length > 0 && (
                      <InfoTip
                        className="r-flags"
                        label={`${warns.length} ${warns.length === 1 ? "caveat" : "caveats"} on this estimate`}
                        icon={<AlertTriangle size={13} aria-hidden />}
                      >
                        <p className="r-flag-lead">
                          <strong>Read with care.</strong> The warning sign marks an estimate with{" "}
                          {warns.length === 1 ? "a reason" : "reasons"} to trust it less:
                        </p>
                        <ul className="r-flag-list">
                          {warns.map((f) => <li key={f.short}>{f.text}.</li>)}
                        </ul>
                      </InfoTip>
                    )}
                  </div>
                </div>
              </div>

              <div
                className={`r-track ${multi ? "r-track-multi" : ""}`}
                role="img"
                aria-label={`${name}: ${r.evaluators.map((x, k) => `${owners[k].name} ${fig.format(x.central)}`).join(", ")} ${fig.metric.unit.toLowerCase()}; range ${fig.format(r.low)} to ${fig.format(r.high)}`}
              >
                {ticks.map((t) => (
                  <span key={t.label} className="r-grid" style={{ left: pct(t.at) }} />
                ))}
                {/* The part of the range at or below zero: a stub across the ≤0 zone. */}
                {reachesZero && <span className="r-bar" style={{ clipPath: clipSpan(0, ZONE, "4px") }} />}
                {span && (
                  <span
                    className="r-bar"
                    style={{ clipPath: clipSpan(span[0], span[1], clampedLow || clampedHigh ? `${clampedLow ? 0 : 4}px ${clampedHigh ? 0 : 4}px ${clampedHigh ? 0 : 4}px ${clampedLow ? 0 : 4}px` : "4px") }}
                  />
                )}
                {r.evaluators.map((x, k) => (
                  <span key={x.owner} className="r-dot-layer" style={{ transform: `translateX(${pct(x.central)})`, ["--lane" as string]: multi ? `${k % 2 ? LANE : -LANE}px` : undefined }}>
                    <span className={`r-dot ${multi ? "r-dot-owner" : ""} ${multi && x.owner !== r.primary ? "r-dot-other" : ""}`} title={`${owners[k].name}: ${fig.format(x.central)}${BASIS[x.basis](x.programs.length)}`}>
                      {multi && <span className="r-dot-label">{owners[k].short}</span>}
                    </span>
                  </span>
                ))}
              </div>

              <div className="r-value">
                <span className="r-central num" title={`Best guess ${fig.format(r.central)}`} aria-label={`${rangeText(fig, r.low, r.high)}, best guess ${fig.format(r.central)}`}>{rangeText(fig, r.low, r.high)}</span>
              </div>

            </li>
          );
        })}
      </ol>

    </figure>
    </>
  );
}
