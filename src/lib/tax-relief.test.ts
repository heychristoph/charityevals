// Each country's arithmetic, with the tax authority's own worked examples where its page gives one.
import { describe, expect, test } from "vitest";
import { TAX_RULES, taxRule } from "./tax-relief";
import { hubs } from "./give-hubs";

describe("tax relief rules", () => {
  test("every rule is for a country with a hub, with sources on the authority's own site and a check date", () => {
    const hubCodes = new Set(hubs.map((h) => h.code));
    for (const [code, r] of Object.entries(TAX_RULES)) {
      expect(r.country).toBe(code);
      expect(hubCodes.has(code), code).toBe(true);
      expect(r.sources.length).toBeGreaterThan(0);
      for (const s of r.sources) expect(s.url).toMatch(/^https:\/\//);
      expect(r.checked).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(r.rule.length).toBeGreaterThan(20);
    }
  });

  test("a country without a checked rule has none", () => {
    expect(taxRule("AU")).toBeUndefined();
    expect(taxRule("CH")).toBeUndefined();
  });

  test("UK: HS342's example, £100 grossed up to £125; £25 back at 40%, £31.25 at 45%", () => {
    const uk = TAX_RULES.GB;
    expect(uk.compute({ amount: 100, rate: 0.2 })).toMatchObject({ toCharity: 125, relief: 0, cost: 100 });
    expect(uk.compute({ amount: 100, rate: 0.4 })).toMatchObject({ toCharity: 125, relief: 25, cost: 75 });
    expect(uk.compute({ amount: 100, rate: 0.45 })).toMatchObject({ toCharity: 125, relief: 31.25, cost: 68.75 });
    expect(uk.compute({ amount: 100, rate: 0 })).toMatchObject({ toCharity: 100, relief: 0 });
  });

  test("US: the standard deduction counts up to $1,000 ($2,000 joint); itemizing has the 0.5% floor and 60% cap", () => {
    const us = TAX_RULES.US;
    expect(us.compute({ amount: 500, rate: 0.22, option: "standard-single" })).toMatchObject({ relief: 110, cost: 390 });
    expect(us.compute({ amount: 5000, rate: 0.22, option: "standard-single" })).toMatchObject({ relief: 220, counted: 1000 });
    expect(us.compute({ amount: 5000, rate: 0.22, option: "standard-joint" })).toMatchObject({ relief: 440, counted: 2000 });
    // AGI $100,000: the first $500 doesn't count.
    expect(us.compute({ amount: 5000, rate: 0.24, income: 100_000, option: "itemize" })).toMatchObject({ relief: 1080, counted: 4500 });
    // A gift under the floor gets nothing.
    expect(us.compute({ amount: 300, rate: 0.24, income: 100_000, option: "itemize" }).relief).toBe(0);
    // 60% of AGI $10,000 is $6,000, less the $50 floor.
    expect(us.compute({ amount: 8000, rate: 0.1, income: 10_000, option: "itemize" })).toMatchObject({ counted: 5950, relief: 595 });
    // The 37% bracket: itemized deductions cut by 5.4% (Pub. 505 worksheet 2-6), so about 35 cents a dollar.
    expect(us.compute({ amount: 10_000, rate: 0.37, option: "itemize" }).relief).toBeCloseTo(3500.2, 1);
  });

  test("Canada: 14% on the first $200, 29% above, 33% from income over $258,482", () => {
    const ca = TAX_RULES.CA;
    expect(ca.compute({ amount: 500 })).toMatchObject({ relief: 115, cost: 385 });
    expect(ca.compute({ amount: 150 })).toMatchObject({ relief: 21 });
    // $10,000 of gifts on $263,482 of taxable income: $5,000 of the rest at 33%.
    expect(ca.compute({ amount: 10_000, income: 263_482 }).relief).toBeCloseTo(28 + 4800 * 0.29 + 5000 * 0.33, 2);
    // The 75% cap is on net income, which the calculator doesn't ask for: taxable income doesn't cap the gift.
    expect(ca.compute({ amount: 40_000, income: 40_000 }).counted).toBeUndefined();
  });

  test("Netherlands: the Belastingdienst's example, drempelinkomen €35,000 and a €500 gift deducts €150", () => {
    const nl = TAX_RULES.NL;
    const r = nl.compute({ amount: 500, income: 35_000, rate: 0.3575 });
    expect(r.counted).toBe(150);
    expect(r.relief).toBe(53.63);
    // The cap: 10% of €35,000.
    expect(nl.compute({ amount: 5000, income: 35_000, rate: 0.3575 })).toMatchObject({ counted: 3500, relief: 1251.25 });
    // The minimum threshold is €60.
    expect(nl.compute({ amount: 100, income: 1000, rate: 0.3575 }).counted).toBe(40);
    // A periodic gift counts in full; an ordinary one needs the income.
    expect(nl.compute({ amount: 500, rate: 0.3756, option: "periodic" }).relief).toBeCloseTo(187.8, 2);
    expect(nl.compute({ amount: 500, rate: 0.3756 })).toMatchObject({ relief: 0, flags: [{ kind: "income" }] });
  });

  test("Germany and Austria: the marginal rate on gifts up to 20% / 10% of the Gesamtbetrag der Einkünfte", () => {
    expect(TAX_RULES.DE.compute({ amount: 1000, rate: 0.42 })).toMatchObject({ relief: 420, cost: 580 });
    expect(TAX_RULES.DE.compute({ amount: 1000, rate: 0.3, income: 4000 })).toMatchObject({ counted: 800, relief: 240 });
    expect(TAX_RULES.AT.compute({ amount: 6000, rate: 0.4, income: 50_000 })).toMatchObject({ counted: 5000, relief: 2000 });
  });

  test("France: 66% of the gift, within 20% of revenu imposable", () => {
    expect(TAX_RULES.FR.compute({ amount: 100 })).toMatchObject({ relief: 66, cost: 34 });
    expect(TAX_RULES.FR.compute({ amount: 10_000, income: 20_000 })).toMatchObject({ counted: 4000, relief: 2640 });
  });

  test("New Zealand: a third, up to taxable income; nothing at $5 or less", () => {
    expect(TAX_RULES.NZ.compute({ amount: 300 })).toMatchObject({ relief: 100, cost: 200 });
    expect(TAX_RULES.NZ.compute({ amount: 5 }).relief).toBe(0);
    expect(TAX_RULES.NZ.compute({ amount: 3000, income: 1500 })).toMatchObject({ counted: 1500, relief: 500 });
  });

  test("Ireland: Revenue's example, €250 grossed up to €362.32, a €112.32 refund to the charity", () => {
    expect(TAX_RULES.IE.compute({ amount: 250 })).toMatchObject({ cost: 250, relief: 0, toCharity: 362.32 });
    expect(TAX_RULES.IE.compute({ amount: 200 })).toMatchObject({ toCharity: 200, flags: [{ kind: "minimum", at: 250 }] });
  });

  test("Spain: the AEAT example, €1,000 to an entity for the first time deducts €500", () => {
    expect(TAX_RULES.ES.compute({ amount: 1000 })).toMatchObject({ relief: 500, cost: 500 });
    expect(TAX_RULES.ES.compute({ amount: 1000, option: "repeat" }).relief).toBe(537.5);
    expect(TAX_RULES.ES.compute({ amount: 1000, income: 5000 })).toMatchObject({ counted: 500, relief: 300 });
  });

  test("Norway, Denmark and Sweden: flat rates with caps and minimums", () => {
    expect(TAX_RULES.NO.compute({ amount: 30_000 })).toMatchObject({ counted: 25_000, relief: 5500 });
    expect(TAX_RULES.NO.compute({ amount: 400 }).relief).toBe(0);
    // Skattestyrelsen: a gift of DKK 100 saves about DKK 26.
    expect(TAX_RULES.DK.compute({ amount: 100 }).relief).toBe(26);
    expect(TAX_RULES.DK.compute({ amount: 25_000 }).relief).toBe(5200);
    // Skatteverket: at most SEK 3,000, for gifts of SEK 12,000; nothing under SEK 2,000 in the year.
    expect(TAX_RULES.SE.compute({ amount: 15_000 }).relief).toBe(3000);
    expect(TAX_RULES.SE.compute({ amount: 1800 }).relief).toBe(0);
    expect(TAX_RULES.SE.compute({ amount: 2000 }).relief).toBe(500);
  });
  test("an income of 0 caps the gift at nothing, unlike a blank income", () => {
    expect(TAX_RULES.FR.compute({ amount: 500, income: 0 }).relief).toBe(0);
    expect(TAX_RULES.FR.compute({ amount: 500 }).relief).toBe(330);
    expect(TAX_RULES.DE.compute({ amount: 500, rate: 0.42, income: 0 }).relief).toBe(0);
    expect(TAX_RULES.DE.compute({ amount: 500, rate: 0.3, income: -10_000 }).relief).toBe(0);
    expect(TAX_RULES.US.compute({ amount: 500, option: "itemize", income: -10_000 }).relief).toBe(0);
  });
});
