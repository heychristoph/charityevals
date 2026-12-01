# Audit: evidence-action-sogive-blind, round 1
Result: 0.0309 uov/$ = 10.93 years of healthy life per 1,000 dollars (range 5.38–23.5, 0% of draws at or below zero, as audit-model prints them: the page's); joint low–high 0.42–162; cause median 0.212 (×51.6). Verdict: pass (no open high or medium).
Model-sha: 66c3a25b2bf97b9b9524656d1fd25e60e99ee23b936acaf6682b88f927afb9e8
Rules: 0.5.8
Scope: Deworm the World's school deworming in Kenya, Pakistan and five Nigerian states (SoGive's 2022 copy of GiveWell's 2022 model, the sheet's next-donation allocation). Charity: 2025 consolidated accounts, programme services $39.96m = Nutrition $13.21m (Deworm the World and Equal Vitamin Access, not split) + Safe Water $19.26m + Syphilis-Free Start $3.77m + Accelerator $3.71m; this model is the Nutrition line (about 33% of programme money). The other lines are other programmes, not part of this evaluator's model.
Preflight: pass (two low "generated" lines: summaries.ts not run, by the run's machine rules).
Previous round: none.

**Process note.** The runner had no tool to spawn a subagent, so this round was done by the builder in the same session, following audit-cea step by step. It is not independent; a fresh-agent round is still owed.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium (fixed) | presentation | story.sentence | The story counted children per $1,000 of everyone's spending ("$1,000 pays, with governments and donated drugs, to deworm N children"), which reads as the donor's $1,000 and understates what it draws in (governments and drug donors pay about 36% of the cost). | Kenya: Deworm the World pays 61% of total cost (`dtw_cost_share_kenya`). | Count per philanthropic dollar: `1000 * sum(children_dewormed_*) / sum(expenditure_dtw_* + expenditure_other_phil_*)`, the op "÷ donors' part of the cost of deworming a child". Done; `check.ts` proves the chain. | none (story only) |
| 2 | medium (resolved as a note) | plausibility | uov_per_philanthropic_dollar_dtw | audit-model: 51.6× the median of ranked global-health models. | The gap row is the long-run earnings gain of deworming (pv_lifetime_benefits × worm burden × 1/ln 2 × 2 for household sharing), as in every GiveWell-type deworming model; the median is set by many weakly evidenced programmes. Within the cause it sits beside the other GiveWell-class programmes audit-model lists (nets, chemoprevention ~21). SoGive's own ordering (Deworm the World 9.2× cash vs SCI 6.0×) carries over. | None: the number is SoGive's, reproduced cell by cell; not in site text. | — |
| 3 | low | normalization | unprogrammed_deworming | The SCI sibling (unlimit-health-deworming-sogive-2022) marks "Unprogrammed deworming" `side_effect`; this model does not. | normalization.md 2.16: corrections (what would have happened anyway) are never side effects; deworming children would get anyway is a counterfactual correction. | Keep this model's choice; re-mark the sibling (owner note). | 0 at the default weight; at weight 0 this model keeps the −14% while the sibling loses it |
| 4 | low | source | source.published | Post page reads "Aug 8, 2022"; the sibling SoGive deworming model uses 2022-09-01. | WebFetch of the EA Forum post. | Keep 2022-08-08 (the date read); align the siblings if the owner prefers the sheet's date. | ~0.4% through the age discount |
| 5 | low | source | donation_*, fraction/scenario rows | Formulas are reconstructed from cached values: the sheet could not be downloaded as xlsx (proxy refused docs.google.com), so formula text was never seen. Every reconstructed row reproduces its cached value (608/608). | gviz raw values, preflight. | Re-dump with scripts/sheet-dump.py when docs.google.com is reachable and compare formula text, especially row 38 (Cross River's $0.01) and rows 209–212. | none expected |
| 6 | low | sensitivity | inputs | 93 inputs on the path have no range (SoGive publishes none); the plausible range uses default spreads. | check.ts info line. | None owed by the import rule (ranges only from the source). | — |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| replicability_adjustment | SoGive sheet, Deworm the World!B11 (gviz) | verified | 0.07195919720110318; post: "7.2%" after other factors |
| treatment_effect_ln_income | sheet B7 | verified | 0.109 (the post's "average earnings effect size" link points at A7) |
| worm_burden_adjustment_* | sheet B41:H41 | verified | Kenya 0.20523514303046 … |
| cost_per_child_* | sheet B45:H45 | verified | single-row probe: Kenya 0.6555847527 |
| funding_allocation_*, cost shares | sheet B29:H34 | verified | |
| uov_per_philanthropic_dollar_dtw | Summary Table!B7 | verified | 0.030906872348458743; reproduced as the spending-weighted mean of row 218 |
| gd_uov_per_dollar_after_all | GiveDirectly!B88 | verified | 0.003354533939834717 (divisor of every multiple) |
| @fx.usd_per_gbp_2022 (added) | https://www.irs.gov/individuals/international-taxpayers/yearly-average-currency-exchange-rates | verified | United Kingdom (Pound) 2022: 0.811 |
| charities/evidence-action.json spending, lines | https://assets.evidenceaction.org/web/uploads/Financial-Documents/Evidence-Action-2025-Consolidated-FS.pdf | verified | p. 8 functional expenses; p. 13 programme notes |

## Drivers
1. Discount rate (shared, judgment): 28.8 – 4.9.
2. Healthy year vs doubled income (shared, judgment): 25.3 – 6.2.
3. Household sharing multiplier (`@givewell_shared`, judgment): 5.3 – 16.6.
4. Estimate age discount (shared): 13.4 – 7.4.
5. Replicability adjustment (SoGive's estimate, 7.2%, no published range): proportional; the largest of SoGive's own inputs.
What would most improve the model: SoGive's range on the replicability adjustment (its replicability document gives the components), and the sheet's formula text.
