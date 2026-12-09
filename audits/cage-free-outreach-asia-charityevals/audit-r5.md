# Audit: cage-free-outreach-asia-charityevals, round 5 (scoped verification of rules sads-v2 and broiler-breeders)

Result: 0.5084 ced/$ = 0.003008 years of healthy life per $1,000 (range 0 - 0.02388, 22% of draws at or below zero). Composition: hens 106% (battery-cage branch 83%, enriched-cage branch 23%), cage-free eggs' extra greenhouse gases -6%. Before the rules 0.00258 (+17%).
Verdict: pass
Model-sha: 0156ab28347a2046a395240269057a33084cdf879d49b3b015ef436c239e2e31
Rules: 0.11.1
Scope: only what rules sads-v2 and broiler-breeders changed for this model: no row, value or text changed since main. Broiler-breeders does not touch it (no broiler row).
Preflight: one blocking line, pre-existing on main (no routes list; the model file is unchanged); no new blocking line.

Checks:
- Direction: a hen cage-free branch should barely move and the enriched branch should rise; it does. Battery to aviary 17.49 -> 7.841 SADs on the 2024 basis x the slider 0.0023 -> 0.0052 (x2.23) = x1.00; enriched to aviary 3.05 -> 3.716 on the 2025 basis x 2.23 = x2.7. At `battery_share` 0.7 the hens' ced goes 0.46 -> 0.54 and the greenhouse-gas harm falls with the slider; the headline +17%, the table's.
- `battery_share` (judgment, 0.7) is a share of hens, not tied to a SADs figure; `sads_2024` / `sads_2025` read the shared facts with their own weights. No model-own SADs constant.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | low | presentation | summary | Pre-existing, not the rules': "the extra greenhouse gases and air pollution of cage-free eggs slightly outweigh the hens' gain, so the result is a small net harm, which turns to a gain with hens weighed more" contradicts the result (positive; hens 0.537 ced, gas -0.029 ced, a 5% offset) both before and after the rules. | "... at the site's default weight of a hen's suffering against a person's, the hens' gain outweighs the extra greenhouse gases and air pollution of cage-free eggs (they cost about a twentieth of it), so the result is a small net gain, which turns to a harm only with hens weighed much less or much more harm counted per tonne." | Text only |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| shared SADs facts (sad_factors, lives, aim_wp) and the chicken slider | ACE's 2026 SADs summary (https://docs.google.com/spreadsheets/d/14D-LlxdO88dVXyY9FlNJd6oJfX9PCCIJCKavTERTQEU/edit) | not re-fetched | restated and audited with rules sads-v2 and broiler-breeders; the model reads them unchanged |
| model-own sources | as in the previous round | not re-fetched | scoped verification: no row, source or value of the model changed |

## Drivers
Top drivers: `share_reached`, `mobiliser_share`, `win_years_counted`, `daly_per_sad`, `missing_data_discount`, `chicken_vs_person`. Preflight carries one pre-existing blocking line (high, `routes` missing: not in the rules' scope, model unchanged since main); a routes list is the builder's to add. Mechanical `spread` medium (1096x) is pre-existing.
