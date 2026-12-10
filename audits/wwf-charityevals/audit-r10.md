# Audit: wwf-charityevals, round 10 (scoped: shared mangrove richness fact, re-based)
Result: 1.538e-6 daly/$ = 0.001538 years of healthy life per 1,000 dollars (range 1.880e-4–0.01128, 0% of draws at or below zero, as audit-model prints them: the page's). Verdict: pass (for the change in scope).
Model-sha: d7f67994ad1749d4c02ad4312d79d9b8b4f76cf75f80a6478e1d23dfc627ce88
Rules: 0.16.2
Scope: only the WWF changes in commit 9f89478ca (Wetlands International round-2 fixes). The shared fact `@nature.richness_mangrove_vs_average` goes from 1.2 (0.5–3.5) to 2.0 (0.8–3.5), now on the same 13.0 billion ha land base as the tropical and temperate figures (audits/wetlands-international-charityevals/audit-r2.md finding 1; audit-r3.md verifies it). In this model the commit changes only the explainers of `eco_species_richness_weight` and `mang_species_per_intact_ha` and the write-up's shares and dated note. No formula or value in the model file changed. Nothing else in the model is judged here.
Preflight: two blocking lines. Both are pre-existing (round 9 listed them, and this commit doesn't touch those rows) and out of scope for this receipt. Both stay open for the model's owner:
- `shared-fact methane_share`: the row has @diet_effects.methane_share's id and label but types 0.0001. Read the shared fact, or add a waiver with its reason in src/engine/normalization-waivers.json.
- `gaps`: there is no gaps list (Convention 14).
- There are also two lows: distributions and usage are out of date.
Previous round: r9 passed with no open high or medium. Its low 1 (the fact's land base) is resolved by this commit, as r9 prescribed.

Checks:
- The result goes from 0.001487 to 0.001538 (+3.4%), reproduced with the same library. The fact is still read in both places the mangrove species term appears (`species_kept` through `mang_species_per_intact_ha`, and `mang_dalys_raw`). The explainers now quote "2.0 times average land, 0.8-3.5" and "endemic to mangroves", which match the fact.
- Shares at the defaults, by zeroing each branch's credit: deals 39.0%, policy 20.4%, companies' forests 20.1%, ranches 10.6%, mangroves 9.2%, clean energy 0.6%. The write-up says two fifths, a fifth each, a tenth, and "about 9%" for the mangroves. All match.
- By kind: species 89.9% (by zeroing `existence_dalys`), so "about 90%" holds. The dated note's "rose by about 3%, and the mangroves' share from about 6% to 9%" is accurate.
- The mangrove fact is still not among the model's top 12 swings.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | `summary` | The summary says carbon is "about 9%". At the defaults it is now 8.4% (8.7% in round 9), because the mangroves' species share grew. | Zeroing `dalys_from_tco2e`: 0.001538 → 0.001409. | Write "about 8%". | none |

## Out of scope (pre-existing, listed only)
- Preflight high: `methane_share` types 0.0001 under the shared fact's id.
- Preflight high: no `gaps` list.
- `mang_dalys_raw` (a reading weight only) leaves out `eco_service_dalys_per_intact_ha`, which the other forest branches' reading rows include. This affects no result.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `@nature.richness_mangrove_vs_average` | https://academic.oup.com/bioscience/article/59/7/602/2306881 ; Remote Sensing 14:3657 abstract | verified (Wetlands International audit rounds 2–3) | 69 vertebrate species endemic to mangroves; 147,359 km² in 2020, which is 0.113% of 13.0 billion ha. 0.23% ÷ 0.113% ≈ 2.0. |

## Drivers
Unchanged by this commit. The mangrove branch is about 9% of the result.
