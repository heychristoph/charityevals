# Audit: law-following-ai-eval-charityevals, round 6 (re-verification of rule ai-harms-healthy-years)
Result: -0.01605 years of healthy life per $1,000 (range -0.02815 - 9.463e-4, 79% of draws at or below zero); 0.002005 before the rule.
Verdict: fail
Model-sha: a4a4832315f5519f1574c9dabf45cdbc0f93795af6d2a532d387b732913f1c2e
Rules: 0.15.1
Scope: the rule ai-harms-healthy-years (`git diff 61efceb0 HEAD` on the model and write-up): the speedup block, the harm and good shares in the outcome formulas, the removed speedup_harm_share, the capabilities_dollars_per_dollar category, and whether the write-up still reads true. No source or scope re-audit.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | write-up | writeups/law-following-ai-eval-charityevals.md line 54 | Table cell "Harm: law-abiding agents are easier to deploy; legal environments used for capabilities | in a catch-all | about 2% | -2.5%" names the removed share. | Change the last cell to "counted in healthy years (speedup_dalys), {{row:capabilities_dollars_per_dollar}} of capabilities investment per dollar". | Page claim wrong; no model change. |
| 2 | low | write-up | writeups/law-following-ai-eval-charityevals.md | The result is now negative (-0.016) but nothing on the page says the harms exceed the good at the best guess; line 5 gives only {{result}} and the range. | Add one sentence on why the sign is negative (speedup_dalys -70 against modelled good +10). | None. |
| 3 | low | template | ai_deaths_per_million, bio_deaths_per_million, nuclear_deaths_per_million | The template-fixed explainers still say "its backfire step included". True for pandemic and nuclear, no longer for AI. Identical in every AI model, so it is a template text, not this model. | Edit the template row explainer for ai_deaths_per_million (and ai_future_per_million) to say the AI cut has no backfire step. | None. |

## Checks
- Idea: base cost_total * scale_share_if_running, success_adj in speedup_dalys; safety_washing_share (audits -5%).
- Result below zero is a possible outcome under the rule; the write-up does not claim otherwise.
- Rule applied as written: the speedup block rows (speedup_safety_dollars_lost, speedup_deaths_per_million, speedup_future_per_million, speedup_deaths_added, speedup_future_lost with never_started, speedup_future_animal with side_effect added, speedup_uov, speedup_dalys_from_uov, speedup_dalys) match the reference block formula for formula; `+ speedup_dalys` is in outcome_total; speedup_harm_share is gone from the outcome formula.
- Nothing else changed: every other row, and the top-level fields other than gaps and routes, are identical to 61efceb0 (rows diffed by id); gaps and routes only repoint speedup_harm_share to capabilities_dollars_per_dollar / speedup_dalys.
- Recomputed: speedup_safety_dollars_lost = speedup_base_dollars x capabilities_dollars_per_dollar x 3e9 / 7.25e11 x 3, matches the engine; headline equals the inventory table "after" figure.
- Plausibility of capabilities_dollars_per_dollar: 0.5 (0.05 - 8), shared safety-evals figure; a benchmark of agents' law-following that developers may train on, with the write-up itself noting legal environments reused for capabilities. Right category; the upper range covers the training-target case.
- audit-model (`npx tsx scripts/audit-model.ts law-following-ai-eval-charityevals`): exit 0, no high finding. audit-receipt prints the Model-sha above.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| (none) | - | - | Scoped round: no source or number of the model changed except through the rule. |

## Drivers
capabilities_per_dollar_safety_evals (0.0007 to -0.295), ai_misuse_cost_share, ai_catastrophe_chance, ai_misuse_catastrophe_cut_per_million.
