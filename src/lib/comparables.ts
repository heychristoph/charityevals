// Familiar comparisons for numbers people find hard to picture: exchange rates between units, moral
// weights, discount rates and small probabilities, restated in things people can imagine (a doubled
// income, hours of healthy life, "1 in 30"). They're computed from the visitor's current settings.
// Each stays in its slider's own terms, or in healthy years, the unit results are shown in.


const round = (x: number) => (x >= 100 ? Math.round(x).toLocaleString("en-US") : x >= 10 ? x.toFixed(0) : x >= 1 ? x.toFixed(1).replace(/\.0$/, "") : x.toPrecision(2));
const plural = (n: string, one: string, many: string) => (n === "1" ? one : many);

/** One doubled income-year in units of value: ln(2) times the value of raising ln(consumption) by 1. */
const doubling = (av: Record<string, number>) => Math.LN2 * (av.uov_per_ln_consumption ?? Math.LOG2E);



/** A plain-language reading of a shared assumption at value `v`, given the other current values. */
export function assumptionComparable(id: string, v: number, av: Record<string, number>): string | undefined {
  const d = doubling({ ...av, [id]: v });
  // One clause each, in the slider's own terms: a comparable translates a hard-to-picture number and
  // never brings in a second unit. Sliders whose value already reads plainly get none.
  switch (id) {
    case "uov_per_ln_consumption": {
      const months = (12 * d) / (av.uov_per_daly ?? 2);
      // Under a month (the default since the healthy-year rate was calibrated on life satisfaction): in days.
      if (months < 1) {
        const days = round((365 * d) / (av.uov_per_daly ?? 2));
        return `A doubled-income year counts as ${days} healthy ${plural(days, "day", "days")}.`;
      }
      return `A doubled-income year counts as ${round(months)} healthy ${plural(round(months), "month", "months")}.`;
    }
    case "discount_rate":
      return v <= 0 ? "Good done in 10 years counts in full." : `Good done in 10 years counts ${Math.round(100 / (1 + v) ** 10)}%.`;
    case "estimate_age_discount":
      return v <= 0 ? "A 10-year-old estimate counts in full." : `A 2-year-old estimate counts ${Math.round(100 / (1 + v) ** 2)}%, a 10-year-old one ${Math.round(100 / (1 + v) ** 10)}%.`;
    case "distance_discount":
      if (v <= 0) return "Every life counts the same wherever it is.";
      if (!av.home_country) return "Set where you live for this to apply.";
      return `A life elsewhere in your region counts ${Math.round(100 * (1 - v))}%, one further away ${Math.round(100 * (1 - v) ** 2)}%.`;
  }
  return undefined;
}

const PROBABILITY = /probab|chance|risk|likelihood|mortality|death rate|\bodds\b/i;

/** "about 1 in 32" for a small probability, when the row's label says it is one. */
export function oneIn(label: string, x: number): string | undefined {
  if (!PROBABILITY.test(label) || !(x > 0) || x >= 0.2) return undefined;
  const n = 1 / x;
  const shown = n >= 1000 ? Number(n.toPrecision(2)).toLocaleString("en-US") : n >= 100 ? (Math.round(n / 10) * 10).toString() : Math.round(n).toString();
  return `about 1 in ${shown}`;
}
