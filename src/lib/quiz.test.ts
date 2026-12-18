import { describe, expect, it } from "vitest";
import assumptions from "../../assumptions/default.json";
import { QUESTIONS, QUIZ_SETS, nearestSet, valuesOf } from "./quiz";
import { sanitize } from "./assumption-state";

const rows = new Map(assumptions.rows.map((r) => [r.id, r]));
const best = (id: string) => {
  const v = rows.get(id)!.value as number | { best: number };
  return typeof v === "object" ? v.best : v;
};
/** The answer to each question that gives this set's own value there (the default where it sets none). */
const answersLike = (values: Record<string, number>) =>
  Object.fromEntries(QUESTIONS.map((q) => [q.id, q.options.find((o) => Math.abs(o.value - (values[q.assumption] ?? best(q.assumption))) < 1e-9)?.id ?? ""]));

describe("the values quiz", () => {
  it("sets only shared assumptions a reader can set, to values a link can carry", () => {
    for (const q of QUESTIONS) {
      const r = rows.get(q.assumption);
      expect(r, q.assumption).toBeDefined();
      expect((r as { fixed?: boolean }).fixed).toBeFalsy();
      for (const o of q.options) {
        const kept = sanitize({ [q.assumption]: o.value });
        // Kept, or dropped only because it is the default.
        expect(kept[q.assumption] ?? best(q.assumption)).toBeCloseTo(o.value, 12);
      }
    }
  });

  it("offers the default as one answer to every question, so the site's own values can be answered", () => {
    for (const q of QUESTIONS) expect(q.options.some((o) => Math.abs(o.value - best(q.assumption)) < 1e-9), q.id).toBe(true);
    expect(nearestSet(answersLike({})).id).toBe("default");
  });

  it("names a set when answered like it", () => {
    // Nature-focused differs from the site's own values only in questions the quiz doesn't ask.
    for (const s of QUIZ_SETS.filter((x) => x.id !== "nature-focused")) {
      const a = answersLike(s.values);
      if (Object.values(a).some((x) => !x)) continue;
      expect(nearestSet(a).id, s.id).toBe(s.id);
    }
    expect(nearestSet(answersLike({ chicken_vs_person: 0.332, discount_rate: 0.014 })).id).toBe("animal-focused");
    expect(nearestSet(answersLike({ missing_data_discount: 0.13, long_shot_value: 10 })).id).toBe("evidence-first");
    expect(nearestSet(answersLike({ never_started_weight: 1, long_shot_value: 10, discount_rate: 0.0018 })).id).toBe("longtermist");
  });

  it("picks the nearest set for answers no set gives", () => {
    // A chicken counts like a person, everything else at the default: nearer animal-focused than the default.
    expect(nearestSet(answersLike({ chicken_vs_person: 1, discount_rate: 0.014 })).id).toBe("animal-focused");
    expect(nearestSet(answersLike({ long_shot_value: 10, never_started_weight: 0.5 })).id).toBe("hits-based");
  });

  it("turns answers into values by assumption id, leaving unanswered questions out", () => {
    expect(valuesOf({ chicken: "3", future: "same" })).toEqual({ chicken_vs_person: 0.332, discount_rate: 0.0018 });
    expect(valuesOf({ chicken: "nope" })).toEqual({});
  });
});
