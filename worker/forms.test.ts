import { describe, expect, it } from "vitest";
import { FORM_PAGE, kindOf, message, validate } from "./forms";

const form = (f: Record<string, string>) => {
  const d = new FormData();
  for (const [k, v] of Object.entries(f)) d.set(k, v);
  return d;
};

describe("forms", () => {
  it("reads a form with no kind as a suggestion, as before kinds existed", () => {
    expect(kindOf(form({ charity: "Oxfam" }))).toBe("suggestion");
    expect(kindOf(form({ kind: "anything", charity: "Oxfam" }))).toBe("suggestion");
    const { fields } = validate(form({ charity: "Oxfam" }));
    expect(fields).toEqual({ kind: "suggestion", charity: "Oxfam", website: "", why: "", email: "" });
    expect(message(fields!).subject).toBe("Charity suggestion: Oxfam");
    expect(FORM_PAGE.suggestion).toBe("/suggest");
  });

  it("takes a correction for a charity id with a note, and words its email", () => {
    const { fields } = validate(form({ kind: "correction", charity: "givedirectly", why: "The 2025 programme spending is $1.2m higher.", website: "https://example.org/report.pdf" }));
    expect(fields?.kind).toBe("correction");
    const m = message(fields!);
    expect(m.subject).toBe("Correction: givedirectly");
    expect(m.lines[0]).toBe("Charity: givedirectly (https://charityevals.org/givedirectly)");
    expect(m.lines).toContain("Source: https://example.org/report.pdf");
    expect(FORM_PAGE.correction).toBe("/for-charities");
  });

  it("refuses a correction without a charity id or a note", () => {
    expect(validate(form({ kind: "correction", charity: "", why: "Something is wrong here." })).error).toMatch(/pick the charity/);
    expect(validate(form({ kind: "correction", charity: "Give Directly!", why: "Something is wrong here." })).error).toMatch(/pick the charity/);
    expect(validate(form({ kind: "correction", charity: "givedirectly", why: "" })).error).toMatch(/what is wrong/);
    expect(validate(form({ kind: "correction", charity: "givedirectly", why: "x".repeat(20), website: "example.org" })).error).toMatch(/source/);
  });

  it("treats the honeypot and an instant fill as spam, for both kinds", () => {
    expect(validate(form({ kind: "correction", charity: "givedirectly", why: "x".repeat(20), company_url: "x" })).spam).toBe(true);
    expect(validate(form({ charity: "Oxfam", started: "1000" }), 2000).spam).toBe(true);
    expect(validate(form({ charity: "Oxfam", started: "1000" }), 10_000).fields).toBeDefined();
  });
});
