# Audit: epoch-ai-charityevals, round 9 (re-verification of rule ai-harms-healthy-years)
Result: -0.006014 years of healthy life per $1,000 (range -0.01012 - 0.001240, 59% of draws at or below zero); 0.03785 before the rule.
Verdict: fail
Model-sha: 7a0a3593b9f638f4cac0b362e5795670bcfc954e30b8a95720194699f4dc2c2e
Rules: 0.15.1
Scope: the rule ai-harms-healthy-years (`git diff 61efceb0 HEAD` on the model and write-up): the speedup block, the harm and good shares in the outcome formulas, the removed speedup_harm_share, the capabilities_dollars_per_dollar category, and whether the write-up still reads true. No source or scope re-audit.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | write-up | writeups/epoch-ai-charityevals.md line 39 | "Speeding up AI subtracts 9%: about 30% of the value of the work it concerns" describes the removed capped share (speedup_harm_share -0.09). The harm is now {{row:capabilities_dollars_per_dollar}} of capabilities investment per dollar, counted in healthy years, and it exceeds the good at the best guess. | Replace the sentence with: "Speeding up AI is counted in healthy years, not as a share: each dollar of the work is worth {{row:capabilities_dollars_per_dollar}} of capabilities investment ({{range:capabilities_dollars_per_dollar}}), which at the best guess loses more safety work than the work adds, so the result is below zero." Keep the benchmarks/Mechanize sentence. | Page claim wrong; no model change. |
| 2 | medium | write-up | writeups/epoch-ai-charityevals.md lines 47, 53-57 | Typed sensitivities are the old model's: line 47 "its speed-up harm is among the family's largest ... about 73% of the result" (a share of a result that is now negative); line 53 "0.0029 to 0.38"; line 54 "0.013 to 0.29"; line 55 "At none the result is 0.010; at 8% of spending it is 0.14"; line 56 "speed-up harm runs from -1.5% to -18%"; line 57 "Long-run ... about 0.31". Recomputed with the engine: chance 0.38% to 50% gives -0.00046 to -0.0601; misuse-cut range gives 0.0062 (at the low end) to -0.128 (at the high end, since a bigger cut also raises the safety work the speedup destroys); at no misuse work -0.045, at 8% 0.1385; capabilities_dollars_per_dollar 0.5 to 50 gives 0.046 to -0.689; Long-run value set 0.188. | Retype lines 53-57 with these figures and say the result is negative at the best guess in 59% of draws; drop the 73% share sentence or restate it for the AI-work total. | Page claims wrong; no model change. |
| 3 | low | capabilities_dollars_per_dollar | epoch-ai-charityevals | Judged 4 (0.5 - 50), twice the shared capability-evals figure. Defensible: FrontierMath and the Capabilities Index are the race's scoreboard, and Epoch's paid work for labs and investors adds to it. The sign of the result depends on it (breakeven near 0.5 - 1). | No change required; say in the write-up that the sign is set by this row. | None. |
| 4 | low | template | ai_deaths_per_million, bio_deaths_per_million, nuclear_deaths_per_million | The template-fixed explainers still say "its backfire step included". True for pandemic and nuclear, no longer for AI. Identical in every AI model, so it is a template text, not this model. | Edit the template row explainer for ai_deaths_per_million (and ai_future_per_million) to say the AI cut has no backfire step. | None. |

## Checks
- speedup_base_dollars = cost_total (ai_cost_share is 1: bio, nuclear, politics and field-building shares are 0), correct. speedup_dalys -1292 against outcome_before_alumni 893 + alumni 268.
- research_uptake_adj differs from 61efceb0 in explainer text only.
- Rule applied as written: the speedup block rows (speedup_safety_dollars_lost, speedup_deaths_per_million, speedup_future_per_million, speedup_deaths_added, speedup_future_lost with never_started, speedup_future_animal with side_effect added, speedup_uov, speedup_dalys_from_uov, speedup_dalys) match the reference block formula for formula; `+ speedup_dalys` is in outcome_total; speedup_harm_share is gone from the outcome formula.
- Nothing else changed: every other row, and the top-level fields other than gaps and routes, are identical to 61efceb0 (rows diffed by id); gaps and routes only repoint speedup_harm_share to capabilities_dollars_per_dollar / speedup_dalys.
- Recomputed: speedup_safety_dollars_lost = speedup_base_dollars x capabilities_dollars_per_dollar x 3e9 / 7.25e11 x 3, matches the engine; headline equals the inventory table "after" figure.
- Plausibility of capabilities_dollars_per_dollar: 4 (0.5 - 50) for benchmarks, compute and chip data and forecasts the field plans around: right category (capability measurement, with a larger push than a typical eval group). Not clearly wrong.
- audit-model (`npx tsx scripts/audit-model.ts epoch-ai-charityevals`): exit 0, no high finding. audit-receipt prints the Model-sha above.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| (none) | - | - | Scoped round: no source or number of the model changed except through the rule. |

## Drivers
capabilities_dollars_per_dollar (0.5 - 50: +0.046 to -0.689), ai_misuse_spend_share, speedup_preparation_multiplier, mobiliser_share.
