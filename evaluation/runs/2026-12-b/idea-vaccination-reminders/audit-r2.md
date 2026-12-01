# Audit: vaccination-reminders-charityevals, round 2

Result: 0.004491 uov/$ = 1.679 years of healthy life per 1,000 dollars (range 0.000–7.86, 21% of draws at or below zero, as audit-model prints them: the page's); cause median 0.325 (×5.17). Verdict: fix needed.
Model-sha: a2809516724c9a70223549ada80e96019ad0e2ef3bef58cf4a4de474ba146c2a
Rules: 0.5.9
Scope: unchanged from round 1. This is an idea model (build-idea-cea) in the direct-health family. The new charity enrols caregivers at the first vaccination visit and sends SMS and voice reminders before the later doses, in Angola, over the shared five years. There are no accounts.
Preflight: pass (audits/preflight-r2.txt, written after the last model edit). It has no blocking lines: nine `stale` lint lows, expected for a backdated run, and `generated/` is out of date because summaries.ts can't run in the sandbox (known).
Previous round:
- #1 u5 mortality: resolved. Best 0.069, verified against the IGME 2022 table. The fix added a post-cutoff anchor, which is new finding 2.
- #2 risk ratio: resolved. The ratio is now 1.508, as computed, and `share_averted_after_doses` is added. There is a low on the consistency of the timing (finding 3).
- #3 disease basis: resolved by the relabel.
- #4 variable costs: resolved. The label is now stale (low, finding 5).
- #5 counterfactual: resolved. Kawakatsu's quote is verified.
- #6 internal validity: resolved in the model (0.9, with the Harbord quote). It is **not resolved in the write-up**, which still says "likely publication bias" (finding 1).

Scope of this round: the six round-1 mediums and what their fixes touched. That covers the new rows and facts `first_doses_share_of_vpd_deaths_averted`, `share_averted_after_doses` and `unprotected_risk_ratio`, and the write-up text. The round-1 lows are the builder's; they are reported here only where a fix's text is wrong.

Checks that pass, with no finding:
- `first_doses_share_of_vpd_deaths_averted`. The arithmetic gives 0.45×0.7×0.35 + 0.18×0.46×0.85 + 0.12×0.85×0.35 + 0.04×0.82×0.35 = 0.2276. It reads the shared first-dose shares (`@givewell_common.proportion_of_total_penta_vaccine_efficacy_provided_by` 0.35, `…pcv…provided_by_th` 0.35; rotavirus 1 − `…rotavirus…provided` 0.15 = 0.85), and its weights and efficacies are the same as the later-doses fact's (0.4008). The two shares sum to 0.63 of an unvaccinated child's risk, as the note says.
- `unprotected_risk_ratio` = 1/(1 − 0.63×0.23 − 0.48×0.40) = 1/0.663 = 1.508. The population risk is r0 × (1 − DTP1·m1 − DTP3·m2), and DTP3 is a subset of DTP1, so the formula is right.
- `baseline_mortality_rate` is now an unvaccinated child's risk (scaled for the enrolled child), and both shares averted are worked on that basis. Nothing is counted twice between the ratio, `mortality_reduction` and `share_averted_after_doses`.
- `share_averted_after_doses` doesn't overlap `delay_years` or `benefit_midpoint_years`: the first two remove deaths that come before the doses, and the third only discounts the deaths after them.
- `variable_costs_later_years` × `scale_share_if_running` is linear in reach, so the expected cost matches the expected reach. `failure_cost_share` still reads `later_year_budget` consistently.
- The fix for `counterfactual_adj` also flows into `reach_cost_per_extra_child` (attribution 0.860), as intended.
- No other model reads the changed facts. The only grep hit, center-for-global-development's model, was a false match on the word "immunisation.".
- The relabel of `vpd_share` matches both facts' explainers.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | presentation | write-up, "Biggest uncertainties", "The effect at scale" | The round-1 #6 fix removed the publication-bias claim from `internal_validity_adj`, but the write-up still says the pooled effect comes from trials "with high heterogeneity and likely publication bias". This contradicts the model's own row ("The review cited tested for publication bias and found none (Harbord test, P = 0.34) … so neither is cut here"). It misleads the reader about why the result is cut. | Write-up text against the `internal_validity_adj` explainer. The Mekonnen 2019 quote was verified in round 1. | Replace "with high heterogeneity and likely publication bias" with "with high heterogeneity (the review that tested for publication bias found none); several measured coverage from cards or caregivers' reports". | 0 |
| 2 | medium | source | `@angola.u5_mortality_2021` (facts/angola.json) note and range; write-up "Deaths per extra child" | The fix brought in hindsight. The fact's low end (0.05) is anchored on "a later IGME edition (after the cutoff) [that] revised 2021 to 53 … from 50 (the later revision)". The write-up says Angola's under-five mortality "was revised from 69 to about 53 per 1,000 for 2021 between UN estimates". Neither was knowable on 2023-09-30, the model's `published` date. A top-10 tornado input (8th: 1.22–2.07) has its range anchored on a source the model can't use. | IGME Report 2022 (Jan 2023), statistical table, fetched: "Angola 224 205 69 3.8 …" with the interval "(29 - 137)" for 2021 and an annual rate of reduction of 3.8%. The IIMS 2015-16 gives 68 for about 2011–15. | Delete the later-revision sentences from the fact note and from the write-up. Anchor the low end before the cutoff: the IIMS's 68 (centred about 2013) carried forward at IGME's own 3.8% a year to 2021 gives 68 × 0.962^8 ≈ 50. Keep 0.069 (0.05–0.085), with the note "low: IIMS 68 for about 2013 declined at IGME's 3.8%/yr; high: towards IGME's upper interval". In the write-up, say instead "Angola's under-five mortality rests on a 2015-16 survey and a UN model whose 2021 interval is wide (29 to 137 per 1,000)". | 0 (best unchanged; range unchanged in value) |
| 3 | low | double-counting | `unprotected_risk_ratio` against `share_averted_after_doses` | The ratio that recovers an unvaccinated child's risk uses the later doses' full 0.40. The deaths averted use 0.40 × 0.88, because deaths before the doses can't be averted. The same timing holds for the average child's protection, so the ratio slightly overstates r0. | Arithmetic: 1/(1 − 0.1449 − 0.48×0.40×0.88) = 1.457 against 1.508. | `unprotected_risk_ratio = 1 / (1 - @angola.dtp1_coverage_2022 * @immunisation.first_doses_share_of_vpd_deaths_averted - @angola.dtp3_coverage_2022 * mortality_reduction * share_averted_after_doses)`, with the explainer saying so. | 1.679 → about 1.62 (−3.4%) |
| 4 | low | source | `share_averted_after_doses` | The explainer says "most pertussis deaths" come before the later doses. WHO's model of the under-five pertussis burden puts only 53% of the deaths in infants under one, with the rest at 1–4 years, mostly in Africa. The 0.88 is also given without working. A worked check on the later-doses weights comes to about 0.85–0.86, inside the range: pneumococcus 51% of the later doses' share × about 10% of deaths before 14 weeks, pertussis 16.5% × about 30%, measles 24% × about 15% before nine months, Hib and rotavirus about 10%. | Yeung et al. 2017, Lancet Infect Dis, doi:10.1016/s1473-3099(17)30390-0: "160 700 deaths … 85 900 (53%) estimated deaths were in infants younger than 1 year"; Goodson et al. 2011 (median age of confirmed measles in Africa 36 months). | Write the arithmetic into the note with these anchors and replace "most pertussis deaths" with "a large part of pertussis deaths (about half of under-five pertussis deaths are in infancy, Yeung 2017)". A best of 0.86 is defensible; 0.88 can stay with the working shown. | 0 to −2% |
| 5 | low | presentation | `variable_costs_later_years` label | The label still says "Yearly programme costs at full size", but the formula now multiplies by `scale_share_if_running`. | Model row. | Relabel it "Yearly programme costs at the reach a running charity gets, years 2 to 5 (US dollars)". | 0 |
| 6 | low | source | `counterfactual_adj` source title | The cited paper's title is "Cost-effectiveness of SMS appointment reminders in increasing vaccination uptake in Lagos, Nigeria: A multi-centered randomized controlled trial", not the title given. The quote and DOI are right. | Kawakatsu et al. 2020, Vaccine, doi:10.1016/j.vaccine.2020.07.075 (abstract, via Consensus). | Correct the title. | 0 |
| 7 | low | presentation | write-up "How this model was checked" | "Its lows … were fixed too" overstates. #16 (theoretical.url) and #17 (summaries) were left as they were, and #10 and #12 cite pages that the change log says were not opened. | changes-r1.md. | Say "most of its lows were fixed; the schedule and vaccine-price pages were cited without being opened". | 0 |
| 8 | low | presentation | `story.questions.vpd_share` | The question asks for "the diseases the later doses prevent", but the row now covers six pathogens, including influenza, which they don't prevent. | Story against the relabelled row. | Change it to "What share of child deaths in Angola come from the six main vaccine-preventable pathogens?". | 0 |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `@angola.u5_mortality_2021` | https://childmortality.org/wp-content/uploads/2023/01/UN-IGME-Child-Mortality-Report-2022.pdf | verified | Statistical table: "Angola 224 205 69 3.8 …", 2021 interval (29 - 137). The low end's anchor is post-cutoff; see #2. |
| `counterfactual_adj` | https://doi.org/10.1016/j.vaccine.2020.07.075 | verified (quote), title wrong (#6) | "significantly higher (p < 0.001) by 4.8% - 6.0% than that in the control group, consistently across all the five different timings (… 3 months after appointment dates)". |
| `internal_validity_adj` | https://doi.org/10.1186/s13643-019-1054-0 | verified in round 1 | Harbord P = 0.340. |
| `@immunisation.first_doses_share_of_vpd_deaths_averted` | shared givewell_common dose shares | verified (arithmetic 0.2276) | Judgment worked from shared facts. |
| `share_averted_after_doses` | https://doi.org/10.1016/s2214-109x(18)30247-x | verified in round 1 (quote, 1–59 months); see #4 | Also checked against Yeung 2017 (pertussis deaths by age) and Goodson 2011 (measles age in Africa). |

## Drivers
1. `$missing_data_discount` (shared slider, 0.34–3.36): not the builder's.
2. `@immunisation.reminder_completion_rr` (estimate, verified; 0.57–2.59).
3. `share_cohort_enrolled` (judgment with a named reference class; 0.75–2.68).
4. `@immunisation.later_doses_share_of_vpd_deaths_averted` (judgment worked from the shared efficacies; 0.95–2.59).
5. `@angola.vpd_share_u5_deaths` (judgment; 1.01–2.46).

What would most improve the model is still one Angola-specific source on deaths by pathogen (WHO/MCEE or GBD 2019 country cause fractions, both before the cutoff), used for both shares averted and for `vpd_share`. The result is now ×5.2 the cause median. That is within 10×, and the rise from round 1 is traced to the six fixes. The joint low–high on the model's own ranges is 0.13–9.1.

Blind-rule notes: nothing from the incubator's report on this idea, any evaluator's assessment of an organisation running it, any such organisation's pages, or charityevals.org was read. Every Consensus search used year_max 2023. The papers used are dated 2011–2020. One result, Sbarra 2023 (March 2023, before the cutoff), was seen and not used. The IGME report used was published in January 2023. The post-cutoff IGME revision that the model cites was not opened; it is reported as finding #2.

Counts: high 0, medium 2, low 6
