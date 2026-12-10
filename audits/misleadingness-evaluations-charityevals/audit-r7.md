# Audit: misleadingness-evaluations-charityevals, round 7 (re-verification of rule ai-harms-healthy-years)
Result: 0.006243 years of healthy life per $1,000 (range -1.285 - 0.1666, 62% of draws at or below zero); 0.01905 before the rule.
Verdict: fail
Model-sha: 8d686093c9e6252d6bee3c2c6a4d8cd3cb141b7c040208a4679f5d452d44d5ef
Rules: 0.15.1
Scope: the rule ai-harms-healthy-years (`git diff 61efceb0 HEAD` on the model and write-up): the speedup block, the harm and good shares in the outcome formulas, the removed speedup_harm_share, the capabilities_dollars_per_dollar category, and whether the write-up still reads true. No source or scope re-audit.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | write-up | writeups/misleadingness-evaluations-charityevals.md line 43 | Table cell "Harm: more reliable models on hard-to-check work speed capabilities | in a catch-all | under 1% | -5%, in the harm share" names the removed share. | Change the last cell to "counted in healthy years (speedup_dalys), {{row:capabilities_dollars_per_dollar}} of capabilities investment per dollar". | Page claim wrong; no model change. |
| 2 | low | capabilities_dollars_per_dollar | misleadingness-evaluations-charityevals | Shared safety-evals figure 0.5. The idea's own theory of change is that companies train models on the score; a training target for making models better at hard-to-check work (the write-up says it also speeds AI research) is nearer the capability-evals figure. Not clearly wrong. | Consider 1 (0.1 - 15), with the reason; or add the reason to the explainer for keeping 0.5. | Result 0.0062 would become -0.0125 at 1. |
| 3 | low | audit-model | misleadingness-evaluations-charityevals | audit-model medium far-below (0.0062 is 0.013 x cause median). Explained by the speedup term (-98 of 100 pre-alumni healthy years). | None. | None. |

## Checks
- Idea: base cost_total * scale_share_if_running, success_adj in speedup_dalys; safety_washing_share (audits -5%) in outcome_without_alumni (the model's name for outcome_before_alumni); outcome_total = outcome_without_alumni + alumni_value + speedup_dalys.
- Rule applied as written: the speedup block rows (speedup_safety_dollars_lost, speedup_deaths_per_million, speedup_future_per_million, speedup_deaths_added, speedup_future_lost with never_started, speedup_future_animal with side_effect added, speedup_uov, speedup_dalys_from_uov, speedup_dalys) match the reference block formula for formula; `+ speedup_dalys` is in outcome_total; speedup_harm_share is gone from the outcome formula.
- Nothing else changed: every other row, and the top-level fields other than gaps and routes, are identical to 61efceb0 (rows diffed by id); gaps and routes only repoint speedup_harm_share to capabilities_dollars_per_dollar / speedup_dalys.
- Recomputed: speedup_safety_dollars_lost = speedup_base_dollars x capabilities_dollars_per_dollar x 3e9 / 7.25e11 x 3, matches the engine; headline equals the inventory table "after" figure.
- Plausibility of capabilities_dollars_per_dollar: 0.5 (0.05 - 8), shared safety-evals figure; see the low finding.
- audit-model (`npx tsx scripts/audit-model.ts misleadingness-evaluations-charityevals`): exit 0, no high finding. audit-receipt prints the Model-sha above.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| (none) | - | - | Scoped round: no source or number of the model changed except through the rule. |

## Drivers
capabilities_per_dollar_safety_evals (0.023 to -0.276), ai_extinction_cut_per_million, ai_misuse_catastrophe_cut_per_million, mobiliser_share.
