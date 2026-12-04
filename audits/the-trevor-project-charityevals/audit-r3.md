# Audit: the-trevor-project-charityevals, round 3
Result: 5.180e-5 wellby/$ = 0.003381 years of healthy life per 1,000 dollars (range 0.000824–0.01518, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.9356 (×0.0036). Verdict: pass.
Model-sha: f355052acca740860f1c44ec400fe35d771603828f397616512caab395bf9e7a
Rules: 0.5.1
Scope: unchanged since round 1 and not re-audited (round 3 is a scoped check). The model covers the Crisis Services column of the audited FY2025 accounts, $54.7M of $59.7M programme spending. Research and Advocacy and Education are in the sister model.
Preflight: pass. I re-ran it on the committed model (cc8f6963) and got the same output as the given preflight-r3.txt. Two lows: generated/distributions.json and generated/usage.json are stale; run `npx tsx scripts/summaries.ts`. The site-wide `npm run check` did not finish inside 10 minutes, so I didn't run it to the end. The changes are only question wording, an explainer and the write-up, with no story arithmetic.
Previous round: M1 (the story asked the transfer question on `cri_evidence_adj`, and `repeat_contact_credit` had no question) resolved.

Checked against `git diff f688f0d9 cc8f6963` and the current model. No value changed, and the result, range and tornado are the same as in round 2.

- **M1, resolved.** `story.questions.cri_evidence_adj` now reads "How much do published trials of one-session help overstate its effect?" That matches the row's explainer, which covers publication and small-study bias only, so answering the question no longer re-applies the transfer discount that `initial_effect_sd` carries. `story.questions.repeat_contact_credit` now asks "When a young person reaches out again, how much does that conversation add, compared with the first?" That matches the row, a share of a first contact's effect (0 to 60%), and the row is 5th in the tornado.
- **Lows from round 2, fixed.** The write-up's drivers now give 2.7 to 8 contacts and add the repeat-contact credit (0 to 60%). Both match the rows. The floor reasoning in the `contacts_per_person` explainer now uses the random-assignment argument: at most about 146,000 young people, so at least 2.7 contacts each, and 7.6 if every young person reached a volunteer. It also notes the US 35% share against Mexico's 40%. The arithmetic checks: 51,000 ÷ 0.35 ≈ 146,000, 390,000 ÷ 146,000 ≈ 2.7, and 390,000 ÷ 51,000 ≈ 7.6.
- **Sister model.** The advocacy receipt (`audits/the-trevor-project-charityevals-advocacy/audit-r2.md`) has Model-sha a52ea201…4009. That matches what `npx tsx scripts/audit-receipt.ts the-trevor-project-charityevals-advocacy` prints for the model as it is now. Not re-audited.
- **New problems from the changes:** no high or medium, three lows.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | story.questions | There are now 8 questions. docs/story.md asks for the 3–7 inputs that move the result most. The 8th driver, `other_line_effect_vs_trevor` (0.00427–0.00249), has no question. `cri_evidence_adj` (10th) and `contacts_per_person` (11th) do have one. | audit-model tornado; docs/story.md "Questions". | Drop the `cri_evidence_adj` and `contacts_per_person` questions, which leaves 6. Optionally add `"other_line_effect_vs_trevor": "How much does a conversation on another line help, compared with one on Trevor's?"`, which makes 7. | none |
| 2 | low | presentation | contacts_per_person | The explainer has a typo: "supported 51,000 young people, If volunteers take…" (a comma before a capital, so it reads as a run-on sentence). | Model explainer of `contacts_per_person`. | Change it to "supported 51,000 young people. If volunteers take…". | none |
| 3 | low | presentation | generated/ | Two lows carried over from preflight: distributions.json and usage.json are stale. | preflight-r3.txt. | Run `npx tsx scripts/summaries.ts`. | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| (none new) | | | No source, quote or value changed in this round. contacts_per_person's AR FY2025 p. 9 quote was verified in round 2, and its text is unchanged. |

## Drivers
1. `$missing_data_discount` (shared slider).
2. `effect_duration_years` (judgment, 0.15–1).
3. `$daly_per_wellby` (shared).
4. `initial_effect_sd` (judgment, 0.05–0.3). It carries the transfer doubt alone.
5. `repeat_contact_credit` (judgment, 0–0.6).

These are unchanged from round 2. The far-below flag (×0.0036 of the cause's median) was traced in round 1 to cost and effect per person, not to scope or counting. What would most improve the model is still Trevor's count of unique young people across all its contacts.

Re-stamped (4 Dec 2026), rule double-counting-2026-12: a discount applied twice is applied once (double-counting audit, 4 Dec 2026): evidence_adj is 1 where no study measures the effect (2.12), counterfactual_adj asks only about the years counted (Convention 5), one next-dollar figure per average (2.10), evaluator credit shares re-judged without the adopters (2.24). Mechanical: headline unchanged, against the tree before the rule.
