import { describe, expect, it, vi } from "vitest";
vi.stubGlobal("__REPO_ROOT__", process.cwd());
import { lib, primaryOf } from "./data";
import { cardIds, cardOf, embedSnippet, fromGiveWell } from "./card";
import { cardSvg, measure, wrap } from "./card-image";

describe("charity cards", () => {
  const ids = cardIds();

  it("leave out figures built on GiveWell's work, net harms and ideas", () => {
    expect(ids.length).toBeGreaterThan(100);
    for (const id of ids) {
      const main = primaryOf(lib, id)!;
      expect(fromGiveWell(main), id).toBe(false);
      expect(main.theoretical, id).toBeFalsy();
      expect(cardOf(id)!.central, id).toBeGreaterThan(0);
    }
    const givewell = [...lib.charities.keys()].filter((id) => primaryOf(lib, id)?.owner === "givewell");
    expect(givewell.length).toBeGreaterThan(0);
    expect(givewell.filter((id) => cardOf(id))).toEqual([]);
    expect(cardOf("redwood-research")).toBeUndefined();
  });

  it("never claim more than an estimate", () => {
    for (const id of ids) {
      const c = cardOf(id)!;
      // The card's own words. The sentence is the page's ("with giving pledges on top", "moves one dollar
      // to its recommended charities"), about the charity's work, not a verdict on it.
      expect(`${c.range} ${c.credit} ${c.address}`, id).not.toMatch(/\b(rated|recommended|best|top|median)\b/i);
      expect(c.credit, id).toMatch(/^charityevals estimate/);
      expect(c.address).toBe(`open model · charityevals.org/${id}`);
    }
  });

  it("give a plain link and image: no script, no nofollow, the brand as the only text", () => {
    const s = embedSnippet("givedirectly");
    expect(s).toBe('<a href="https://charityevals.org/givedirectly?src=embed"><img src="https://charityevals.org/card/givedirectly.png" width="600" height="315" alt="charityevals"></a>');
    expect(s).not.toMatch(/script|nofollow|rel=/);
  });

  it("draw every glyph as a path, each outline once", () => {
    const svg = cardSvg(cardOf(ids[0])!);
    expect(svg).not.toMatch(/<text|font-family/);
    expect(svg).toMatch(/<defs><path id="g0"/);
  });
});

describe("card text layout", () => {
  it("wraps at the width, bold runs in their own weight", () => {
    const lines = wrap("Every **$1.3M** spent on its tests of what AI systems can do keeps **one person** from dying", 36, 600);
    expect(lines.length).toBeGreaterThan(1);
    for (const line of lines) {
      const last = line.at(-1)!;
      expect(last.x + measure(last.text, 36, last.weight)).toBeLessThanOrEqual(600);
    }
    expect(lines.flat().find((p) => p.text === "$1.3M")!.weight).toBe(600);
  });

  it("sets powers of ten small, with glyphs the font has", () => {
    expect(measure("10⁻⁴", 30)).toBeLessThan(measure("10-4", 30));
  });
});

it("no card where the figure reads a GiveWell model live", () => {
  // One for the World's own model reads #givewell:against-malaria-foundation without extending it.
  expect(cardOf("one-for-the-world")).toBeUndefined();
});
