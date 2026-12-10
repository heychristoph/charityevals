# Audit: govai-charityevals, round 16, main's round 15 (re-verification of rule ai-harms-healthy-years)
Result: 3.173 years of healthy life per $1,000 (range 0.2905 - 28.79, 0% of draws at or below zero); 2.452 before the rule.
Verdict: fail
Model-sha: 8eb85c83aca9ce55f62e6f981875685d9195dd014f034b643201d09f2032cf67
Rules: 0.15.1
Scope: the rule ai-harms-healthy-years (`git diff 61efceb0 HEAD` on the model and write-up): the speedup block, the harm and good shares in the outcome formulas, the removed speedup_harm_share, the capabilities_dollars_per_dollar category, and whether the write-up still reads true. No source or scope re-audit.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | write-up | writeups/govai-charityevals.md line 19 | Says the typical-project cut includes Rethink's chance that a project backfires. Since the rule the AI cuts leave the backfire step out (facts/catastrophe.json explainers: "Without Rethink's backfire step"), so the sentence is false for AI. | Reword to "from Rethink Priorities' cross-cause model, without its backfire step: this model counts its own harms in healthy years (speedup_dalys)". | None on the number; the page misdescribes it. |
| 2 | medium | write-up | writeups/govai-charityevals.md line 41 | "-2% for speeding up AI (its US competitiveness work)" is the removed capped share. | Replace with "speeding up AI is counted in healthy years ({{row:capabilities_dollars_per_dollar}} of capabilities investment per dollar of the work, from its US competitiveness work), not as a share of the result", keeping the -3% hazard clause. | Page claim wrong; no model change. |
| 3 | low | speedup_base_dollars | govai-charityevals | Uses cost_total (11.9M) while ai_deaths_averted uses cost_total * ai_cost_share (ai_cost_share 0.69: field-building 29%, policy 2%). Defensible for field building (fellows feed labs); strictly mixed models use ai_cost_share. | Either keep and note the reason in the explainer, or `cost_total * (ai_cost_share + fb_cost_share)`. | Under 3% of the speedup term (the 2% non-AI share). |
| 4 | low | template | ai_deaths_per_million, bio_deaths_per_million, nuclear_deaths_per_million | The template-fixed explainers still say "its backfire step included". True for pandemic and nuclear, no longer for AI. Identical in every AI model, so it is a template text, not this model. | Edit the template row explainer for ai_deaths_per_million (and ai_future_per_million) to say the AI cut has no backfire step. | None. |

## Checks
- speedup_dalys -231 of 89,910 (0.3%): the harm is small here.
- Rule applied as written: the speedup block rows (speedup_safety_dollars_lost, speedup_deaths_per_million, speedup_future_per_million, speedup_deaths_added, speedup_future_lost with never_started, speedup_future_animal with side_effect added, speedup_uov, speedup_dalys_from_uov, speedup_dalys) match the reference block formula for formula; `+ speedup_dalys` is in outcome_total; speedup_harm_share is gone from the outcome formula.
- Nothing else changed: every other row, and the top-level fields other than gaps and routes, are identical to 61efceb0 (rows diffed by id); gaps and routes only repoint speedup_harm_share to capabilities_dollars_per_dollar / speedup_dalys.
- Recomputed: speedup_safety_dollars_lost = speedup_base_dollars x capabilities_dollars_per_dollar x 3e9 / 7.25e11 x 3, matches the engine; headline equals the inventory table "after" figure.
- Plausibility of capabilities_dollars_per_dollar: 0.3 (0.02 - 3), shared policy figure: policy research that mostly argues for caution; right category.
- audit-model (`npx tsx scripts/audit-model.ts govai-charityevals`): exit 0, no high finding. audit-receipt prints the Model-sha above.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| (none) | - | - | Scoped round: no source or number of the model changed except through the rule. |

## Drivers
ai_catastrophe_chance, ai_misuse_catastrophe_cut_per_million, mobiliser_share, win_years_counted.

(Numbered 15 on its branch; renumbered at merge.)
