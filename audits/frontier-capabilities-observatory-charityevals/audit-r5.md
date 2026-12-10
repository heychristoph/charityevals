# Audit: frontier-capabilities-observatory-charityevals, round 5 (re-verification of rule ai-harms-healthy-years)
Result: 1.005 years of healthy life per $1,000 (range -3.996 - 17.85, 32% of draws at or below zero); 0.7769 before the rule.
Verdict: fail
Model-sha: 72f2dfc694a7e205d1283e88b762c43aec50a73ecb3711f28f42cd87cf585909
Rules: 0.15.1
Scope: the rule ai-harms-healthy-years (`git diff 61efceb0 HEAD` on the model and write-up): the speedup block, the harm and good shares in the outcome formulas, the removed speedup_harm_share, the capabilities_dollars_per_dollar category, and whether the write-up still reads true. No source or scope re-audit.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | write-up | writeups/frontier-capabilities-observatory-charityevals.md line 41 | Table row "Harm: showing how fast capabilities move feeds the race | in a catch-all | 7% | -10%, in the harm share" describes the removed speedup_harm_share. | Change the last two cells to "counted in healthy years (speedup_dalys), {{row:capabilities_dollars_per_dollar}} of capabilities investment per dollar of the work". | Page claim wrong; no model change. |
| 2 | medium | write-up | writeups/frontier-capabilities-observatory-charityevals.md line 71 | Typed "adds about 30% to the result (0.596 to 0.775 years of healthy life per $1,000)" is the pre-rule pair. With the route removed the engine gives 0.7555, with it 1.005 (+33%). | Retype as "(0.756 to 1.005 ...)", or use {{result}} for the second figure. | Page claim wrong; no model change. |
| 3 | low | capabilities_dollars_per_dollar | frontier-capabilities-observatory-charityevals | Shared capability-evals figure (2, 0.2 - 30). The product is demonstrations and briefings for officials, not benchmarks developers train on; the harm path is attention and racing, which argues for the lower half of the range (0.5 - 1). Not clearly wrong, and the result stays positive up to about 25. | Optional: type 1 (0.1 - 20) with that reason, or keep the shared row. | Result 1.005 would become 1.042 at 1. |
| 4 | low | write-up | writeups/frontier-capabilities-observatory-charityevals.md line 60 | Fine in substance, but the sentence puts the harm as "{{row:capabilities_dollars_per_dollar}} of capabilities investment" next to hazard_harm_share "of the value"; safety_washing_share (-3%) is not mentioned. | Add safety_washing_share to the side-effects line. | None. |

## Checks
- Idea: speedup_base_dollars = cost_total * scale_share_if_running, speedup_dalys has * success_adj. safety_washing_share = research row (-3%), in outcome_total.
- gaps/routes repoint to the new rows; fine.
- Rule applied as written: the speedup block rows (speedup_safety_dollars_lost, speedup_deaths_per_million, speedup_future_per_million, speedup_deaths_added, speedup_future_lost with never_started, speedup_future_animal with side_effect added, speedup_uov, speedup_dalys_from_uov, speedup_dalys) match the reference block formula for formula; `+ speedup_dalys` is in outcome_total; speedup_harm_share is gone from the outcome formula.
- Nothing else changed: every other row, and the top-level fields other than gaps and routes, are identical to 61efceb0 (rows diffed by id); gaps and routes only repoint speedup_harm_share to capabilities_dollars_per_dollar / speedup_dalys.
- Recomputed: speedup_safety_dollars_lost = speedup_base_dollars x capabilities_dollars_per_dollar x 3e9 / 7.25e11 x 3, matches the engine; headline equals the inventory table "after" figure.
- Plausibility of capabilities_dollars_per_dollar: capability evals (2, 0.2 - 30) for demonstrations of what models can do: category right by output, the push is probably at the lower half (see low finding).
- audit-model (`npx tsx scripts/audit-model.ts frontier-capabilities-observatory-charityevals`): exit 0, no high finding. audit-receipt prints the Model-sha above.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| (none) | - | - | Scoped round: no source or number of the model changed except through the rule. |

## Drivers
ai_catastrophe_chance, ai_misuse_catastrophe_cut_per_million, mobiliser_share; capabilities_per_dollar_capability_evals 1.07 to -0.05.
