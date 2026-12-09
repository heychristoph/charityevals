# Audit: project-slingshot-charityevals, round 10 (scoped verification of round 9's text fixes)
Result: 0.1972 ced/$ = 5.230e-4 years of healthy life per 1,000 dollars (range 0.000–0.004965, 20% of draws at or below zero, as audit-model prints them: the page's); cause median 0.002194 (×0.2384). Verdict: pass
Model-sha: 5a96e56ef78eb8b037b4d03be61ee7bf65e1b20d7694b1290663c4ace3f9af2d
Rules: 0.10.1
Scope: only round 9's findings 1 to 4 and what the fix changed. Versus the round 9 receipt the model differs in the routes' `share` and `note` and the summary, the write-up only in its routes table (git diff c2c13d82 HEAD). No model row, formula, source or range changed; programmes, year, cost and reach are as in rounds 6 to 9 and were not re-sourced.
Preflight: pass (one low: generated/distributions.json out of date, run `npx tsx scripts/summaries.ts`); audit-model: 0 findings, no invariant violation.
Previous round: round 9 finding 1 (chicken pledges) resolved; finding 2 (species) resolved; finding 3 (diet animals, tonnes, health) resolved; finding 4 (low, catch-alls) resolved.

Checks:
- The result is unchanged by the fixes: 5.230e-4, range 0.000–0.004965, 20% at or below zero, as in round 9 (no row reads the text). Nothing regressed: the only differences are the text fields above.
- Shares of the result at the defaults, recomputed from compute() (each ced row over `ced_per_donor_dollar` 0.19717; the side shares are in the animals' branches, which hold 63.6% of the total with the side effects in them, so +8% of the branches is 0.08/1.18 of that):

| Part | Computed | Route share and note | Write-up | Resolved |
|---|---|---|---|---|
| Chicken pledges (ced_chicken_2025) | 20.1% | 0.20, 'about a fifth' | 20% | yes |
| Meals cut, animals (fish 35.2 + chicken 6.7 + pig 1.5) | 43.5% | 0.44, 'about two fifths' | 44% | yes |
| Greenhouse gases (ced_from_tco2e) | 19.7% | 0.20, 'about a fifth' | 20% | yes |
| Eaters' health (ced_from_daly) | 12.3% | 0.12, 'about an eighth' | 12% | yes |
| Species (ced_from_existence) | 6.1% | 0.061, note 'about 6% of the result' | 6%; summary 'about 6% of the result' | yes |
| Pigs' gain / compliance cost | 0.03% / -1.7% | 0.001 / 0.017 harm | under 1% / -2% | unchanged, fine |
| Catch-alls: other campaigns, salmon, social licence, shoppers | +4.3%, +1.6%, +4.3%, +1.6% | 0.043, 0.016, 0.043, 0.016 | 4%, 2%, 4%, 2% | yes |
| Backlash | -2.7% | 0.027, effect 'harm', positive share like the model's other harm routes (0.017, 0.0001, 0.005, 0.05) | -3% | yes |

- No stale figure remains: no 'a sixth', 'a tenth', 'a third' or 'a twentieth' as a share in the routes, the summary or the write-up (the 'a fifth' in the social-licence note and the 'a sixth' in the write-up's range of the pledged share are other quantities, correct).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| (none) | | | | No open high or medium; no new finding from the changes. | | | |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| (none) | - | - | Scoped round: no source or number changed. |

## Drivers
Unchanged from round 9: diet_changer_share, missing_data_discount, species_existence_value, diet_meals_per_changer, @welfare_ranges.fish_vs_chicken; all judgments. The round passes.
