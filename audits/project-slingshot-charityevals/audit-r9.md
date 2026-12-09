# Audit: project-slingshot-charityevals, round 9 (scoped verification of the merge of rules ecosystem-earth-systems and broiler-fulfilment-2026)
Result: 0.1972 ced/$ = 5.230e-4 years of healthy life per 1,000 dollars (range 0.000–0.004965, 20% of draws at or below zero, as audit-model prints them: the page's); cause median 0.002194 (×0.2384). Verdict: fix needed
Model-sha: f5a0a8b806b8e6729d607913af50c4057a8df96307947154ea63f2b1977692c0
Rules: 0.10.1
Scope: only the two rule changes and their text, on the merged model. Versus main (`git diff origin/main`) the model differs only in the chicken-pledge route (`share` 0.24 to 0.17, note '× 20% kept ... about a sixth of the total'); the write-up differs only in that route's table row (24% to 17%). Programmes, year, cost and reach are as in rounds 6 to 8 and were not re-sourced.
Preflight: pass (one low: generated/distributions.json out of date, run `npx tsx scripts/summaries.ts`); audit-model: 0 findings, no invariant violation.
Previous round: round 8 (rule ecosystem-earth-systems, on main) passed; its finding 1 stays resolved in wording but not in number, see finding 1. Round 7 of this branch's rule (its own receipt, saved at /tmp/mg/slingshot-ours-r7.md): its one low (route note '× 30% kept' and route share) is fixed in the note and partly in the share, see finding 1.

Checks:
- Rule broiler-fulfilment-2026 applied: `brl_implementation_adj` reads `@sad_factors.commitment_fulfilment_broiler` (best 0.2, 0.08 to 0.4), no retyped figure. It enters `brl_outcome` once, via `brl_total_adj`.
- Rule ecosystem-earth-systems applied: the tonne conversion `ced_from_tco2e` carries the tipping factor and `@climate` terms; the species term is `existence_dalys_total` (freed land × species per hectare × restoration × `$species_existence_value`, default 400) into `ced_from_existence`. Neither rule's row is typed over. The tornado lists `species_existence_value` as a judgment slider.
- The rules compose without double counting: the species term sits only in `ced_from_existence`; the fulfilment rate touches only the broiler branch (`ced_chicken_2025`); the diet branch's chickens (`ced_chicken`) are meal-based and do not read it. Moving 30% to 20% takes the broiler branch down by a third, and the other shares rise by the same renormalisation.
- Headline: 5.756e-4 (main) to 5.230e-4 (-9.1%), all from the broiler branch (main's 27.4% of 0.2170 is 0.0594; now 0.0396).
- Nothing else regressed: no other route's number, no source, no formula differs from main.

Shares of the result at the defaults, recomputed from compute() (each ced row over `ced_per_donor_dollar` 0.19717; the side-benefit and side-harm shares apply to the animals' branches, which are 53.9% of the total before them):

| Part | Rows | Now | Text says |
|---|---|---|---|
| Chicken pledges (broiler branch) | ced_chicken_2025 | 20.1% | route share 0.17, note 'about a sixth', write-up 17% |
| Meals cut, animals | ced_fish 35.2% + ced_chicken 6.7% + ced_pig 1.5% | 43.5% | route 0.34 'about a third', write-up 34% |
| Greenhouse gases | ced_from_tco2e | 19.7% | route 0.18, note 'about a sixth', write-up 18% |
| Eaters' health | ced_from_daly | 12.3% | route 0.11, 'about a tenth', write-up 11% |
| Species on freed land | ced_from_existence | 6.1% | route 0.055 and note 'about 5.5%', write-up 6%, summary 'about a twentieth' |
| Pigs' gain | ced_pig_2026 | 0.03% | 0.001, 'under 1%' (fine) |
| Pigs' compliance cost | ced_from_uov | -1.7% | 0.017, -2% (fine; about fiftyfold the gain, as the note says) |
| Catch-alls | side shares +8%, +3%, +8%, +3%, -5% of the branches | +4.3%, +1.6%, +4.3%, +1.6%, -2.7% | 0.045, 0.017, 0.045, 0.026, -0.028 |

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | presentation | routes[0] (chicken pledges), `share`, `note`; write-up routes table | The builder's fix for round 7's low set 0.17 ('about a sixth'), but the computed share of the broiler branch is 20.1%, a fifth. Scaling main's 0.24 by 20/30 does not recompute it, because every other part's share rose as the broiler branch fell. | ced_chicken_2025 0.03961 / total 0.19717 = 20.1%. | Set the route's `share` to 0.20; in its note change 'about a sixth of the total' to 'about a fifth of the total'; in the write-up's route table change 17% to 20%. | None (no row reads the text). |
| 2 | medium | presentation | routes[4] (species), `share`, `note`; `summary`; write-up routes table | Stale after the merge: the species term is 6.1% of the result now, not 5.5% (main's figure at the old total). Four statements disagree with it. | ced_from_existence 0.011975 / 0.19717 = 6.07%. Note says 'about 5.5% of the result'; share 0.055; summary says 'about a twentieth' (5%). | Set the route's `share` to 0.061 and its note to 'about 6% of the result'; in the summary change 'about a twentieth of the result' to 'about 6% of the result' (keep the write-up's 6%). | None. |
| 3 | medium | presentation | routes[1], [2], [3] (diet animals, tonnes, health), write-up routes table | The rough shares are one broiler cut behind: they were the shares of the total before it. | Now 43.5%, 19.7% and 12.3% against 0.34 ('about a third'), 0.18 ('about a sixth') and 0.11 ('about a tenth'). Main's own receipt (r8) had them at 39.5%, 18.0% and 11.2%, so the 0.34 was already low by 5 points. | Diet animals: `share` 0.44, note 'about two fifths of the total'; tonnes: `share` 0.20, note 'about a fifth of the total'; health: `share` 0.12, note 'about an eighth of the total'; write-up table 44%, 20%, 12%. | None. |
| 4 | low | presentation | routes[8] to [12], catch-alls, write-up table | Catch-all shares follow the same renormalisation (+8% of the branches is now 4.3% of the total, +3% is 1.6%, -5% is -2.7%). The 0.026 for shoppers switching was already out of line with its own +3% (1.7% on main). | Computed values in the table above. | Set `share` to 0.043, 0.016, 0.043, -0.027 for the salmon-excluded rows in that order (other campaigns, salmon, social licence, backlash) and 0.016 for shoppers; the write-up's 5%, 2%, 5%, -3%, 3% become 4%, 2%, 4%, -3%, 2%. Low: the builder's. | None. |

No stale figure was found in the write-up's prose: it has no old shared fulfilment figure ('pledges are kept at the site's shared rate'), and its result figures are live placeholders.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| (none) | - | - | Scoped round: no model source changed. The two rules' shared facts (fulfilment rate; nature facts) are the rules' own, not re-fetched here. |

## Drivers
Top of the tornado: diet_changer_share, missing_data_discount, species_existence_value, diet_meals_per_changer, @welfare_ranges.fish_vs_chicken; all judgments. The fulfilment rate (judgment, shared) is not in the top 10 (brl_extra_pledged_share is 11th). Findings 1 to 3 are text only: after they are fixed the round passes.
