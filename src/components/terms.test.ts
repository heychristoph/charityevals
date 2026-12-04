// "How it's worked out" shows a formula that is one chain of named numbers one number a line (terms.ts),
// and only anything else as the formula plus a list of what it reads.
import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { lib } from "../lib/data";
import { assumptionValues, compute } from "../engine/model";
import { formulaText } from "../engine/derive";
import { flatTerms } from "./terms";
import { Node, type Ctx } from "./Working";

const lines = (f: string) => flatTerms(f)?.map((t) => `${t.op ?? "="} ${t.shift ? `1 ${t.shift} ` : ""}${t.ref.name}`);

describe("a formula's lines", () => {
  it("lays out products and sums of named numbers", () => {
    expect(lines("a * b / c")).toEqual(["= a", "× b", "÷ c"]);
    expect(lines("a + b - c")).toEqual(["= a", "+ b", "− c"]);
    expect(lines("sum(a, $b, @x.y)")).toEqual(["= a", "+ b", "+ x.y"]);
  });

  it("lays out the rest of a share, or one plus a rate, as one line of a product", () => {
    expect(lines("a * (1 - b) * c")).toEqual(["= a", "× 1 − b", "× c"]);
    expect(lines("(1 + $g) * a")).toEqual(["= 1 + g", "× a"]);
    expect(lines("a * b / (1 - c)")).toEqual(["= a", "× b", "÷ 1 − c"]);
  });

  it("leaves anything else as a formula", () => {
    for (const f of ["a", "1 - a", "a * 1000", "a * b + c", "a / (b * c)", "a - (b - c)", "a + (1 - b)", "a * (2 - b)", "a ^ b", "max(a, b)", "a * #other", "sum(a, b * c)"])
      expect(lines(f), f).toBeUndefined();
  });
});

describe("on a page", () => {
  const m = lib.models.get("ai-farm-observatory-charityevals")!;
  const av = assumptionValues(lib.assumptions);
  const values = compute(lib, m, av);
  const ctx: Ctx = { model: m, values, av, open: new Set(), toggle: () => {}, conversion: { value: "", label: "", factors: [] } };
  const html = (id: string) => renderToStaticMarkup(createElement(Node, { ctx, at: `r:${id}`, path: "s0" }));

  it("shows route B one number a line, its 1 − route A share on one line, like route A", () => {
    const out = html("better_work_money");
    expect(out).toContain('class="wk-factors wk-terms"');
    expect(out).not.toContain("wk-legend");
    const rest = Math.round((1 - values.share_changed) * 100);
    expect(out).toMatch(new RegExp(`>${rest}%</button> <span class="wk-src">1 − <span class="num">${Math.round(values.share_changed * 100)}%</span> `));
  });

  it("every model's chains of named numbers are laid out one a line", () => {
    const ref = "[$@]?[a-z][a-z0-9_.]*", fac = `(${ref}|\\(1 [-+] ${ref}\\))`;
    const chain = new RegExp(`^${fac}( [*/] ${fac})+$|^${ref}( [-+] ${ref})+$`);
    const missed: string[] = [];
    for (const x of lib.models.values())
      for (const r of x.rows) {
        const f = r.node && formulaText(r.node);
        if (f && chain.test(f) && !flatTerms(f)) missed.push(`${x.id} ${r.id}: ${f}`);
      }
    expect(missed).toEqual([]);
  });
});
