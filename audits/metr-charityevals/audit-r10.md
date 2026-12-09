# Audit: metr-charityevals, round 10 (re-verification of rule ai-harms-healthy-years)
Result: 0.01101 years of healthy life per $1,000 (range -2.426 - 1.408, 36% of draws at or below zero); 0.03033 before the rule.
Verdict: fail
Model-sha: 8a39fb2e890d25d24b8fa8aaa4a060b6ff6c645df228478b065c75de8a198286
Rules: 0.15.1
Scope: the rule ai-harms-healthy-years (`git diff 61efceb0 HEAD` on the model and write-up): the speedup block, the harm and good shares in the outcome formulas, the removed speedup_harm_share, the capabilities_dollars_per_dollar category, and whether the write-up still reads true. No source or scope re-audit.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | write-up | writeups/metr-charityevals.md line 19 | Says the typical-project cut includes Rethink's chance that a project backfires. Since the rule the AI cuts leave the backfire step out (facts/catastrophe.json explainers: "Without Rethink's backfire step"), so the sentence is false for AI. | Reword to "from Rethink Priorities' cross-cause model, without its backfire step: this model counts its own harms in healthy years (speedup_dalys)". | None on the number; the page misdescribes it. |
| 2 | medium | write-up | writeups/metr-charityevals.md line 37 | "Two harms subtract 10% and 2%. A report that finds nothing dangerous can make a release look safe, and its benchmarks give developers targets and feed the race" describes the removed speedup_harm_share (-10%). | Replace with: "Harms: lending credibility to releases ({{row:safety_washing_share}}), published methods ({{row:hazard_harm_share}}), and speeding up AI, counted in healthy years ({{row:capabilities_dollars_per_dollar}} of capabilities investment per dollar of the work). Good: laws and frameworks written on its measurements ({{row:regulation_grounding_share}})." | Page claim wrong; no model change. |
| 3 | medium | write-up | writeups/metr-charityevals.md lines 51-54 | Typed sensitivities are pre-rule: "0.0023 to 0.30" (chance), "0.0088 to 0.25" (misalignment cut), "would be 0.32" (misuse 10%), "Long-run ... about 0.84". The engine now gives chance 0.38% to 50%: 0.00084 to 0.110; misalignment cut range -0.020 to 0.319; misuse share 10%: 0.461; Long-run value set 1.176. | Retype these four figures. | Page claim wrong; no model change. |
| 4 | low | audit-model | metr-charityevals | audit-model medium far-below (0.011 is 0.023 x cause median). Explained: at the best guess the speedup term (-1064) cancels most of the 1142 pre-alumni value; the sign rests on capabilities_dollars_per_dollar (breakeven near 2.6; at 2.2 the result is 0.0074). | None. | None. |

## Checks
- safety_washing_share (audits -5%) and regulation_grounding_share (+20%, 5 - 60%, with a source for SB 53 and RSPs) both in outcome_before_alumni.
- Rule applied as written: the speedup block rows (speedup_safety_dollars_lost, speedup_deaths_per_million, speedup_future_per_million, speedup_deaths_added, speedup_future_lost with never_started, speedup_future_animal with side_effect added, speedup_uov, speedup_dalys_from_uov, speedup_dalys) match the reference block formula for formula; `+ speedup_dalys` is in outcome_total; speedup_harm_share is gone from the outcome formula.
- Nothing else changed: every other row, and the top-level fields other than gaps and routes, are identical to 61efceb0 (rows diffed by id); gaps and routes only repoint speedup_harm_share to capabilities_dollars_per_dollar / speedup_dalys.
- Recomputed: speedup_safety_dollars_lost = speedup_base_dollars x capabilities_dollars_per_dollar x 3e9 / 7.25e11 x 3, matches the engine; headline equals the inventory table "after" figure.
- Plausibility of capabilities_dollars_per_dollar: 2 (0.2 - 30), shared capability-evals figure: right for the RE-Bench and time-horizon benchmarks that are training targets, less so for the dangerous-capability evaluations (reports only); 2 is a fair blend. Not clearly wrong.
- audit-model (`npx tsx scripts/audit-model.ts metr-charityevals`): exit 0, no high finding. audit-receipt prints the Model-sha above.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| (none) | - | - | Scoped round: no source or number of the model changed except through the rule. |

## Drivers
capabilities_per_dollar_capability_evals (0.044 to -0.495), ai_extinction_cut_per_million, ai_misuse_catastrophe_cut_per_million, mobiliser_share.
