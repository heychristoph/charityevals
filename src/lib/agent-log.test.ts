import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { SentLog, sentLog } from "./agent-log";

const entry = { date: "2027-01-05", charity: "givedirectly", kind: "notice", url: "https://charityevals.org/givedirectly" };

describe("the agent's sent log (agent/sent.json)", () => {
  it("is valid, and every charity in it has a page", () => {
    const log = SentLog.parse(JSON.parse(readFileSync("agent/sent.json", "utf8")));
    for (const e of log) expect(existsSync(`charities/${e.charity}.json`), e.charity).toBe(true);
  });

  it("takes the day, charity, kind and page, newest first", () => {
    const older = { ...entry, date: "2027-01-02", kind: "reply" };
    expect(sentLog([older, entry]).map((e) => e.date)).toEqual(["2027-01-05", "2027-01-02"]);
    expect(sentLog([])).toEqual([]);
  });

  it("refuses message text, addresses and other fields, and a page that isn't the charity's", () => {
    expect(() => sentLog([{ ...entry, to: "info@givedirectly.org" }])).toThrow();
    expect(() => sentLog([{ ...entry, body: "Hello" }])).toThrow();
    expect(() => sentLog([{ ...entry, kind: "newsletter" }])).toThrow();
    expect(() => sentLog([{ ...entry, url: "https://charityevals.org/against-malaria-foundation" }])).toThrow();
    expect(() => sentLog([{ ...entry, url: "https://example.org/givedirectly" }])).toThrow();
    expect(() => sentLog([{ ...entry, url: "https://charityevals.org/givedirectly?to=info@givedirectly.org" }])).toThrow();
    expect(() => sentLog([{ ...entry, date: "5 January 2027" }])).toThrow();
  });
});
