import { describe, expect, it } from "vitest";
import { country } from "./country";

const ask = (cf?: { country?: string }) => {
  const r = new Request("https://charityevals.org/api/country");
  if (cf) Object.defineProperty(r, "cf", { value: cf });
  return country(r);
};

describe("/api/country", () => {
  it("answers Cloudflare's country, never cached", async () => {
    const r = ask({ country: "DE" });
    expect(await r.json()).toEqual({ country: "DE" });
    expect(r.headers.get("Cache-Control")).toBe("private, no-store");
  });

  it("answers null for unknown, Tor or a missing country", async () => {
    for (const cf of [{ country: "XX" }, { country: "T1" }, {}, undefined]) expect(await ask(cf).json()).toEqual({ country: null });
  });
});
