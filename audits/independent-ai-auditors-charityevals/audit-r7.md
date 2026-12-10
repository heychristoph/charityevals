# Audit: independent-ai-auditors-charityevals, round 7 (re-verification of rule ai-harms-healthy-years)
Result: 1.758 years of healthy life per $1,000 (range 0.000 - 19.45, 18% of draws at or below zero); 1.276 before the rule.
Verdict: fail
Model-sha: f3e3dc333da0d0a722cf90ffc2125ed9318b7642ae97243817cf590556ecd782
Rules: 0.15.1
Scope: the rule ai-harms-healthy-years (`git diff 61efceb0 HEAD` on the model and write-up): the speedup block, the harm and good shares in the outcome formulas, the removed speedup_harm_share, the capabilities_dollars_per_dollar category, and whether the write-up still reads true. No source or scope re-audit.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | write-up | writeups/independent-ai-auditors-charityevals.md line 44 | "an audit that passes a developer can lend a risky release legitimacy ({{row:capabilities_dollars_per_dollar}} of capabilities investment ...)" puts the legitimacy harm on the capabilities row; it is safety_washing_share (-5%), and regulation_grounding_share (+10%) is not mentioned at all. | Reword: "legitimacy lent to a risky release ({{row:safety_washing_share}} of the value); laws that rest on audits ({{row:regulation_grounding_share}}); making models more reliable removes a brake on deployment ({{row:capabilities_dollars_per_dollar}} of capabilities investment per dollar, in healthy years)". | Page claim wrong; no model change. |
| 2 | medium | write-up | writeups/independent-ai-auditors-charityevals.md line 57 | Typed "adds about 30% to the result (0.979 to 1.27 ...)" is the pre-rule pair. The engine gives 1.348 without the route and 1.758 with it. | Retype as "(1.35 to 1.76 ...)". | Page claim wrong; no model change. |
| 3 | low | capabilities_dollars_per_dollar | independent-ai-auditors-charityevals | Shared safety-evals figure (0.5), but the write-up says almost all the value comes from dangerous-capability evaluations, which METR's model types as capability evals (2). Inconsistent between the two. | Type about 1 (0.1 - 15), reason: dangerous-capability evaluations measure capabilities, compliance audits only report. | Result 1.758 would become 1.739 at 1. |

## Checks
- Idea: base cost_total * scale_share_if_running, success_adj. safety_washing_share (audits, -5%) and regulation_grounding_share (+10%, 0 - 40%, judgment) both in the outcome_total formula.
- Rule applied as written: the speedup block rows (speedup_safety_dollars_lost, speedup_deaths_per_million, speedup_future_per_million, speedup_deaths_added, speedup_future_lost with never_started, speedup_future_animal with side_effect added, speedup_uov, speedup_dalys_from_uov, speedup_dalys) match the reference block formula for formula; `+ speedup_dalys` is in outcome_total; speedup_harm_share is gone from the outcome formula.
- Nothing else changed: every other row, and the top-level fields other than gaps and routes, are identical to 61efceb0 (rows diffed by id); gaps and routes only repoint speedup_harm_share to capabilities_dollars_per_dollar / speedup_dalys.
- Recomputed: speedup_safety_dollars_lost = speedup_base_dollars x capabilities_dollars_per_dollar x 3e9 / 7.25e11 x 3, matches the engine; headline equals the inventory table "after" figure.
- Plausibility of capabilities_dollars_per_dollar: 0.5 (0.05 - 8): audits mostly report; but see the low finding on the evaluation share.
- audit-model (`npx tsx scripts/audit-model.ts independent-ai-auditors-charityevals`): exit 0, no high finding. audit-receipt prints the Model-sha above.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| (none) | - | - | Scoped round: no source or number of the model changed except through the rule. |

## Drivers
ai_catastrophe_chance, ai_misuse_catastrophe_cut_per_million, mobiliser_share, win_years_counted.
