// The amount box on a charity's page (src/lib/gift.ts, src/components/Gift.tsx): the story's sentence
// at another amount says the same as at $1,000 for the numbers that don't grow with the money, and
// scales the ones that do; at $1,000 it is exactly the sentence the page has always shown.
import { describe, expect, it } from "vitest";
import { lib } from "./data";
import { assumptionValues } from "../engine/model";
import { formatYears } from "./format";
import { fillStory, giftValue, STORY_GIFT } from "./story";
import { parseGift } from "./gift";
import { charityOf, charitySentence, programsOf, wholeOf } from "./whole";

const av = assumptionValues(lib.assumptions);
const numbers = (t: string) => [...t.matchAll(/\{([^}]+)\}/g)].map((m) => m[1].split("|")[0].trim());

describe("the gift box", () => {
  it("reads amounts as typed or linked, and nothing else", () => {
    expect(parseGift("250")).toBe(250);
    expect(parseGift("$1,500")).toBe(1500);
    expect(parseGift(" 2500.505 ")).toBe(2500.51);
    for (const bad of ["", "0", "-5", "abc", "1e3", "12abc", "99999999999", null, undefined]) expect(parseGift(bad)).toBeUndefined();
  });

  it("rescales what the money buys and keeps what a result costs", () => {
    const values = { nets: 500, cost: 2600, deaths: 0.5, lives_per_1000: 0.2, p: 0.01 };
    const s = "$1,000 puts **{1000 * nets / cost} bed nets** over families. Every **{cost / deaths|$}** saves a life; **{result|y}** years; 1 in {cost / (1000 * p)}; every **{1000 / lives_per_1000|$}** saves a child.";
    expect(fillStory(s, values, 3, formatYears, 250)).toBe(
      "$250 puts **48 bed nets** over families. Every **$5,200** saves a life; **0.75** years; 1 in 1,000; every **$5,000** saves a child.",
    );
    expect(fillStory(s, values, 3, formatYears)).toBe(fillStory(s, values, 3, formatYears, STORY_GIFT));
    expect(fillStory(s, values, 3, formatYears)).toContain("$1,000 puts **190 bed nets**");
  });

  it("finds, in every model's story, numbers that either follow the gift or stay", () => {
    const odd: string[] = [];
    let grows = 0;
    for (const m of lib.models.values()) {
      if (!m.story || !m.output) continue;
      const w = wholeOf(m, av, {});
      for (const src of numbers(m.story.sentence)) {
        const at = giftValue(src, w.values, w.modelled);
        if (!Number.isFinite(at) || at === 0) continue;
        const r = giftValue(src, w.values, w.modelled, 3000) / at;
        // Grows with the money (×3), stays (×1: a cost per life, a share of a rate), or shrinks ("1 in …").
        if (Math.abs(r - 3) < 1e-9) grows++;
        if (![3, 1, 1 / 3].some((x) => Math.abs(r - x) < 1e-9 * x)) odd.push(`${m.id}: {${src}} ×${r}`);
      }
    }
    expect(odd).toEqual([]);
    // Most stories lead with what $1,000 does: those numbers must follow the box.
    expect(grows).toBeGreaterThan(300);
  });

  it("leaves every charity's sentence as it was at $1,000, and scales the programmes' at another amount", () => {
    let checked = 0;
    for (const c of lib.charities.values()) {
      const m = [...lib.models.values()].find((x) => x.charity === c.id && programsOf(x));
      const programs = m && programsOf(m);
      if (!programs) continue;
      const ch = charityOf(programs, av, {});
      const at1000 = charitySentence(ch);
      if (!at1000) continue;
      expect(charitySentence(ch, undefined, STORY_GIFT)).toBe(at1000);
      const at2000 = charitySentence(ch, undefined, 2000)!;
      if (at1000.includes("$1,000")) expect(at2000).toContain("$2,000");
      checked++;
    }
    expect(checked).toBeGreaterThan(5);
  });
});
