import { describe, expect, test } from "vitest";
import { HUB_LANGS, HUB_WORDS, hubLangPath, hubLangs, localNumber, place } from "./hub-i18n";
import { hubs } from "./give-hubs";
import { TAX_RULES } from "./tax-relief";

describe("translated hubs", () => {
  test("every translated country has a hub and a name in each of its languages", () => {
    const codes = new Set(hubs.map((h) => h.code));
    for (const [code, langs] of Object.entries(HUB_LANGS)) {
      expect(codes.has(code), code).toBe(true);
      for (const l of langs) expect(place(l, code).name.length).toBeGreaterThan(1);
    }
  });

  test("English keeps its URL; the others go under the language", () => {
    expect(hubLangPath("en", "germany")).toBe("/give/germany");
    expect(hubLangPath("de", "germany")).toBe("/de/give/germany");
    expect(hubLangs("BE")).toEqual(["en", "nl", "fr"]);
    expect(hubLangs("US")).toEqual(["en"]);
  });

  test("numbers read the language's way", () => {
    expect(localNumber("de", "1,200")).toBe("1.200");
    expect(localNumber("nl", "1.6")).toBe("1,6");
    expect(localNumber("fr", "1,200")).toBe("1\u202f200");
    expect(localNumber("en", "1.6")).toBe("1.6");
  });

  test("the hub text never says rated or recommended", () => {
    const banned = /\b(rated|recommend\w*|empfehl\w*|empfohlen\w*|bewertet\w*|aanbevol\w*|aanbevel\w*|beoordeeld|recommand\w*|noté\w*)\b/i;
    for (const w of Object.values(HUB_WORDS)) {
      const text = Object.values(w)
        .map((v) => (typeof v === "function" ? v({ name: "X", from: "from X", in: "in X", menu: "X" } as never, { name: "X", from: "from X", in: "in X", menu: "X" } as never) : typeof v === "object" ? Object.values(v).join(" ") : v))
        .join(" ");
      expect(text).not.toMatch(banned);
    }
  });

  test("a calculator shown on a translated hub has the rule in that language", () => {
    for (const [code, langs] of Object.entries(HUB_LANGS)) {
      const rule = TAX_RULES[code];
      if (!rule) continue;
      for (const l of langs) if (l !== "en") expect(rule.words?.[l as "de" | "nl" | "fr"], `${code} ${l}`).toBeDefined();
    }
  });
});
