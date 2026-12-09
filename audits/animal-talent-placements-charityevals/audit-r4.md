# Audit: animal-talent-placements-charityevals, round 4
Result: 3.215e-5 uov/$ = 0.0006296 years of healthy life per 1,000 dollars (range 9.070e-5–0.003189, 0% of draws at or below zero, as audit-model prints them from the stored simulation, which is stale; a fresh simulation of the current model in a scratch copy gives 7.30e-5–0.002567, mean 1.29× the figure, 0% at or below zero); cause median 0.001225 (×0.514). Verdict: pass.
Model-sha: 6c34d708e19642b937cebd0eb8f92b0ceb9aa653d2495d1658c159c1c66542ca
Rules: 0.8.0
Scope: scoped verification (round 2 and later) of the fixes for round 3's high and two mediums, of the rows and text they added, and of the shared I11 changes since (exploration cost and delay read from `@new_charity.exploration_extra_cost_desk` and `@new_charity.exploration_delay`, exploration cost in `failure_cost_share`, the simulation drawing a last-ranked candidate's inputs). The idea model is unchanged otherwise: two settings, UK and EU (`europe_*`) or US (`us_*`), 38.4 placements over five years in either, budget $1.696M.
Preflight: pass (no blocking line). Two lows: generated/distributions.json and generated/usage.json out of date (summaries.ts not run in this task; the owner regenerates). audit-model: 0 findings, invariants pass. headlines.ts: 0.000629559.
Previous round: 1 (high) resolved; 2 (medium) resolved; 3 (medium) resolved. Details below.

**Previous findings.**

- **1 (high), `us_pay_vs_europe`: resolved.** The row is gone, `us_careers_value` reads `us_career_change_value`, and both settings' change values read `career_forgone_pay` = `@meta.career_forgone_pay_default` unscaled. The multiple is gone from the write-up, the story's questions and the main route's note. The new reasoning in the `career_forgone_pay` explainer and the write-up was re-checked against the CBO statement (fetched): "workers whose highest level of education was a bachelor's degree earned 5 percent more"; "the cost of total compensation averaged 21 percent more for federal workers"; a professional degree or doctorate "earned 24 percent less". All three match.
- **2 (medium), `us_placements_per_full_year`: resolved.** Best 12 (5–30), the same as the UK and EU, on the same AAC anchor. The congressional figures in its note were re-fetched: the Senate grew "from 4,916 in 1987 to 6,019 in 2022" (CRS R43946); the House rose to 9,034 (R43947, round 3); a Legislative Assistant's tenure averages 1.7 years, median 1.2 (R44682). `career_years_stayed` stays shared and now names the short congressional tenures. Its low end of 2 covers them. That is acceptable, because both settings now place the same number, so the round-3 asymmetry is gone.
- **3 (medium), Mobius's Animal Policy Careers: resolved.** It is named in the write-up's nearby-work paragraph and route table, in the US placements explainer and in `career_counterfactual_share`. It has its own modelled route (harm), and the new `us_career_counterfactual_share` (judgment, best 0.25, 0.1–0.5, anchored on AAC's 33% less the overlap) feeds a parallel `us_career_change_value`. The source's quotes were re-fetched from animalpolicycareers.org and are verbatim: "We can provide direct support from policy experts to help you identify the most promising policy career paths"; "make direct introductions … with key current and former Capitol Hill staffers"; "the next generation of animal welfare and alternative protein policy leaders". The new row is used only by the US branch, with no double count: the overlap is in the share caused and is not a separate row.

**The fixes introduced no new problems at high or medium.**

- **Pick mechanics (I11) are correct for two branches.** `europe_pick_weight` uses `>=` and `us_pick_weight` uses `>`, so a tie goes to the first branch. They are compared in the output unit, after success, per cost, and × `donor_cost_share`. `careers_value` is the pick-weighted sum and never the plain sum, and `careers_changed` is for reading only.
- **Shared exploration rows are read correctly.** `exploration_extra_cost` reads `@new_charity.exploration_extra_cost_desk`, the right one for a talent programme. It appears in `total_expenses` and in `failure_cost_share`, on the meta form with `@meta.failure_years_run`, which is right for a careers idea under I4. `exploration_delay` reads the shared fact and is in `careers_wait_discount`. `pick_accuracy` reads `@new_charity.pick_accuracy`.
- **Result at the point: 0.0006296.** This is 0.7 × the UK and EU (3.467e-5 uov/$) + 0.3 × the US (2.626e-5). The point result matches the builder's stated result, and round 3's predicted ×0.575.
- **Simulation (current montecarlo.ts, scratch copy, 2,000 draws).** The US comes first in 41.5% of draws, so "in many draws the US comes first" holds. The mean is 1.29× the figure. The write-up and the explainers say that the figure weights the settings by the best-guess ranking and that the simulation re-ranks in each draw. They never call the figure the per-draw expected value.
- **Write-up numbers match the model.** 12 a year in both settings; 38.4 placements; 33% against 25% ("a quarter fewer", strictly 24%); the US high of 30; a success step with no zero draws; and the result falling from about 0.0011 to about 0.00063.

Effects below are from a scratch copy (`compute`/`simulate`, nothing written to the repo).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| L1 | low | presentation | write-up route table ("Overlap with Animal Policy Careers", rough share); `routes` entry note | **The overlap is sized as "a quarter of the US setting's placements" counted as found anyway.** The model takes a quarter of the US *caused* share (33% → 25%). That is about 8 points of the US placements, not a quarter of them. | `us_career_counterfactual_share` 0.25 against `career_counterfactual_share` 0.33. | Write "a quarter fewer of the US setting's placements counted as caused (25% against 33%)" in both places. | none |
| L2 | low | sensitivity / presentation | `us_career_counterfactual_share`; write-up "Which setting is better" | **The two shares caused are drawn independently, though the US share is defined as the UK and EU anchor less an overlap.** Their common part (how much a careers programme causes at all) is not something the exploration can learn. Yet the per-draw ranking uses it, so "none here differs between the settings, so the lean is small" is only partly true. If the US share is drawn with the UK and EU share (fixed at 0.25/0.33 of it), the US comes first in 35% of draws instead of 41.5%. The simulated mean falls from 1.29× to 1.21× the figure (about 6%), and the 5–95% range barely moves (7.30e-5–0.002567 → 7.91e-5–0.002531). The page figure is unchanged. | scratch simulation, 2,000 draws each. | Add `"drawn_with": "career_counterfactual_share"` to `us_career_counterfactual_share` (its range scales with the anchor). Or keep the independent draws, and change the sentence to say that the shares caused differ between the settings in each draw partly through what the exploration cannot learn, a lean of about 6% in the simulated average. | figure none; simulated mean −6% |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `career_forgone_pay` explainer, write-up | https://oversight.house.gov/wp-content/uploads/2017/05/Kile-CBO-Statement-Federal-Compensation-5-18.pdf | verified | Bachelor's: 5% more in wages, 21% more in total compensation; professional degree or doctorate: 24% less; bachelor's "the most common level". |
| `us_career_counterfactual_share` | https://www.animalpolicycareers.org/ | verified | All three quoted passages are present verbatim. |
| `us_placements_per_full_year` note | https://www.everycrsreport.com/reports/R43946.html | verified | "from 4,916 in 1987 to 6,019 in 2022, or 22.44%". |
| `us_placements_per_full_year` note, `career_years_stayed` | https://www.everycrsreport.com/reports/R44682.html | verified | Fetched again (round 3 read Table 1: average 1.7, median 1.2). |
| `career_years_stayed` | https://fraser.stlouisfed.org/files/docs/releases/tenure/tenure_20240926.pdf | verified | "In January 2024, wage and salary workers in the public sector had a median tenure of 6.2 years". |
| write-up nearby work | https://www.aaas.org/programs/science-technology-policy-fellowships/partner-societies-st-policy-fellowships | verified | "American Veterinary Medical Association (AVMA)" is listed among the partner societies. |
| write-up nearby work | https://www.moralambition.org/fellowships/food-us | fetched | The wording was fixed per round 3's L1; not re-read in detail. |

## Drivers
1. `mobiliser_share`, then `missing_data_discount` (shared).
2. `win_years_counted`, `daly_per_sad`, `chicken_vs_person` (shared, through `#cause:animal-welfare`).
3. `@meta.career_forgone_pay_default` (shared placeholder judgment), now read unscaled in both settings.
4. `career_years_stayed` (judgment, BLS anchor, verified).
5. `europe_placements_per_full_year` and `career_counterfactual_share` (judgments, AAC anchor). These set the picked branch at the best guesses. `us_placements_per_full_year` is 12th in the tornado.

What would most improve the model: a sourced figure for the pay given up in each setting's role mix, built the same way for both (round 3's alternative), and the US share caused drawn with the UK and EU share (L2).

Re-stamped (4 Dec 2026): Name-only change: the short name the Ideas page lists the idea by (at most 45 characters, main's rule), chosen to cover every version the model explores; no formula, value or other text changed. Mechanical: headline unchanged, against HEAD.
