# Audit: the-trevor-project-charityevals, round 2
Result: 5.180e-5 wellby/$ = 0.003381 years of healthy life per 1,000 dollars (range 0.000824–0.01518, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.9356 (×0.0036). Verdict: fix needed.
Model-sha: 071378d583607f0be168576f10211ea1d04d1676e46415eda8cf62ebd559fda1
Rules: 0.5.1
Scope: unchanged since round 1 and not re-audited (round 2 is a scoped check). The model covers the Crisis Services column of the audited FY2025 accounts, $54.7M of $59.7M programme spending. Research and Advocacy and Education are in the sister model.
Preflight: pass. Two lows: generated/distributions.json and generated/usage.json are stale; run `npx tsx scripts/summaries.ts`.
Previous round: H1 (evidence doubt counted twice) resolved. H2 (contacts_per_person mis-anchored, repeat contacts credited nothing) resolved. M3 (deaths cut by the wellbeing evidence step) resolved.

Checked against `git diff da19848d f688f0d9` and the current model:

- **H1, resolved.** `cri_evidence_adj` is now 0.8 (0.5–1) and covers publication and small-study bias only. The transfer doubt is left to `initial_effect_sd` (0.15 against 0.19). The explainer restates the implied multiple (0.12 SD, 0.63 of the adolescent figure). That arithmetic checks: 0.15 × 0.8 = 0.12, and 0.12 ÷ 0.19 = 0.63.
- **H2, resolved.** `contacts_per_person` is 4 (2.7–8), sourced to AR FY2025 p. 9. I re-fetched that page and the quote is exact. The Erlangsen sentence now gives the right figures (526,533 calls by 31,317 callers over 3.5 years). The new judgment `repeat_contact_credit` is 0.25 (0–0.6). The new row `contact_episodes_per_person = 1 + (contacts_per_person − 1) × repeat_contact_credit` is read by both `sd_years_per_person` and `deaths_averted_per_person`. The explainers of `effect_duration_years` and `cri_implementation_adj` are updated. The range holds up when checked: if volunteers take each conversation at random, every young person has at least a 35% chance of reaching one. That gives at most 51K ÷ 0.35 ≈ 146K young people, so at least 2.7 contacts each. If every young person reached a volunteer, it is 390K ÷ 51K ≈ 7.6 contacts each.
- **M3, resolved.** `deaths_total_adj` is the crisis adjustments without `cri_evidence_adj`, read by `uov_valued_outside_wellbys`. The explainer of `share_excess_removed` says its range carries the evidence doubt.
- **Lows from round 1:** fixed as described: `network_988_share` is a formula 0 with its reason, `gift_to_grant_years` is 0.4 (0.13–0.7) with notes 13 and 14 (both re-verified), and the Erlangsen and survey wording, the TrevorSpace note and the write-up are updated. The CDC/WHO re-sourcing was declined. The rate is now the shared fact `@united_states.suicide_rate_15_24`, with the same value and the Marcotte source that round 1 verified. Reading a shared fact is never a finding.
- **New problems from the changes:** one medium (finding 1) and two lows.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | presentation | story.questions (cri_evidence_adj, repeat_contact_credit) | The story still asks the question H1 moved. `cri_evidence_adj`'s question is "How far do trials of other one-session help apply to a crisis line?" That is the transfer question, which now sits in `initial_effect_sd`. The row now holds only publication bias. A reader who answers the question as worded re-applies the transfer discount on the slider, which brings back the double count that H1 removed. The new judgment `repeat_contact_credit` is now the 5th tornado driver (0.00196–0.00538), above `cri_evidence_adj` (10th), and it has no question. docs/story.md says the questions are the top 3–7 inputs. | Model `story.questions`; the explainer of `cri_evidence_adj`; audit-model tornado. | Reword `cri_evidence_adj`'s question to "How much do published trials of one-session help overstate its effect?" (or drop it, since it is 10th). Add `"repeat_contact_credit": "When a young person reaches out again, how much does that conversation add, compared with the first?"`. | none at defaults; the page's sliders |
| 2 | low | presentation | write-up, "What drives the result" | The range is stale: "How many times each young person reaches out (1.5 to 5 contacts)". The row is now 2.7 to 8. | writeups/the-trevor-project-charityevals.md line 36. | Write "(2.7 to 8 contacts)", or use `{{row:contacts_per_person}}` with its range. Add the repeat-contact credit (0 to 60%) as a driver, since it is now 5th. | none |
| 3 | low | presentation | contacts_per_person | The explainer's reason for the floor doesn't hold. "A floor for all contacts, since young people who reach out often also reach staff" fails if young people who only ever reached staff made one contact each. The 2.7 is a floor only if volunteers take each conversation at random (each young person has at least a 35% chance of reaching one, so there are at most 146K young people). Also, the 35% is the US share, applied to the 390K that includes Mexico (40%), which is a trivial difference. | AR FY2025 p. 9; arithmetic above. | Say: "if volunteers take conversations at random, each young person has at least a 35% chance of reaching one, so there are at most 146,000 young people and at least 2.7 contacts each; if every young person reached a volunteer, 7.6". | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| contacts_per_person (new source) | https://storage.googleapis.com/trevor-web-public/2026/08/903d573e-ttp_fy2025_annualreport.pdf | verified | p. 9: "engaged with 35% of crisis conversations in the U.S. and 40% in Mexico … supporting 51K+ youth"; "390K+" contacts. |
| gift_to_grant_years (new quote) | https://storage.googleapis.com/trevor-web-public/2026/08/0b8bc890-fs-thetrevorproject-073125-short-final-signed.pdf | verified | Note 13: "WITHIN ONE YEAR $ 9,136,527". Total net assets 39,665,761. Note 14: "one-time $45 million philanthropic gift". |
| @united_states.suicide_rate_15_24 (moved fact) | https://docs.iza.org/dp19038.pdf | verified in round 1 | Same value, quote and page as round 1's `youth_suicide_rate`. |

## Drivers
1. `$missing_data_discount` (shared slider).
2. `effect_duration_years` (judgment, 0.15–1): anchored on Schleider and Weisz and on Gould et al.
3. `$daly_per_wellby` (shared).
4. `initial_effect_sd` (judgment, 0.05–0.3): anchored on the single-session meta-analysis. It now carries the transfer doubt alone.
5. `repeat_contact_credit` (new judgment, 0–0.6): anchored on single-session trials and on Erlangsen's frequent callers. It has no reference class beyond these. A follow-up of repeat contacters would pin it down.

The result went from 0.00215 to 0.00338 (+57%). Round 1 estimated about +55% for its three fixes together: about +32% for H1(a), +9% for H2 and +14% for M3, which multiply to about 0.0033. The mechanical far-below flag (×0.0036 of the cause's median) was traced in round 1 to cost and effect per person, not to scope or counting. It is unchanged in kind: the rich-country wellbeing builds sit at 0.0015–0.0026. What would most improve the model is still Trevor's count of unique young people across all its contacts.
