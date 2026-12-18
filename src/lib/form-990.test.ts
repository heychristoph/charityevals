import { describe, expect, it } from "vitest";
import { lib } from "./data";
import { Charity } from "../engine/schema";
import { dollars, filingYear, moneyRows, share, unshout, type Form990 } from "./form-990";

const form: Form990 = {
  ein: "12-3456789",
  filer: "EXAMPLE CHARITY INC",
  tax_year: 2024,
  period_end: "2025-06-30",
  object_id: "202512345678901234",
  url: "https://projects.propublica.org/nonprofits/organizations/123456789/202512345678901234/full",
  xml: "https://apps.irs.gov/pub/epostcard/990/xml/2025/2025_TEOS_XML_11A.zip",
  total: 48_103_745,
  programme: 40_000_000,
  management: 5_103_745,
  fundraising: 3_000_000,
  top_pay: { name: "JANE MCDONALD", title: "PRESIDENT & CEO AS OF 7/1/2024", from_org: 200_000, from_related: 0, other: 15_000, total: 215_000 },
  retrieved: "2026-12-18",
};

describe("Form 990 figures", () => {
  it("says the filing's year as a reader would", () => {
    expect(filingYear({ period_end: "2024-12-31" })).toBe("2024");
    expect(filingYear({ period_end: "2025-06-30" })).toBe("the year to June 2025");
  });

  it("writes dollars as filed", () => {
    expect(dollars(989_075)).toBe("$989,075");
    expect(dollars(3_285_857_544)).toBe("$3,285,857,544");
  });

  it("writes shares in whole percents, small ones to two significant figures", () => {
    expect(share(91, 100)).toBe("91%");
    expect(share(989_075, 3_285_857_544)).toBe("0.03%");
    expect(share(0, 100)).toBe("0%");
  });

  it("puts titles filed in capitals into ordinary case, and leaves mixed case as filed", () => {
    expect(unshout("PRESIDENT & CEO AS OF 7/1/2024")).toBe("President & CEO as of 7/1/2024");
    expect(unshout("CERO THEN CEO")).toBe("CERO Then CEO");
    expect(unshout("Executive Director")).toBe("Executive Director");
  });

  it("lists spending, its three parts and the top executive's pay", () => {
    const rows = moneyRows(form);
    expect(rows.map((r) => r.label)).toEqual(["Total spending", "Programmes", "Management and general", "Fundraising", "Top executive's pay"]);
    expect(rows[4]).toMatchObject({ note: "President & CEO as of 7/1/2024", amount: "$215,000", share: "0.45%" });
    expect(moneyRows({ ...form, top_pay: undefined })).toHaveLength(4);
  });

  it("refuses a split that doesn't add up to the total", () => {
    const c = { id: "x", name: "X", cause: "meta" as const, form_990: form };
    expect(Charity.safeParse(c).success).toBe(true);
    expect(Charity.safeParse({ ...c, form_990: { ...form, fundraising: 1 } }).success).toBe(false);
  });

  it("every charity's filing figures add up and link the filing", () => {
    for (const c of lib.charities.values()) {
      const f = c.form_990;
      if (!f) continue;
      expect(f.programme + f.management + f.fundraising, c.id).toBe(f.total);
      expect(f.url, c.id).toContain(`/${f.ein.replace("-", "")}/${f.object_id}/`);
    }
  });
});
