# Audit: wwf-charityevals, round 9 (scoped: shared mangrove richness fact)
Result: 1.487e-6 daly/$ = 0.001487 years of healthy life per 1,000 dollars (range 1.836e-4–0.01100, 1% of draws at or below zero, as audit-model prints them: the page's). Verdict: pass (for the change in scope).
Model-sha: 029c665e29debbac1d290cacb0790d1095579e9510db556bb2e5bd377e2250bd
Rules: 0.16.2
Scope: only the WWF changes in commit 17450a56b (Wetlands International round-1 fixes). The mangrove branch's species term now reads the new shared fact `@nature.richness_mangrove_vs_average` (1.2, 0.5–3.5) through the new row `mang_species_per_intact_ha`, in place of the tropical-forest figure. The commit also changes `species_kept`, `mang_dalys_raw`, the richness row's explainer, the summary and the write-up's shares. Nothing else in the model is judged here.
Preflight: two blocking lines, both pre-existing (neither is touched by the commit; the pre-commit file has the same rows) and out of scope for this receipt. Both stay open for the model's owner:
- `shared-fact methane_share`: the row has @diet_effects.methane_share's id and label but types 0.0001. Read the shared fact, or add a waiver with its reason in src/engine/normalization-waivers.json.
- `gaps`: there is no gaps list (Convention 14).
- There are also two lows: distributions and usage are out of date.
Previous round: r8 passed with no open high or medium.

Checks: the result goes from 0.001633 (the pre-commit file, same library) to 0.001487 (−8.9%), as the commit says. The mangrove fact is read in both places the mangrove species term appears (`species_kept`, `mang_dalys_raw`). The permanence deals and policy keep `eco_species_per_intact_ha` (tropical), and the companies' forests and the ranches keep their own figures. `mang_intact_ha` is hectares kept from loss (no restoration), so Wetlands International's restoration ceiling (`mres_intactness_gained_share`) rightly isn't applied here. Restated text checked against the rows at the defaults: species 89.5% and carbon 8.7% (summary: "about 90%", "about 9%"). By branch with credit: deals 40.4%, policy 21.1%, companies' forests 20.8%, ranches 11.0%, mangroves 6.1% (write-up: two fifths, a fifth each, a tenth, about 6%). The write-up's dated note on the change is accurate.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | units | `mang_species_per_intact_ha` (shared fact `@nature.richness_mangrove_vs_average`) | The shared fact divides by natural land (7.8 billion ha). The tropical and temperate figures this model's other branches read divide by all land (13.0 billion ha). On the shared base the mangrove figure is 2.0, not 1.2. This is high in the Wetlands International model (+51%) and recorded there (audits/wetlands-international-charityevals/audit-r2.md, finding 1). Here it moves the result 3.4%. | facts/nature.json notes; Bunting et al. 2022 (147,359 km²). | Comes with the fact's fix: set it to 2.0 (0.8–3.5). Then update "1.2" in the richness row's and `mang_species_per_intact_ha`'s explainers and in the write-up's dated note, and restate the mangrove share (about 6%). | 0.001487 → 0.001538 (+3.4%) |

## Out of scope (pre-existing, listed only)
- Preflight high: `methane_share` types 0.0001 under the shared fact's id.
- Preflight high: no `gaps` list.
- `mang_dalys_raw` (a reading weight only) leaves out `eco_service_dalys_per_intact_ha`, which the other forest branches' reading rows include. This affects no result.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `@nature.richness_mangrove_vs_average` | https://academic.oup.com/bioscience/article/59/7/602/2306881 ; Remote Sensing 14:3657 abstract | verified | 69 vertebrate species endemic to mangroves; 147,359 km² in 2020. Land base: finding 1. |

## Drivers
Unchanged by this commit. The mangrove fact is not among the model's top 12 swings: the mangrove branch is about 6% of the result.
