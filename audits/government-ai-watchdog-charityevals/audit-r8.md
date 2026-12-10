# Audit: government-ai-watchdog-charityevals, round 8 (re-verification of rule ai-harms-healthy-years)
Result: 0.04338 years of healthy life per $1,000 (range -0.1017 - 0.5920, 29% of draws at or below zero); 0.04553 before the rule.
Verdict: fail
Model-sha: 41012dab1fc188e88c21f45343448424f64813f6149a34ff2fe436b396409bf7
Rules: 0.15.1
Scope: the rule ai-harms-healthy-years (`git diff 61efceb0 HEAD` on the model and write-up): the speedup block, the harm and good shares in the outcome formulas, the removed speedup_harm_share, the capabilities_dollars_per_dollar category, and whether the write-up still reads true. No source or scope re-audit.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | write-up | writeups/government-ai-watchdog-charityevals.md line 35 | Table cell "-1%, in the speed-up share" names the removed row. | Change to "counted in healthy years (speedup_dalys), {{row:capabilities_dollars_per_dollar}} of capabilities investment per dollar". | Page claim wrong; no model change. |
| 2 | medium | write-up | writeups/government-ai-watchdog-charityevals.md line 79 | Typed "adds about 30% to the result (0.0349 to 0.0454 ...)" is the pre-rule pair. The engine gives 0.0325 without the route and 0.0434 with it (+33%). | Retype as "(0.0325 to 0.0434 ...)". | Page claim wrong; no model change. |
| 3 | low | audit-model | government-ai-watchdog-charityevals | audit-model medium far-below (0.0434 is 0.089 x the cause median 0.486). Explained: most value is power-concentration and nuclear-command work valued at the small shared cuts, and the speedup term takes 17 of 224 healthy years. | None. | None. |

## Checks
- Idea: base cost_total * scale_share_if_running, success_adj in speedup_dalys; no safety_washing or regulation_grounding (not an audit/evaluation group; fine).
- Rule applied as written: the speedup block rows (speedup_safety_dollars_lost, speedup_deaths_per_million, speedup_future_per_million, speedup_deaths_added, speedup_future_lost with never_started, speedup_future_animal with side_effect added, speedup_uov, speedup_dalys_from_uov, speedup_dalys) match the reference block formula for formula; `+ speedup_dalys` is in outcome_total; speedup_harm_share is gone from the outcome formula.
- Nothing else changed: every other row, and the top-level fields other than gaps and routes, are identical to 61efceb0 (rows diffed by id); gaps and routes only repoint speedup_harm_share to capabilities_dollars_per_dollar / speedup_dalys.
- Recomputed: speedup_safety_dollars_lost = speedup_base_dollars x capabilities_dollars_per_dollar x 3e9 / 7.25e11 x 3, matches the engine; headline equals the inventory table "after" figure.
- Plausibility of capabilities_dollars_per_dollar: 0.1 (0.01 - 2): register and investigations tell governments little they are not already pursuing, and argue for restraint; below the shared policy figure with reason. Fine.
- audit-model (`npx tsx scripts/audit-model.ts government-ai-watchdog-charityevals`): exit 0, no high finding. audit-receipt prints the Model-sha above.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| (none) | - | - | Scoped round: no source or number of the model changed except through the rule. |

## Drivers
capabilities_dollars_per_dollar (0.046 to -0.026), nuclear_catastrophe_cut_per_million, mobiliser_share, watchdog_uptake_adj.
