import { describe, expect, test } from "vitest";
import { parseNumber, writesDecimalComma } from "./parse-number";

describe("parseNumber", () => {
  test("English", () => {
    expect(parseNumber("1,000.50")).toBe(1000.5);
    expect(parseNumber("1,000")).toBe(1000);
    expect(parseNumber("500.5")).toBe(500.5);
    expect(parseNumber("$2,500")).toBe(2500);
    expect(parseNumber("")).toBeUndefined();
    expect(parseNumber("-10,000")).toBe(-10000);
  });
  test("German, Dutch and French", () => {
    expect(parseNumber("500,50", true)).toBe(500.5);
    expect(parseNumber("1.000,50", true)).toBe(1000.5);
    expect(parseNumber("1.000", true)).toBe(1000);
    expect(parseNumber("30,5", true)).toBe(30.5);
    expect(parseNumber("1 000,50", true)).toBe(1000.5);
    expect(parseNumber("1'000.50", true)).toBe(1000.5);
    expect(parseNumber("1.234.567", true)).toBe(1234567);
  });
  test("the country's convention", () => {
    expect(writesDecimalComma("DE")).toBe(true);
    expect(writesDecimalComma("NL")).toBe(true);
    expect(writesDecimalComma("GB")).toBe(false);
    expect(parseNumber("35.000", writesDecimalComma("NL"))).toBe(35000);
  });
});
