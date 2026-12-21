// Guards for DESIGN.md's Title, No Eyebrow and Sentence Case rules.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { HUB_WORDS } from "./hub-i18n";

const files = (dir: string): string[] =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? files(p) : /\.(astro|tsx|css)$/.test(p) ? [p] : [];
  });
const src = files("src").map((p) => ({ p, text: readFileSync(p, "utf8") }));
const words = (t: string) => t.trim().split(/\s+/).length;
// The home page's question title predates the rule and is the founder's call.
const OLD = new Set(["Which charities do the most good per dollar, on your assumptions?"]);

describe("design rules", () => {
  it("no uppercase, small caps or eyebrows", () => {
    const bad = src
      .filter(({ text }) => /text-transform:\s*uppercase|small-caps|class(Name)?="[^"]*\b(kicker|eyebrow|overline)\b/.test(text))
      .map(({ p }) => p);
    expect(bad).toEqual([]);
  });

  it("static page titles are six words or fewer", () => {
    const titles = src.flatMap(({ p, text }) =>
      [...text.matchAll(/<h1[^>]*>([^<{]+)<\/h1>|const title = "([^"]+)"/g)].map((m) => ({ p, t: (m[1] ?? m[2]).trim() })),
    );
    expect(titles.filter(({ t }) => !OLD.has(t) && words(t) > 6)).toEqual([]);
  });

  it("no statistics terms above a page's first section heading (PRODUCT.md, Reader First Rule)", () => {
    const pages = src.filter(({ p }) => p.startsWith(join("src", "pages")) && p.endsWith(".astro"));
    const bad = pages.filter(({ text }) => {
      const body = text.replace(/^---[\s\S]*?\n---/, "");
      const top = body.slice(0, body.search(/<h2|<section/) >>> 0 || body.length);
      return /correlat|ρ|spearman|bootstrap|log scale|regression|significan|p-value|confidence interval/i.test(top.replace(/<!--[\s\S]*?-->/g, ""));
    });
    expect(bad.map(({ p }) => p)).toEqual([]);
  });

  it("hub titles are short and deks are one sentence", () => {
    for (const w of Object.values(HUB_WORDS)) {
      const p = { from: "aus Deutschland", name: "Germany" } as never;
      expect(words(w.title(p))).toBeLessThanOrEqual(6);
      expect(w.dek(12, p).split(/[.!?](\s|$)/).filter((s) => s.trim()).length).toBe(1);
    }
  });
});
