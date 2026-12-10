# Audit: frontier-lab-accountability-charityevals, round 6 (re-verification of rule ai-harms-healthy-years)
Result: 1.207 years of healthy life per $1,000 (range 0.000 - 11.20, 19% of draws at or below zero); 0.9597 before the rule.
Verdict: fail
Model-sha: 316500e6f0166bf59cff941380dfef01bec843028b40850725c906cd8cc36451
Rules: 0.15.1
Scope: the rule ai-harms-healthy-years (`git diff 61efceb0 HEAD` on the model and write-up): the speedup block, the harm and good shares in the outcome formulas, the removed speedup_harm_share, the capabilities_dollars_per_dollar category, and whether the write-up still reads true. No source or scope re-audit.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | write-up | writeups/frontier-lab-accountability-charityevals.md line 49 | "credibility lent to weak safety cases and companies improving documents rather than practice ({{row:capabilities_dollars_per_dollar}} of capabilities investment per dollar ...)" attaches the credibility harm to the capabilities row. Since the rule that harm is safety_washing_share (-5%, audits row); capabilities_dollars_per_dollar is the speed-up (reliability fixes removing a brake on deployment). | Reword: "credibility lent to weak safety cases ({{row:safety_washing_share}} of the value) ...; making models more reliable removes a brake on deployment ({{row:capabilities_dollars_per_dollar}} of capabilities investment per dollar, counted in healthy years)". | Page claim wrong; no model change. |
| 2 | medium | write-up | writeups/frontier-lab-accountability-charityevals.md line 62 | Typed "adds about 30% to the result (0.737 to 0.958 ...)" is the pre-rule pair. The engine gives 0.926 without the route and 1.207 with it. | Retype as "(0.926 to 1.207 ...)". | Page claim wrong; no model change. |
| 3 | low | capabilities_dollars_per_dollar | frontier-lab-accountability-charityevals | Typed 0.3 (0.02 - 5) while the explainer is the safety-evals text (shared 0.5, 0.05 - 8). Lower is defensible (reviews of public documents touch no model), but the explainer does not say why it departs. | Add one sentence: reviews work from public documents and unpaid, so below the shared figure; or read @catastrophe.capabilities_per_dollar_safety_evals. | Result 1.207 would become 1.200 at 0.5. |

## Checks
- Idea: base cost_total * scale_share_if_running, success_adj in speedup_dalys. safety_washing_share = audits row (-5%).
- Rule applied as written: the speedup block rows (speedup_safety_dollars_lost, speedup_deaths_per_million, speedup_future_per_million, speedup_deaths_added, speedup_future_lost with never_started, speedup_future_animal with side_effect added, speedup_uov, speedup_dalys_from_uov, speedup_dalys) match the reference block formula for formula; `+ speedup_dalys` is in outcome_total; speedup_harm_share is gone from the outcome formula.
- Nothing else changed: every other row, and the top-level fields other than gaps and routes, are identical to 61efceb0 (rows diffed by id); gaps and routes only repoint speedup_harm_share to capabilities_dollars_per_dollar / speedup_dalys.
- Recomputed: speedup_safety_dollars_lost = speedup_base_dollars x capabilities_dollars_per_dollar x 3e9 / 7.25e11 x 3, matches the engine; headline equals the inventory table "after" figure.
- Plausibility of capabilities_dollars_per_dollar: 0.3 (0.02 - 5) for reviews of the companies' safety claims: right category (reporting only), slightly under the shared figure with a reasonable cause.
- audit-model (`npx tsx scripts/audit-model.ts frontier-lab-accountability-charityevals`): exit 0, no high finding. audit-receipt prints the Model-sha above.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| (none) | - | - | Scoped round: no source or number of the model changed except through the rule. |

## Drivers
ai_catastrophe_chance, ai_misuse_catastrophe_cut_per_million, mobiliser_share, win_years_counted.
