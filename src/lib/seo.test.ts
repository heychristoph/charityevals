import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import { SITE_NAME, siteSchema } from "./seo";

describe("siteSchema", () => {
  const [website, org] = siteSchema() as Record<string, any>[];

  it("names the site and the names people also write it by", () => {
    expect(website["@type"]).toBe("WebSite");
    expect(website.name).toBe(SITE_NAME);
    expect(website.alternateName).toEqual(["charityevals.org", "Charity Evals"]);
    expect(org.alternateName).toEqual(website.alternateName);
  });

  it("gives the organisation a square raster logo of at least 112 px that the site serves", () => {
    expect(org.logo.width).toBe(org.logo.height);
    expect(org.logo.width).toBeGreaterThanOrEqual(112);
    expect(org.logo.url).toMatch(/^https:\/\/charityevals\.org\/.+\.png$/);
    expect(existsSync(`public${new URL(org.logo.url).pathname}`)).toBe(true);
  });

  it("lists only profiles the site controls", () => {
    expect(org.sameAs).toContain("https://github.com/heychristoph/charityevals");
    for (const u of org.sameAs) expect(u).toMatch(/^https:\/\//);
  });
});
