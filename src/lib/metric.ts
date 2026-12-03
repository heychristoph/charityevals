// The measure the site's figures are shown in. Every model's result is computed once, in years of
// healthy life per $1,000; the other measures are that figure times one factor, the same for every
// charity, so the order never changes. The factors read the shared sliders and facts, so a measure moves
// with them as the figures do (docs/normalization.md 2.7).
import { useMemo, useSyncExternalStore } from "react";
import { conversionLookup, headlineConversion, type Library } from "../engine/model";
import { evaluate } from "../engine/expr";
import { formatYears } from "./format";
import { editQuery } from "./query";

export type MetricId = "daly" | "dollars" | "wellby";

export type Metric = {
  id: MetricId;
  /** In the picker. */
  label: string;
  /** Above the rankings. */
  unit: string;
  /** The definition behind the info icon. */
  about: string;
  prefix?: string;
  suffix?: string;
  /** Figures in this measure per healthy year per $1,000, at assumption values `av`. */
  factor: (lib: Library, av: Record<string, number>) => number;
};

/** Whose dollar a dollar of good is: someone earning this much a year (USD), Coefficient Giving's
 * reference for its own unit. */
export const REFERENCE_INCOME = 50000;

export const METRICS: Metric[] = [
  {
    id: "daly",
    label: "Healthy years",
    unit: "Healthy years per $1,000",
    about: "One person living one more year in full health, what researchers call a DALY. Preventing a death or an illness adds these years; so does lifting a family out of poverty or sparing animals from suffering, converted at exchange rates you can change.",
    factor: () => 1,
  },
  {
    id: "dollars",
    label: "Dollars of good",
    unit: "Dollars of good per $1",
    about: `What your dollar does, counted in dollars given to someone earning $${REFERENCE_INCOME.toLocaleString("en-US")} a year: $2,000 of good means your $1 does as much as $2,000 would for them. A dollar counts for less the more someone has, on the same income scale as every model here.`,
    prefix: "$",
    // Healthy years per $1 in units of value, over what $1 is worth to someone at the reference income
    // (a doubled income is $uov_per_ln_consumption units of value, so $1 is that ÷ the income).
    factor: (_lib, av) => (av.uov_per_daly / 1000) / (av.uov_per_ln_consumption / REFERENCE_INCOME),
  },
  {
    id: "wellby",
    label: "WELLBYs",
    unit: "WELLBYs per $1,000",
    about: "One point more life satisfaction, on a scale of 0 to 10, for one person for a year. Healthy years become WELLBYs at the rate you set under Your values.",
    // The same conversion every wellbeing model's headline uses (assumptions units.wellby): a WELLBY per
    // dollar is this many healthy years per $1,000, so healthy years per $1,000 are this many WELLBYs.
    factor: (lib, av) => 1000 / evaluate(headlineConversion(lib, "wellby")!, conversionLookup(lib, av)),
  },
];

const KEY = "charityevals:metric";
/** The reader's own choice (the link's `m`, or stored), if they made one; else a page's default shows. */
let chosen: MetricId | undefined;
/** What this page shows without a choice (useMetricId's `fallback`), in the browser. */
let pageFallback: MetricId = "daly";
let loaded = false;
const listeners = new Set<() => void>();
const isMetric = (x: unknown): x is MetricId => METRICS.some((m) => m.id === x);

function ensureLoaded() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  const fromUrl = new URLSearchParams(window.location.search).get("m");
  let stored: string | null = null;
  try {
    stored = localStorage.getItem(KEY);
  } catch {
    /* private mode */
  }
  chosen = isMetric(fromUrl) ? fromUrl : isMetric(stored) ? stored : undefined;
}

export function setMetric(id: MetricId) {
  ensureLoaded();
  chosen = id;
  try {
    localStorage.setItem(KEY, id);
  } catch {
    /* private mode: the URL still carries it */
  }
  // The link carries the choice unless it is what the page shows without one, so a copied link opens
  // in the measure picked (Healthy years on the animal welfare page needs m=daly).
  history.replaceState(history.state, "", editQuery(window.location.href, (k) => k === "m", id === pageFallback ? [] : [["m", id]]));
  listeners.forEach((l) => l());
}

/** The measure shown: the reader's choice, else the page's default (`fallback`: the animal welfare page
 * shows dollars of good, as every charity there is under a tenth of a healthy year per $1,000). */
export function useMetricId(fallback: MetricId = "daly"): MetricId {
  if (typeof window !== "undefined" && fallback !== "daly") pageFallback = fallback;
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => (ensureLoaded(), chosen ?? fallback),
    () => fallback,
  );
}

export type Figure = {
  metric: Metric;
  /** Figures per healthy year per $1,000. */
  factor: number;
  /** A figure in healthy years per $1,000, in the chosen measure. */
  format: (healthyYearsPer1000: number) => string;
};

export function figureIn(metric: Metric, factor: number): Figure {
  return {
    metric,
    factor,
    format: (x) => {
      const s = formatYears(x * factor);
      if (s === "—") return s;
      // "<0.1" and "> −0.1": the unit's prefix goes on the number ("<$0.1", "> −$0.1").
      const bound = s.match(/^([<>] ?)(−?)(.*)$/);
      if (bound) return `${bound[1]}${bound[2]}${metric.prefix ?? ""}${bound[3]}${metric.suffix ?? ""}`;
      // The sign before the prefix: −$0.5, not $−0.5.
      const neg = s.startsWith("−");
      return `${neg ? "−" : ""}${metric.prefix ?? ""}${neg ? s.slice(1) : s}${metric.suffix ?? ""}`;
    },
  };
}

/** The chosen measure at the reader's values. */
export function useFigure(lib: Library, av: Record<string, number>, fallback?: MetricId): Figure {
  const id = useMetricId(fallback);
  return useMemo(() => {
    const metric = METRICS.find((m) => m.id === id)!;
    return figureIn(metric, metric.factor(lib, av));
  }, [id, lib, av]);
}
