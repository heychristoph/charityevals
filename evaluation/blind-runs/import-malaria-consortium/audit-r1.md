# Audit: malaria-consortium-the-life-you-can-save-blind, round 1

**Not independent.** This run had no tool for spawning a subagent, so the builder ran this round itself,
following the audit-cea skill step by step and re-fetching the source. It needs an independent round
before the model is treated as audited.

Result: 9.658e-4 daly/$ = 0.462 years of healthy life per 1,000 dollars (page range 0.094–1.76, 0% of draws at or below zero); joint low–high 0.0018–8.6 (model's own ranges, shared figures at their best: 0.039–3.09); cause median 0.306 (×1.5). Verdict: pass (no open high or medium on the model; see the note on independence above).
Model-sha: not computed (scripts/audit-receipt.ts is not among the commands this run may use)
Rules: docs/normalization.md as in the sandbox (2026-11-18 decisions the latest)
Scope: The Life You Can Save's Ethiopia tab only (malaria emergency response, 18 districts of South Ethiopia, 2024-25, $155,033). Malaria Consortium's 2024 expense budget is $90,954,268 (TLYCS evaluation document), so this tab covers well under 1% of its spending; charities/malaria-consortium.json has no `spending` or `lines`.
Preflight: pass (lows only: generated files out of date until scripts/summaries.ts runs)
Previous round: none

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | normalization | death_value | Deaths are valued by sub-Saharan Africa's malaria age mix (63% under five); Ethiopia's malaria falls more on adults (trend studies report most cases at 15 or older), so the mix is likely too young. | @death_ages has no Ethiopian split; OWID/GBD by country was unreachable from this run (proxy 403). | Add `@death_ages.malaria_eth_share_*` from GBD 2023 (OWID indicators 1158141, 1157519, 1156360, 1156931, 1158657, Ethiopia) and read them in `death_value`. | About −5% at a plausible Ethiopian mix (30% under five, 10% 5–14, 40% 15–49, 20% 50+: 98 vs 104 units of value a death). |
| 2 | low | scope | charities/malaria-consortium.json | No `spending` or `lines`, so coverage can't be stated and the figure carries no coverage caveat. | normalization.md 2.17; the charity record holds only id, name, cause, website. | Add 2024 programme spending and lines from Malaria Consortium's audited accounts, with this model under an emergency-response or "other malaria" line pattern. | None on the model; ranking coverage only. |
| 3 | low | plausibility | deaths_averted | The sheet applies the fall in the case fatality rate only to cases averted, so faster treatment of the cases that still happened saves no one; with a 1-in-10,000 baseline rate from facility records, the death count is small and noisy either way. | Ethiopia tab rows 9 and 55; national 2024 figures of 409 deaths in 4.7 million cases (Malaria Consortium). | Keep the evaluator's figure (layer E); the write-up already names it among the biggest uncertainties. | n/a |
| 4 | low | presentation | source.published | The date is the Evaluation Hub page's last modification (8 December 2025); the sheet file's own date couldn't be read (export blocked). | Page metadata modified_time 2025-12-08. | Replace with the sheet's date if a later run can read the file's metadata. | Age discount only (under 1%). |

Checked and found right:
- Every formula row reproduces its cached value (16 of 16; check.ts). The formulas are reconstructed from values, because only the data export was reachable; each one matches to full precision, so the reconstruction is unambiguous.
- The native row is the sheet's discounted cost per DALY ($224.52), the best-guess column; the undiscounted $159 is kept as a side row. The evaluation document's Table 1 swaps the labels; the sheet's formulas settle which is which.
- One consistent way: deaths read `@moral_weights` × `$life_value_multiplier` by an `@death_ages` mix; the sheet's 3% only feeds the evaluator-view life expectancy (`$discount_rate` pinned 0.03); no evaluator conversion survives in our view. Malaria disability weights are single-disease evidence (left as the evaluator's, normalization.md 2.7).
- Counterfactual: the before-after design gets `attributable_share` (ranged judgment with anchors and a reference class); the measurement scale gets `cases_scale` (anchored on Malaria Consortium's 308,000 recorded cases and 29% fall). They answer different questions (how big the fall was vs who caused it), so no double cut.
- Missing data: thin (1). The effect is a before-after change with no comparison area and no trial of this kind of response; the judged share doesn't by itself make it thin, but there is no measured effect to stand on.
- Credit: own delivery (`mobilised: false`): Malaria Consortium trained, supervised and supported surveillance itself; government staff time in those activities is a co-funder input under `$resource_shares` (`mc_share_of_resources`), not under `mobiliser_share`, so the adopter isn't cut twice. Staff pay from `@staff_pay`.
- Wait discounted: the benefits after the project read `$discount_rate` over `lasting_wait_years`; the project's own 18 months are not discounted (under 2%).
- `estimate_basis: unit_cost` (a project budget over what the project did, more money buys another response at about that cost), as for the other The Life You Can Save imports.
- Story: the sentence, steps and questions match the model; the questions cover the top judgments.
- Write-up: result live (`{{result}}`), no comparison with other charities, sheet figures attributed.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| target_population, incidence_*, admission_*, cfr_*, le_25, dw_*, cost_* | https://docs.google.com/spreadsheets/d/1g2qHBb1TxxV-v04fvtHZlpcetPl0UHtv/gviz/tq?tqx=out:json&sheet=Ethiopia&headers=0 | verified | Every value matches the tab's export at full precision. |
| cases_scale anchor (308,000 cases; 18-month project) | https://allafrica.com/stories/202512100076.html | verified | "18 districts reported over 308,000 cases in less than a year"; July 2024 to December 2025. |
| cases_scale anchor (cases down 29%, June 2024–January 2025) | https://dp.malariaconsortium.org/malaria-upsurge-in-ethiopia/ | verified | Also admissions down 68%. |
| attributable_share anchors (seasonality) | https://doi.org/10.1186/s40794-024-00219-y | verified (Consensus abstract and excerpts) | Peak transmission September–December. |
| attributable_share reference class | https://doi.org/10.1371/journal.pone.0265352, https://doi.org/10.1186/s12936-023-04670-8, https://doi.org/10.1371/journal.pgph.0003751 | verified (abstracts) | Controlled evidence thin and mixed. |
| death_value age mix | facts/death_ages.json (GBD 2023 via OWID) | shared fact | Ethiopian split unreachable (finding 1). |

## Drivers
1. `attributable_share` (judgment, 5%–60%): 0.09–1.11. Best improvement: Malaria Consortium's weekly district data against neighbouring non-project districts over the same months.
2. `$missing_data_discount` (shared slider): 0.09–0.92.
3. `cases_scale` (judgment, 25%–100%): 0.23–0.92. Best improvement: what indicator 1 is (positivity or incidence) and the districts' recorded case counts before and after.
4. `$daly_per_child_death` (shared slider): 0.31–0.61.
5. `$resource_shares` (shared lever): 0.46 → 0.28.
