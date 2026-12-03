// The chicken slider's default is grounded in what people's spending implies (owner, 2026-12-03;
// docs/normalization.md 2.4): the willingness-to-pay studies value a hen-year out of a battery cage at
// about 1/10,000 of a person's healthy year (4,000 to 16,000 hen-years per healthy year). The slider
// weighs days of disabling pain, so the hen-year is restated in the days it spares and their healthy
// hours at the default. The default is a number (a slider), so this keeps it in step with the facts.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const root = join(import.meta.dirname, "../..");
const read = (p: string) => JSON.parse(readFileSync(join(root, p), "utf8"));
type Range = { low: number; best: number; high: number };
type Row = { id: string; value: number | Range };
const best = (v: Row["value"]) => (typeof v === "number" ? v : v.best);
const fact = (file: string, id: string) => best((read(`facts/${file}.json`).rows as Row[]).find((r) => r.id === id)!.value);
const assumption = (id: string) => (read("assumptions/default.json").rows as Row[]).find((r) => r.id === id)!;

// Hen-years out of a cage worth one healthy year in the spending studies
// (docs/chicken-value-revealed-preferences.md, "Annual Hen-Year WTP").
const HEN_YEARS_PER_HEALTHY_YEAR = { low: 4000, best: 10000, high: 16000 };

describe("chicken slider calibration", () => {
  const painDaysPerHenYear = fact("sad_factors", "sads_per_hen_year_cage_to_aviary") / fact("aim_sads", "chicken_2024");
  const healthyYearsPerPainDay = best(assumption("daly_per_sad").value);
  const calibrated = (henYears: number) => 1 / (henYears * painDaysPerHenYear * healthyYearsPerPainDay);

  it("values a hen-year out of a cage as the spending does, at the default pain conversion", () => {
    const v = assumption("chicken_vs_person").value as Range;
    expect(v.best / calibrated(HEN_YEARS_PER_HEALTHY_YEAR.best)).toBeCloseTo(1, 3);
    // Fewer hen-years per healthy year is a heavier chicken.
    expect(v.high / calibrated(HEN_YEARS_PER_HEALTHY_YEAR.low)).toBeCloseTo(1, 3);
    expect(v.low / calibrated(HEN_YEARS_PER_HEALTHY_YEAR.high)).toBeCloseTo(1, 3);
  });

  it("so a hen-year out of a cage counts 1/10,000 of a healthy year", () => {
    const v = best(assumption("chicken_vs_person").value);
    expect(painDaysPerHenYear * healthyYearsPerPainDay * v * HEN_YEARS_PER_HEALTHY_YEAR.best).toBeCloseTo(1, 3);
  });
});
