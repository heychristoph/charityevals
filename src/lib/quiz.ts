// The values quiz (Quiz.tsx): five questions, each setting one of the shared assumptions
// (assumptions/default.json) to one of a few values, then the value set nearest to the answers. No new
// assumption: every answer is a value the panel's slider could be set to, and most are the value one of the
// sets uses, so answering like a set lands on it. Kept free of React and the models, so the home page can
// open the quiz before the rankings' data has loaded.
import assumptions from "../../assumptions/default.json";
import { PRESETS } from "./assumption-state";

export type QuizOption = { id: string; label: string; value: number };
export type QuizQuestion = { id: string; assumption: string; prompt: string; note?: string; options: QuizOption[] };

/** The questions, in order. Each option's value is the assumption's own; its label says what that value
 * means in the question's terms, worked out from the value (see the comments). */
export const QUESTIONS: QuizQuestion[] = [
  {
    id: "chicken",
    assumption: "chicken_vs_person",
    prompt: "A chicken against a person: one person's suffering counts as much as how many chickens'?",
    note: "Other animals count against a chicken: a pig as 1.6 chickens, a fish as 0.2.",
    options: [
      // 1 ÷ 0.0051832 ≈ 193: the default, what shoppers' spending on cage-free eggs implies.
      { id: "190", label: "About 190: what shoppers pay for cage-free eggs implies", value: 0.0051832 },
      { id: "20", label: "20", value: 0.05 },
      // 1 ÷ 0.332 ≈ 3: Rethink Priorities' estimate, the Animal-focused set's.
      { id: "3", label: "3: Rethink Priorities' estimate", value: 0.332 },
      { id: "1", label: "1: a chicken's suffering counts like a person's", value: 1 },
    ],
  },
  {
    id: "future",
    assumption: "discount_rate",
    prompt: "Good done 30 years from now, against the same good done today, counts…",
    options: [
      // (1 − rate)^30: 0.92^30 ≈ 0.08, 0.96^30 ≈ 0.29 (the default), 0.986^30 ≈ 0.66 (Animal-focused),
      // 0.9982^30 ≈ 0.95 (Future-focused).
      { id: "tenth", label: "Much less: about a tenth as much", value: 0.08 },
      { id: "third", label: "Less: about a third as much", value: 0.04 },
      { id: "two-thirds", label: "A little less: about two thirds as much", value: 0.014 },
      { id: "same", label: "Almost the same", value: 0.0018 },
    ],
  },
  {
    id: "long-shot",
    assumption: "long_shot_value",
    prompt: "A 1-in-100 chance of 100 healthy years is worth, to you, how much for sure?",
    note: "Some charities are a gamble: a small chance of doing a lot of good.",
    options: [
      // The chance counts as p^(2 − log10 v) (src/engine/model.ts RISK_SETTING): at 10, 1/100 of 100 years
      // = 1 year; at 3 (the default), 0.01^1.52 × 100 ≈ 0.09 years ≈ a month; at 1, 0.01² × 100 = 0.01
      // years ≈ 4 days.
      { id: "average", label: "A healthy year: its odds times its payoff", value: 10 },
      { id: "month", label: "About a month: I'd rather have the sure thing", value: 3 },
      { id: "days", label: "A few days: long shots count for little", value: 1 },
    ],
  },
  {
    id: "unmeasured",
    assumption: "missing_data_discount",
    prompt: "A charity hasn't measured its results, but research on its kind of work suggests what they are. They count…",
    options: [
      { id: "full", label: "In full", value: 1 },
      { id: "half", label: "At half", value: 0.5 },
      // The Evidence-based set's value.
      { id: "hardly", label: "Hardly: about an eighth", value: 0.13 },
    ],
  },
  {
    id: "unborn",
    assumption: "never_started_weight",
    prompt: "Lives that may never start: generations a catastrophe would prevent, births averted. Do their good years count?",
    note: "The suffering in such lives always counts.",
    options: [
      { id: "none", label: "No: only lives that will happen count", value: 0 },
      { id: "half", label: "At half", value: 0.5 },
      { id: "full", label: "In full, like anyone's", value: 1 },
    ],
  },
];

const rows = new Map(assumptions.rows.map((r) => [r.id, r]));
const best = (id: string): number => {
  const v = rows.get(id)?.value as number | { best: number } | undefined;
  return typeof v === "object" && v ? v.best : (v ?? 0);
};

export type Answers = Record<string, string>;

/** The values the answers set, by assumption id (every question answered or not: unanswered ones are left out). */
export function valuesOf(answers: Answers): Record<string, number> {
  const out: Record<string, number> = {};
  for (const q of QUESTIONS) {
    const o = q.options.find((x) => x.id === answers[q.id]);
    if (o) out[q.assumption] = o.value;
  }
  return out;
}

/** The sets a result can name: the site's own values (every slider at its default) and every ready-made set. */
export const QUIZ_SETS: { id: string; label: string; about: string; values: Record<string, number> }[] = [
  { id: "default", label: "the site's own values", about: "Every value at the site's default, each with its source and reasons on the assumptions page.", values: {} },
  ...PRESETS,
];

export type QuizSet = (typeof QUIZ_SETS)[number];

/** How a set reads in a sentence: "the Animal-focused set", "the site's own values". */
export const setName = (s: Pick<QuizSet, "id" | "label">) => (s.id === "default" ? s.label : `the ${s.label} set`);

/** Where a value sits along a question's answers, 0 at the first and 1 at the last, linear between them
 * (so the distance between neighbouring answers is the same however far apart their values are). */
function position(q: QuizQuestion, v: number): number {
  const opts = [...q.options].sort((a, b) => a.value - b.value);
  const at = (i: number) => (q.options.length > 1 ? q.options.indexOf(opts[i]) / (q.options.length - 1) : 0);
  if (v <= opts[0].value) return at(0);
  for (let i = 1; i < opts.length; i++) {
    if (v <= opts[i].value) {
      const t = (v - opts[i - 1].value) / (opts[i].value - opts[i - 1].value);
      return at(i - 1) + t * (at(i) - at(i - 1));
    }
  }
  return at(opts.length - 1);
}

/** The set nearest to the answers: the least summed squared distance, question by question, between each
 * answer and the set's own value there. Only the five questions' values count, so a set that differs from
 * the site's own only elsewhere (Nature-focused) is never the nearest; a tie goes to the earlier set, the
 * site's own first. */
export function nearestSet(answers: Answers): QuizSet {
  const mine = valuesOf(answers);
  let pick = QUIZ_SETS[0];
  let least = Infinity;
  for (const s of QUIZ_SETS) {
    let d = 0;
    for (const q of QUESTIONS) {
      if (!(q.assumption in mine)) continue;
      const theirs = s.values[q.assumption] ?? best(q.assumption);
      d += (position(q, mine[q.assumption]) - position(q, theirs)) ** 2;
    }
    if (d < least - 1e-9) {
      least = d;
      pick = s;
    }
  }
  return pick;
}
