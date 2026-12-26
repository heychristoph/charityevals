import { describe, expect, it } from "vitest";
import { nearest, normalize, oneEdit, search, shortForms, type SearchEntry } from "./search";

const e = (id: string, name: string, cause = "Global health"): SearchEntry => ({ id, name, aka: shortForms(name), cause });
const index = [
  e("against-malaria-foundation", "Against Malaria Foundation"),
  e("helen-keller-intl", "Helen Keller Intl"),
  e("givedirectly", "GiveDirectly"),
  e("give-well", "GiveWell", "Effective giving"),
  e("allfed", "ALLFED (Alliance to Feed the Earth in Disasters)", "Catastrophic risk"),
  e("the-humane-league", "The Humane League", "Animal welfare"),
  e("malaria-consortium", "Malaria Consortium"),
];
const ids = (q: string) => search(index, q).map((x) => x.id);

describe("charity search", () => {
  it("normalizes case, accents and punctuation", () => {
    expect(normalize("Médecins Sans Frontières!")).toBe("medecins sans frontieres");
  });

  it("makes short forms", () => {
    expect(shortForms("Against Malaria Foundation")).toContain("amf");
    expect(shortForms("ALLFED (Alliance to Feed the Earth in Disasters)")).toEqual(expect.arrayContaining(["ALLFED", "afed"]));
  });

  it("finds by start of name, any word, short form and cause", () => {
    expect(ids("mal")).toEqual(["against-malaria-foundation", "malaria-consortium"].reverse());
    expect(ids("amf")[0]).toBe("against-malaria-foundation");
    expect(ids("hki")[0]).toBe("helen-keller-intl");
    expect(ids("allfed")[0]).toBe("allfed");
    expect(ids("humane")).toEqual(["the-humane-league"]);
    expect(ids("animal")).toEqual(["the-humane-league"]);
  });

  it("puts an exact name first and joined words match", () => {
    expect(ids("givedirectly")[0]).toBe("givedirectly");
    expect(ids("give")).toEqual(expect.arrayContaining(["givedirectly", "give-well"]));
  });

  it("allows one typo per longer word", () => {
    expect(oneEdit("keller", "kelelr")).toBe(true);
    expect(ids("helen kelelr")[0]).toBe("helen-keller-intl");
    expect(ids("malria")).toContain("against-malaria-foundation");
    expect(ids("xyz")).toEqual([]);
  });

  it("suggests near names when nothing fits", () => {
    expect(search(index, "givdirctly")).toEqual([]);
    expect(nearest(index, "givdirctly").map((x) => x.id)).toContain("givedirectly");
  });
});
