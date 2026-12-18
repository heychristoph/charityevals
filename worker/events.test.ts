import { describe, expect, it } from "vitest";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { BLOBS, EVENTS, embedView, toDataPoint, token } from "./events";
import { INTERACTIONS, queries } from "../scripts/analytics-weekly";

const blob = (p: ReturnType<typeof toDataPoint>, name: (typeof BLOBS)[number]) => p!.blobs[BLOBS.indexOf(name)];
const ID = "a1b2c3d4e5f6a7b8c9d0e1f2";

describe("analytics events", () => {
  it("drops unknown events and junk bodies", () => {
    expect(toDataPoint({ e: "nope" })).toBeUndefined();
    expect(toDataPoint(null)).toBeUndefined();
    expect(toDataPoint("page_view")).toBeUndefined();
  });

  it("keeps the path but not the query string, which holds the visitor's assumptions", () => {
    const p = toDataPoint({ e: "page_view", p: "/givedirectly?a.discount=0.04#flags" });
    expect(blob(p, "path")).toBe("/givedirectly");
  });

  it("sends no ids or country without consent", () => {
    const p = toDataPoint({ e: "donate_click", p: "/", ch: "givedirectly", v: ID, s: ID }, "NL");
    expect(blob(p, "tier")).toBe("anon");
    expect(blob(p, "visitor")).toBe("");
    expect(blob(p, "session")).toBe("");
    expect(blob(p, "country")).toBe("");
    expect(p!.indexes).toEqual(["anon:donate_click"]);
  });

  it("keeps the random ids and country with consent, and samples by session", () => {
    const p = toDataPoint({ e: "page_view", c: 1, p: "/", v: ID, s: ID, r: "news.ycombinator.com" }, "NL");
    expect(blob(p, "tier")).toBe("consent");
    expect(blob(p, "visitor")).toBe(ID);
    expect(blob(p, "country")).toBe("NL");
    expect(blob(p, "referrer")).toBe("news.ycombinator.com");
    expect(p!.indexes).toEqual([ID]);
  });

  it("rejects ids that aren't random tokens, and free text in any field", () => {
    const p = toDataPoint({ e: "assumption_change", c: 1, v: "jane@example.org", k: "discount rate; DROP", d: "higher", n: 0.04321 });
    expect(blob(p, "visitor")).toBe("");
    expect(blob(p, "key")).toBe("discountrateDROP");
    expect(p!.doubles).toEqual([0.043]);
    expect(token("hello world @x")).toBe("helloworldx");
  });

  it("accepts every event the page sends: a name missing here is dropped without a trace", () => {
    const files = (dir: string): string[] =>
      readdirSync(dir, { withFileTypes: true }).flatMap((d) => (d.isDirectory() ? files(join(dir, d.name)) : /\.(tsx?|astro)$/.test(d.name) ? [join(dir, d.name)] : []));
    const sent = new Set(files("src").flatMap((f) => [...readFileSync(f, "utf8").matchAll(/\btrack\("([a-z_]+)"/g)].map((m) => m[1])));
    expect(sent.size).toBeGreaterThan(5);
    expect([...sent].filter((e) => !(EVENTS as readonly string[]).includes(e))).toEqual([]);
  });

  it("keeps a listed campaign tag on page views, and nothing else", () => {
    expect(blob(toDataPoint({ e: "page_view", src: "Agent" }), "source")).toBe("agent");
    expect(blob(toDataPoint({ e: "page_view", src: "jane@example.org" }), "source")).toBe("other");
    expect(blob(toDataPoint({ e: "page_view" }), "source")).toBe("");
    expect(blob(toDataPoint({ e: "donate_click", src: "agent" }), "source")).toBe("");
    // The session that starts on "Accept" keeps where the visit came from.
    const start = toDataPoint({ e: "session_start", c: 1, s: ID, src: "agent", r: "example.org" });
    expect([blob(start, "source"), blob(start, "referrer")]).toEqual(["agent", "example.org"]);
  });

  it("only appends columns: the first eleven keep their places", () => {
    expect(BLOBS.slice(0, 11)).toEqual(["event", "path", "charity", "model", "tier", "visitor", "session", "key", "detail", "referrer", "country"]);
  });

  it("counts as engagement only events the Worker keeps, and the weekly queries read the source column", () => {
    expect(INTERACTIONS.filter((e) => !(EVENTS as readonly string[]).includes(e))).toEqual([]);
    const q = queries(new Date("2026-12-07T00:00:00Z"), new Date("2026-12-14T00:00:00Z"));
    expect(q.bySource).toContain(`blob${BLOBS.indexOf("source") + 1}`);
    expect(q.totals).toContain("toDateTime('2026-12-14 00:00:00')");
    // Every count is weighted by sampling, so the report's parts agree with its totals.
    for (const k of ["totals", "engaged", "bySource", "referrers", "donates", "events"] as const) expect(q[k]).toContain("_sample_interval");
  });

  it("keeps only a host name as the key of embed events, and never takes embed_view from a page", () => {
    expect(blob(toDataPoint({ e: "embed_engaged", k: "Blog.Example.org" }), "key")).toBe("blog.example.org");
    expect(blob(toDataPoint({ e: "embed_engaged", k: "https://blog.example.org/post?x=1" }), "key")).toBe("");
    expect(toDataPoint({ e: "embed_view", k: "example.org" })).toBeUndefined();
  });

  it("counts a card shown on another site by its host name only", () => {
    const p = embedView("/card/givedirectly.png", "https://www.example.org/our-partners?ref=1", "charityevals.org");
    expect(blob(p, "event")).toBe("embed_view");
    expect(blob(p, "charity")).toBe("givedirectly");
    expect(blob(p, "key")).toBe("www.example.org");
    expect(blob(p, "detail")).toBe("png");
    expect(blob(p, "tier")).toBe("anon");
    expect(p!.blobs).toHaveLength(BLOBS.length);
    expect(p!.blobs.join(" ")).not.toContain("our-partners");
    // Not counted: no Referer, our own pages, anything but a card.
    expect(embedView("/card/givedirectly.png", null, "charityevals.org")).toBeUndefined();
    expect(embedView("/card/givedirectly.png", "https://www.charityevals.org/givedirectly", "charityevals.org")).toBeUndefined();
    expect(embedView("/card/../og.png", "https://example.org/", "charityevals.org")).toBeUndefined();
    expect(embedView("/card/givedirectly.png", "not a url", "charityevals.org")).toBeUndefined();
  });

  it("has at most 20 blobs", () => {
    expect(BLOBS.length).toBeLessThanOrEqual(20);
  });
});
