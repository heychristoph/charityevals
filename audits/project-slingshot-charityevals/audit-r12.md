# Audit: project-slingshot-charityevals, round 12 (re-verification of rules sads-v2 and broiler-breeders)

Result: 0.09271 ced/$ = 5.486e-4 years of healthy life per 1,000 dollars (range 0.000 to 0.003954, 18% of draws at or below zero). Unchanged by the fix (text and route shares).
Verdict: pass
Model-sha: 957e327ee2b483df1b89e2d70cbd0098c89f6cd0225ec8c8d921740717870d98
Rules: 0.11.1
Scope: the fix of df130819 (two route shares and notes, the write-up table rows, the `diet_meal_mix` explainer); numbers recomputed from the engine rows. Preflight: passes (no blocking line).
Previous round: round 11. Finding 1 (medium, shares): resolved. `ced_chicken_2025` 0.047085 of 0.092713 = 50.8% (route share 0.51, "about half"); the meals' animals 0.004166 + 0.006971 + 0.002327 = 0.013464 = 14.5% (route share 0.145, "about a seventh"); the write-up table says 51% and 15%; greenhouse gases 19% ("about a fifth", 20% in the table). Finding 2 (medium, notes): resolved; "0.76 SADs (2025) per bird" equals `brl_sads_per_broiler` 0.7607 and "0.09 SADs per meal" equals `diet_sads_per_meal` 0.08982; "over half of it fish by the site's meal shares" matches the shared 0.555.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | low | text | labels "Diet: SADs averted (2024 SADs)", "Fish/Chickens/Pigs in the meals cut (2024 SADs) per dollar you give" | Name the 2024 basis; the shared meal is now the 2026 basis stored on it. | Drop "(2024 SADs)" or say "(SADs)". | Text only |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| (none) | - | - | Scoped round: no source or number changed. |

## Drivers
Unchanged in kind: `brl_extra_pledged_share`, `brl_attribution_share_shared`, `diet_changer_share`, `missing_data_discount`, `species_existence_value`; the chickens branch is the largest part.
