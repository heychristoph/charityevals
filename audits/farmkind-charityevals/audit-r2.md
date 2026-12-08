# Audit: farmkind-charityevals, round 2
Result: 2.922e-4 uov/$ = 0.005723 years of healthy life per 1,000 dollars (range 0.001554–0.01844, 0% of draws at or below zero, as audit-model prints them: the page's); cause median not re-checked this round (scoped verification; round 1 had x4.2). Verdict: pass.
Model-sha: d7fe656f3d6314f67910e280b22e70cce72c97a5a8b50b243eaf039c8a90c0ce
Rules: 0.9.1
Scope: unchanged from round 1 (all of FarmKind's 2025 spending, $253,519.86, one programme). Not re-opened.
Preflight: pass (one low, "simulation out of date", known: generated/ is regenerated at merge).
Previous round:
- #1 high (cross-cause sentence in the Summary): resolved. The sentence is gone from the write-up (searched for it and its wording).
- #2 medium (ACE named on FarmKind's page): resolved. `cost_total` label and explainer, `uov_per_dollar` explainer and the three career explainers now say FarmKind. The only remaining "ACE" mentions are the shared-cost explainer (as GiveWell and ACE do, about the method) and the correct evaluator references.
- #3 medium (`@next_dollar.farmkind` use factor on the wrong measure): resolved. `use` is now 0.5 (0.2 to 1.0), anchored on the tracker's monthly counterfactual multipliers (0.72x = 0.24, 1.95x = 0.66, 3.43x = 1.17 of 2.94x; I re-did the divisions). Best 0.7 x 0.5 x 0.9 = 31.5%, low 0.08, high 0.855 as asked. Result 0.005087 -> 0.005723 (+12.5%), as predicted. No new problem: the January campaign figures stay marked unverified.

New findings: none at high or medium. The changes touched one driver (the next-dollar figure) and text only.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | `@next_dollar.farmkind` | The post is still unreachable (EA Forum, 429 in round 1); the January campaign anchor remains unverified, now only supporting. | note says so | Add an archived copy when one is available. | none |
| 2 | low | missing-adjustment | `gaps`, `offset_messaging_side_effect` | The owner's questions on the page are answered only as left-out lines. The diet changers' own health and food savings are listed as a gap (<0.1% by the builder's change list); the effect of less meat demand on food prices is not modelled, and the licensing row counts only animals. Not re-opened as medium: both effects are small against the gifts' value, but nothing here sizes the price effect. | changes-r1 #7 | If the owner wants them, size them in a later pass: add a `gaps` line for the price effect with a sourced elasticity. | likely small |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `@next_dollar.farmkind` | tracker, rows 32-33 (as round 1) | verified (arithmetic) | ratios 0.24 / 0.66 / 1.17 of 2.94x recomputed; products 31.5%, 8%, 85.5% recomputed |
| `farmkind_cf_multiplier` | tracker K33 | verified in round 1 | source re-pointed to the tracker cell per the builder's list |

## Drivers
1. `mobiliser_share` (shared slider): the site's rule.
2. `win_years_counted`, `missing_data_discount`, `daly_per_sad`, `chicken_vs_person` (shared sliders), through the destinations.
3. `@next_dollar.farmkind` (estimate, 8-86% -> 0.00145-0.0155): now on a like-for-like anchor, the model's largest own input.
4. `cf_method_adj` (judgment, anchored on `@meta.own_effect_share`).
5. `recording_adj` (judgment, minor).
What would most improve it: 2026 monthly tracker figures, so the next-dollar factor rests on a post-windfall year.
