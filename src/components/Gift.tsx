// The amount box under a charity's story: the reader types what they might give, the story above follows
// it (StoryLine, WholeStoryLine: only the numbers that grow with the money change, so "every $5,500 saves
// a life" stays) and this line says what that amount does in years of healthy life, with its range.
// Below it, only once the reader asks, the same amount at one other charity they pick: the site never
// sets a charity beside another on its own (no median, no peer, nothing filled in). The amount and the
// pick stay in the URL (src/lib/gift.ts).
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { lib, modelUrl, primaryOf } from "../lib/data";
import { useAssumptionValues, useResults } from "../lib/use-results";
import { editsFor, useEdits } from "../lib/edit-state";
import { useFigure, type Figure } from "../lib/metric";
import { charityOf, programsOf, wholeOf } from "../lib/whole";
import { DEFAULT_GIFT, parseGift, setCompare, setGift, useCompare, useGift, withGiftParam } from "../lib/gift";
import { giftText } from "../lib/story";
import { track, trackAmount } from "../lib/analytics";
import { usePageDistribution, withPageDistribution } from "../lib/live-distribution";
import { modelOf } from "./Headline";
import "./gift.css";

const UNIT = { daly: "years of healthy life", wellby: "WELLBYs", dollars: "of good" } as const;

/** A figure in healthy years per $1,000 as the total for `gift` dollars, in the reader's measure. Dollars
 * of good are per $1 (src/lib/metric.ts), the others per $1,000. */
export function giftFigure(fig: Figure, perThousand: number, gift: number): string {
  return fig.format(perThousand * (fig.metric.id === "dollars" ? gift : gift / 1000));
}

function Amount({ fig, gift, central, low, high }: { fig: Figure; gift: number; central: number; low: number; high: number }) {
  const show = (x: number) => giftFigure(fig, x, gift);
  if (!Number.isFinite(central)) return null;
  return (
    <>
      about <b>{show(central)} {UNIT[fig.metric.id]}</b>
      {Number.isFinite(low) && Number.isFinite(high) && low !== high && <> ({show(low)} to {show(high)})</>}
    </>
  );
}

export default function Gift({ id, bulk = false, whole = false }: { id: string; bulk?: boolean; whole?: boolean }) {
  const model = useMemo(() => modelOf(id, bulk), [id, bulk]);
  const programs = useMemo(() => (whole ? programsOf(lib.models.get(id)!) : undefined), [id, whole]);
  const av = useAssumptionValues();
  const urlEdits = useEdits();
  const fig = useFigure(lib, av);
  const gift = useGift();
  const compare = useCompare();
  const { results } = useResults();
  // The page's own simulation of the model, once the reader has changed something, as the bottom line
  // uses it (src/lib/live-distribution.ts).
  const page = usePageDistribution(model.id);
  // This page's own figure, as its bottom line shows it: the whole charity, every location (and on a
  // charity of several programmes, every programme) weighted by its money.
  const own = useMemo(() => {
    if (programs) return charityOf(programs, av, urlEdits);
    return wholeOf(model, av, editsFor(model, urlEdits, lib), withPageDistribution(lib, model.id, page));
  }, [programs, model, av, urlEdits, page]);

  const inputId = useId();
  // What's in the box while typing; undefined shows the amount itself.
  const [text, setText] = useState<string>();
  const shown = text ?? gift.toLocaleString("en-US", { maximumFractionDigits: 2 });
  const type = (t: string) => {
    setText(t);
    const v = parseGift(t);
    if (v === undefined) return;
    setGift(v);
    trackAmount(v);
  };

  // Every other charity on the rankings, by name, to pick from.
  const others = useMemo(
    () => results.filter((r) => r.charity.id !== model.charity).map((r) => ({ id: r.charity.id, name: r.charity.name })).sort((a, b) => a.name.localeCompare(b.name)),
    [results, model.charity],
  );
  const picked = compare && compare !== model.charity ? results.find((r) => r.charity.id === compare) : undefined;
  const [picking, setPicking] = useState(false);
  // A click before this island loaded (Base.astro marks it): open the picker now.
  const early = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (early.current?.hasAttribute("data-clicked")) setPicking(true);
  }, []);
  const listId = useId();
  const pickId = useId();
  const pick = (name: string, loose = false) => {
    const q = name.trim().toLowerCase();
    if (!q) return;
    const hit = others.find((o) => o.name.toLowerCase() === q) ?? (loose ? others.filter((o) => o.name.toLowerCase().includes(q))[0] : undefined);
    if (!hit) return;
    setCompare(hit.id);
    setPicking(false);
    track("compare_pick", { key: hit.id });
  };
  const href = (charity: string) => {
    const m = primaryOf(lib, charity);
    return m ? withGiftParam(modelUrl(lib, m), gift) : `/${charity}`;
  };

  return (
    <div className="gift">
      <p className="gift-line">
        <label htmlFor={inputId}>Your gift of</label>{" "}
        <span className={`gift-amount${gift !== DEFAULT_GIFT ? " changed" : ""}`}>
          <span aria-hidden="true">$</span>
          <input
            id={inputId}
            inputMode="decimal"
            autoComplete="off"
            spellCheck={false}
            value={shown}
            // As wide as the amount, so the box reads as part of the sentence.
            style={{ width: `${Math.max(3, shown.length) + 0.5}ch` }}
            aria-describedby={`${inputId}-what`}
            onChange={(e) => type(e.target.value)}
            onFocus={(e) => e.target.select()}
            onBlur={() => setText(undefined)}
            onKeyDown={(e) => { if (e.key === "Enter") (e.target as HTMLInputElement).blur(); }}
          />
        </span>
        <span id={`${inputId}-what`}>
           adds <Amount fig={fig} gift={gift} central={own.result} low={own.low} high={own.high} />, by our estimate.
        </span>
      </p>
      {picked ? (
        <p className="gift-compare">
          The same {giftText(gift)} to <a href={href(picked.charity.id)}>{picked.charity.name}</a> adds{" "}
          <Amount fig={fig} gift={gift} central={picked.central} low={picked.low} high={picked.high} />.{" "}
          <span className="gift-actions">
            <button type="button" className="link-button" onClick={() => setPicking(true)}>Change</button>
            <button type="button" className="link-button" onClick={() => setCompare(undefined)}>Remove</button>
          </span>
        </p>
      ) : null}
      {picking ? (
        <p className="gift-pick">
          <label htmlFor={pickId}>Compare with</label>{" "}
          <input
            id={pickId}
            type="search"
            list={listId}
            autoFocus
            autoComplete="off"
            placeholder="a charity's name"
            onChange={(e) => pick(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") pick((e.target as HTMLInputElement).value, true);
              if (e.key === "Escape") setPicking(false);
            }}
          />
          <datalist id={listId}>
            {others.map((o) => <option key={o.id} value={o.name} />)}
          </datalist>{" "}
          <button type="button" className="link-button" onClick={() => setPicking(false)}>Cancel</button>
        </p>
      ) : !picked ? (
        <p className="gift-pick">
          <button ref={early} type="button" className="link-button" data-early="" onClick={() => setPicking(true)}>Compare with another charity</button>
        </p>
      ) : null}
    </div>
  );
}
