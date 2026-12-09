# Audit: the-trevor-project-charityevals-advocacy, round 2
Result: 2.214e-6 daly/$ = 0.002214 years of healthy life per 1,000 dollars (range 0.000393–0.0113, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.936 (×0.0024). Verdict: pass.
Model-sha: 12495620164ae3f4bf7f53bd84ab6ad4c8239ec0fcda09cf3140f277a457a023
Rules: 0.5.1
Scope: unchanged from round 1. The Research ($2,101,466) and Advocacy and Education ($2,856,345) columns of the audited statement of functional expenses, fiscal year to 31 July 2025, less donated legal work and advertising; cost with overhead $4.61M. Crisis services ($54.7M) are in the sister model. No programme is missing.
Preflight: pass (preflight-advocacy-r2.txt: two low lines, generated/distributions.json and generated/usage.json out of date; run `npx tsx scripts/summaries.ts`). No blocking line.
Previous round (scoped verification of `git diff da19848d f688f0d9`):
- H1 `law_counterfactual_adj` asked two questions: **resolved**. The label now asks only whether a defeated bill "would have become law that session without the campaigns". The explainer drops the bills-return cut and names `$win_years_counted` for later passage. The best is 8% (2–24%), anchored on the 15% of tracked bills not defeated (Annual Report FY2025 p. 16, "Defeated 85%"), with passage judged to rise to about 22% without the campaigns. The range maps to passage of 17–35%; the arithmetic checks.
- H2 suicides not built from the treated population's rate: **resolved**. `law_deaths_per_person_year = youth_suicide_rate * tgnb_suicide_rr * law_attempt_increase * deaths_follow_attempts`. `youth_suicide_rate` reads the new shared fact `@united_states.suicide_rate_15_24` (14 per 100,000, 11–16). The sister model reads the same fact (its line 827), so the two models count suicides one way. `tgnb_suicide_rr` is 3.5 (2.0–6.3) from Erlangsen et al. 2023. `tgnb_attempt_rate` and `deaths_per_attempt` are gone from the chain; the attempt rate is kept only as a cross-check in the explainer. The baseline is now 49 per 100,000, not 70.
- M3 `law_attempt_increase` mismatch: **resolved**. Now `kind: "judgment"`, best 0.33 (0.07–0.72). It is anchored in the explainer on the full 13–24 sample's 38–44% from the second year, cites the Trevor press release with that quote (verified), and notes that the top end rests on few states.
- M4 `law_attribution_share_shared` without figures: **resolved**. It is now computed as Trevor's policy spending over everyone's: `(adv_spend − adv_legal × inkind_legal_share) × trevor_policy_share`, against the donated legal work, `coal_state_policy_share` × six co-advocates' 990 programme spending ($86.5M, all six verified below), and `coal_others` ($15M). Trevor's share is 2.3% (2.29% at the model's values, against 3% before). The donated legal work counts on the others' side and is off the cost, which follows Convention 2 and is not a double cut. A quick check of HRC's and HRCF's 990s found no large grants between the two (HRC c4 domestic grants $0.51M; HRCF $1.54M), so the six figures don't double count each other materially.

No new high or medium was introduced by these changes. The lows below are new, or are details of the fixes; they are the builder's to fix and don't reopen a round.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | `years_of_impact` | The explainer still says "Bills defeated are often brought back the next session; that is in the counterfactual below". That is the opposite of the H1 fix: the counterfactual's explainer now says later passage is in `$win_years_counted`. | Both explainers. | Replace the sentence with "Whether and when a defeated bill would pass later is this figure, the site's shared one; the counterfactual below asks only about this session." | none |
| 2 | low | source | `deaths_follow_attempts` (new, 0.8, 0.5–1) | A new judgment with a reason but no anchor. The same Danish study gives one: transgender people's suicide attempts run at 7.7× others', their suicide deaths at 3.5×. So a raised attempt rate carries through less than proportionally (ln 3.5 / ln 7.7 = 0.61). The death part is about a third of the result. | Erlangsen et al. 2023 abstract: "498 ... vs 71 ... (aIRR, 7.7)" and "75 ... vs 21 ... (aIRR, 3.5)". | Name that anchor in the explainer and re-judge the best at about 0.6 (0.4–1), or say why 0.8 stays. | about −8% at 0.6 |
| 3 | low | source | `coal_others`, `coal_state_policy_share` | `coal_others` files the National Center for Lesbian Rights among groups "without a 990". NCLR is a 501(c)(3) that files its own 990 (the index lookup here didn't find the EIN). `coal_state_policy_share` (25%, 10–40%) names no figure, but HRC's 990 Part III splits its programmes, e.g. "Public policy, education & training" $4.39M and membership mobilisation $11.98M. Alone, the share moves Trevor's share from 3.4% (at 10%) to 1.7% (at 40%). | HRC 990 (period 202503) Part III; row explainers. | Read NCLR's latest 990 with `scripts/irs-990.py <EIN> --summary` and add it as `coal_nclr_programme` under `coal_state_policy_share`, taking it out of `coal_others`. Anchor `coal_state_policy_share` on HRC's Part III policy line over its programme total, in the explainer. | ±(+30% / −15%) across the share's range; a few % for NCLR |
| 4 | low | presentation | `law_counterfactual_adj` explainer | "15% became law" overstates the source. The report says "Defeated 85% of tracked anti-LGBTQ+ bills", and the remaining 15% may include bills still pending or carried over. | Annual Report FY2025 p. 16. | Write "at most 15% became law (the 85% defeated leaves 15% passed or pending)", or cite a tracker's count of passed bills. | none |
| 5 | low | presentation | `summary`, write-up "How the impact happens" | Both still give the law effect as "7-72%", the under-18 range. The model now uses the full sample's 38–44% (best 33%). | Summary; writeups/the-trevor-project-charityevals.md. | Say "by 38-44% across 13- to 24-year-olds (7-72% for under-18s)", or use `{{row:law_attempt_increase}}`. | none |
| 6 | low | units | `youth_suicide_rate` applied to 13–24 | The 15–24 rate is applied to 13- and 14-year-olds too, whose rate is well below 14 per 100,000. They are about a tenth of the counted population. | Williams Institute age shares; Marcotte p. 20 (15–24 only). | Say in the explainer that the 15–24 rate stands in for 13–24, or weight a 10–14 rate for the 13–14 share. | about −2% |
| 7 | low | presentation | write-up, "How this model was checked" | "A verification round follows" goes stale with this round. | Write-up. | Replace with the round 2 outcome. | none |

The previous round's lows were not re-audited. In passing: 5 (death chain split out of `law_evidence_adj`, now 0.75), 8 (`dalys_direct * law_total_adj` in `outcome_total`), 9 (`res_others_share` on the law branch only), 10 (write-up reworded without typed figures) and 11 (`law_implementation_adj` no longer cites duplicate laws) are done.

Peers (audit note, not site text): audit-model's far-below flag (×0.0024 of the global-health median) is unchanged in kind from round 1. Among rights-advocacy builds, 0.0022 sits mid-pack. The gap comes from a US population's small per-person gains and the law branch's credit stack (counterfactual 8% × co-advocate share 2.3% × mobiliser 30% × missing data 50% × evidence 0.75, total 0.00025). Both follow the site's rules.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| @united_states.suicide_rate_15_24 | https://docs.iza.org/dp19038.pdf | verified | "average (annualized) suicide rate for youth 15-24 years old was 14 per 100,000" |
| tgnb_suicide_rr | https://pubmed.ncbi.nlm.nih.gov/37367977/ (abstract via Europe PMC) | verified | "75 for transgender vs 21 ... (aIRR, 3.5; 95% CI, 2.0-6.3)"; recent periods 2.8 |
| law_attempt_increase | https://www.thetrevorproject.org/blog/anti-transgender-laws-cause-up-to-72-increase-in-suicide-attempts-among-transgender-and-nonbinary-youth-study-shows/ | verified | "Across the full sample ... ages 13-24, an increase in suicide attempt rates of 38% to 44% was observed." |
| law_counterfactual_adj (anchor) | Annual Report FY2025, p. 16 | verified in round 1 | "Defeated 85% of tracked anti-LGBTQ+ bills" (finding 4 on the 15%) |
| coal_hrc_programme | IRS TEOS e-file, EIN 521243457, period 202503 (scripts/irs-990.py) | verified | programme service expenses 36,427,779 |
| coal_hrcf_programme | EIN 521481896, period 202503 | verified | 18,259,803 |
| coal_lambda_programme | EIN 237395681, period 202512 | verified | 19,212,491 |
| coal_eqfed_programme | EIN 810670152, period 202512 | verified | 532,086 |
| coal_efi_programme | EIN 810670151, period 202512 | verified | 4,250,252 |
| coal_glad_programme | EIN 042660498, period 202603 | verified | 7,866,224 |

## Drivers
Tornado after the shared sliders (`$missing_data_discount`, `$mobiliser_share`, `$win_years_counted`, `$daly_per_wellby`):
1. `law_counterfactual_adj`: judgment, 8% (2–24%), now anchored on the share of tracked bills not defeated. It gives 0.00092–0.0057.
2. `@next_dollar.the_trevor_project`: estimate, sourced and dated (round 1).
3. `ls_gain_per_person_year`: judgment anchored on Hatzenbuehler et al.
4. `trn_youth_per_adult`: judgment with no outcome study (training branch).
5. `trevor_policy_share` (judgment, 30–70%) and `law_attempt_increase` (judgment anchored on 38–44%).

What would most improve the model: a tracker's count of anti-transgender bills passed against introduced in the 2025 sessions, to firm up the counterfactual's anchor; a split of Trevor's advocacy and education column between advocacy and training (headcount or timesheets) for `trevor_policy_share`; and outcome data on the trainings.

Re-stamped (28 Nov 2026): Round 2 lows fixed in wording only (years_of_impact, law_counterfactual_adj and youth_suicide_rate explainers, summary's effect range); values unchanged. Mechanical: headline unchanged, against f688f0d9.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline unchanged, against the tree before the rule.
