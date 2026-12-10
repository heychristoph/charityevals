# Audit: continual-learning-evals-charityevals, round 3

Result: 4.137e-5 daly/$ = 0.04137 years of healthy life per 1,000 dollars (range 0.000–0.4648, 20% of draws at or below zero, as audit-model prints them: the page's). Verdict: pass.
Model-sha: 413101caac33df45e118dcb05a081c6b808e71237c7c8bbcdd15e4a17903403b
Rules: 0.9.0
Scope: unchanged. This is an idea model (`theoretical`) of the owner's pitch: a small US team re-runs safety evaluations on systems that change after release. This round is a scoped verification of round 2's two mediums and of the changes made for them (builder's notes: /tmp/fixnotes/continual-learning-evals-charityevals.md). The changes touch a top-5 driver (`ai_misuse_cost_share` 0.1 → 0.08). The result matches the builder's notes: 0.0501 → 0.0414.
Preflight: pass. One low: generated/distributions.json is again reported out of date (re-run `npx tsx scripts/summaries.ts` after the last edit; concurrent shared-fact edits may be the cause). audit-model raises one low: the spread is 2,313× on the model's own ranges, and the summary says so. The INV-14 waiver for this model is gone from src/engine/normalization-waivers.json, and the checks still pass.
Previous round:
- M1 (the reasons given for not modelling the misuse-only version did not hold): **resolved**. Write-up line 58 now uses the suggested wording. The table cell (line 52) reads "about seven times the modelled result (twice at the low end of uptake); not the owner's idea, and modelled as his version". The `routes` note gives the 7× and the 2× at uptake 0.25, prices the crowding as a counterfactual of 0.2, and makes the owner's idea the deciding reason. "Its premise fails" and the unsized uptake sentence are gone. One knock-on of M2 is left: the modelled result fell 17%, so the ratios are now about 8.6× and 2.4× (finding 1, low).
- M2 (memory drift counted at the misuse cut): **resolved**. The `ai_misuse_cost_share` explainer applies the Qi reasoning to per-user memory and carries the arithmetic: 15–20% × two thirds × three quarters ≈ 7.5–10%, so 0.08 (0.04–0.2). The low and high ends have stated reasons. "Memory" is removed from the misuse surfaces in `ai_misuse_counterfactual_adj` (which now points to the cost-share row) and in `misuse_learning_deployed_share`'s explainer. Routes[1] now says five sixths. I checked that: the misuse part is 0.438 × 0.08 / 0.0414 ≈ 0.85 of the result. The new cross-check against `@catastrophe.ai_safety_grants_misuse_share` is accurate: the fact is 0.08 (0.04–0.15). Tornado: 0.024–0.094. Write-up lines 30 and 111 are updated. One stray "memory" is left in the write-up (finding 2, low).

No new high or medium.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | `routes` misuse-only version note; writeups/continual-learning-evals-charityevals.md lines 52, 58, 111 | The "about seven times / twice at low uptake" figures were sized against the old result, 0.0501. The modelled result is now 0.0414, while the misuse-only version's quick estimate (≈0.355; ≈0.099 at uptake 0.25) does not depend on the misuse share. That makes the ratios about 8.6× and 2.4×. The page still understates how much higher the alternative scores. The direction and the conclusion are unchanged. | The result is linear in the misuse share: tornado 0.04 → 0.02385 and 0.2 → 0.09392, so ≈ 0.0063 + 0.438 × share. 0.355 / 0.0414 = 8.6; 0.099 / 0.0414 = 2.4. | Change "about seven times" to "about eight to nine times" and "twice" to "about two and a half times" in the routes note and on lines 52, 58 and 111. | none (text only) |
| 2 | low | presentation | writeups/continual-learning-evals-charityevals.md line 70 | The reason given for `misuse_learning_deployed_share` still reads "hosted systems already change through fine-tuning, memory and updates". Memory no longer counts towards the misuse part. | Line 70; compare the row's explainer, which names only fine-tunes and updates. | Change it to "through fine-tuning and updates". | none |
| 3 | low | presentation | generated/distributions.json | Preflight reports the simulation as out of date. | Preflight, re-run this round. | Run `npx tsx scripts/summaries.ts` after the last edit. | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `ai_misuse_cost_share` | https://arxiv.org/abs/2310.03693 | verified in round 1 | Unchanged. The same reasoning now also covers memory. |
| `ai_misuse_counterfactual_adj` | https://community.openai.com/t/fine-tuning-safety-evaluation-error/1362213 | verified in round 2 | Unchanged. The Circuit Breaker Labs item (410) is dropped, as round 2's low asked. |
| `misuse_learning_deployed_share` | Microsoft Learn, fine-tuning safety evaluation | verified in round 2 | Unchanged. |
| `ai_misuse_cost_share` cross-check | facts/catastrophe.json `ai_safety_grants_misuse_share` | checked | 0.08 (0.04–0.15), as the explainer says. |

## Drivers
1. `ai_catastrophe_chance` (shared slider): 0.0031–0.41.
2. `@catastrophe.ai_misuse_catastrophe_cut_per_million` (shared estimate): 0.0097–0.36.
3. `mobiliser_share` (shared): 0.0069–0.14.
4. `win_years_counted` (judgment): 0.0089–0.13.
5. `eval_uptake_adj` (judgment, 0.25–2.5): 0.011–0.11. There is still no counted reference class for it, a low carried over from round 1.

What would most improve the model: anchor `eval_uptake_adj` on how often outside evaluations have entered companies' frameworks, and refresh the misuse-only ratios to the current result.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline unchanged, 1 row changed, against the tree before the rule.
