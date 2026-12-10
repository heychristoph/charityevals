# Audit: horizon-institute-for-public-service-charityevals, round 7 (re-verification of rule ai-harms-healthy-years)
Result: 1.305 years of healthy life per $1,000 (range 0.1148 - 8.747, 0% of draws at or below zero); 1.177 before the rule.
Verdict: fail
Model-sha: a391e784b7205f321a4b9312372469932daf3d2a6cd064004168f5acacc9c703
Rules: 0.15.1
Scope: the rule ai-harms-healthy-years (`git diff 61efceb0 HEAD` on the model and write-up): the speedup block, the harm and good shares in the outcome formulas, the removed speedup_harm_share, the capabilities_dollars_per_dollar category, and whether the write-up still reads true. No source or scope re-audit.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | write-up | writeups/horizon-institute-for-public-service-charityevals.md line 29 | Table cell "Harm: fellows push AI acceleration and race framing | own row | 2.9% | -4%" is the removed capped share. | Change the last cell to "counted in healthy years (speedup_dalys), {{row:capabilities_dollars_per_dollar}} of capabilities investment per dollar of the work". | Page claim wrong; no model change. |
| 2 | medium | write-up | writeups/horizon-institute-for-public-service-charityevals.md line 38 | "A typical dollar of work in each area cuts that risk ... its chance that a project backfires included" is no longer true for the AI area (still true for pandemics). | "... without its backfire step for AI (this model counts AI harms in healthy years), with it for pandemics". | Page claim wrong; no model change. |
| 3 | low | capabilities_dollars_per_dollar | horizon-institute-for-public-service-charityevals | Typed 0.5 (0.05 - 5), above the shared policy figure 0.3, but the explainer is the shared policy text and does not say why (fellows placed in agencies can push racing frames). Reasonable; the reason is missing. | Add a sentence on why placement work is above plain policy research. | None. |

## Checks
- speedup_base_dollars = cost_total; ai_cost_share 1 - fb_cost_share (fellowship+content spend); AI work in this model runs through the fellows' placement value, so the whole spend is the right base. speedup_dalys -169 of 27,940.
- Rule applied as written: the speedup block rows (speedup_safety_dollars_lost, speedup_deaths_per_million, speedup_future_per_million, speedup_deaths_added, speedup_future_lost with never_started, speedup_future_animal with side_effect added, speedup_uov, speedup_dalys_from_uov, speedup_dalys) match the reference block formula for formula; `+ speedup_dalys` is in outcome_total; speedup_harm_share is gone from the outcome formula.
- Nothing else changed: every other row, and the top-level fields other than gaps and routes, are identical to 61efceb0 (rows diffed by id); gaps and routes only repoint speedup_harm_share to capabilities_dollars_per_dollar / speedup_dalys.
- Recomputed: speedup_safety_dollars_lost = speedup_base_dollars x capabilities_dollars_per_dollar x 3e9 / 7.25e11 x 3, matches the engine; headline equals the inventory table "after" figure.
- Plausibility of capabilities_dollars_per_dollar: 0.5 (0.05 - 5): placing fellows in government, race-framing risk named in the write-up; category right.
- audit-model (`npx tsx scripts/audit-model.ts horizon-institute-for-public-service-charityevals`): exit 0, no high finding. audit-receipt prints the Model-sha above.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| (none) | - | - | Scoped round: no source or number of the model changed except through the rule. |

## Drivers
mobiliser_share, win_years_counted, missing_data_discount, @next_dollar figure.
