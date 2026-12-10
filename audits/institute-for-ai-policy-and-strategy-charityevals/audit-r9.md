# Audit: institute-for-ai-policy-and-strategy-charityevals, round 9 (re-verification of rule ai-harms-healthy-years)
Result: 2.649 years of healthy life per $1,000 (range 0.1363 - 24.70, 0% of draws at or below zero); 1.962 before the rule.
Verdict: fail
Model-sha: 216517deccaf553b2491ecc05b762886f2c86c8ed447976bed1bad5f6a3fbdb9
Rules: 0.15.1
Scope: the rule ai-harms-healthy-years (`git diff 61efceb0 HEAD` on the model and write-up): the speedup block, the harm and good shares in the outcome formulas, the removed speedup_harm_share, the capabilities_dollars_per_dollar category, and whether the write-up still reads true. No source or scope re-audit.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | write-up | writeups/institute-for-ai-policy-and-strategy-charityevals.md line 16 | Says the typical-project cut includes Rethink's chance that a project backfires. Since the rule the AI cuts leave the backfire step out (facts/catastrophe.json explainers: "Without Rethink's backfire step"), so the sentence is false for AI. | Reword to "from Rethink Priorities' cross-cause model, without its backfire step: this model counts its own harms in healthy years (speedup_dalys)". | None on the number; the page misdescribes it. |
| 2 | medium | write-up | writeups/institute-for-ai-policy-and-strategy-charityevals.md line 37 | "-5% for speeding up AI (much of the work is framed as helping the US win the AI contest with China)" is the removed capped share. | Replace with "speeding up AI is counted in healthy years ({{row:capabilities_dollars_per_dollar}} of capabilities investment per dollar of the work), not as a share of the result", keeping the -1% hazard clause. | Page claim wrong; no model change. |
| 3 | low | speedup_base_dollars | institute-for-ai-policy-and-strategy-charityevals | cost_total (4.16M) against ai_cost_share 0.70 (field building 30%); as for GovAI: defensible, note the reason or use cost_total * (ai_cost_share + fb_cost_share). | Note it in the explainer. | None. |

## Checks
- speedup_dalys -80.6 of 28,620.
- Rule applied as written: the speedup block rows (speedup_safety_dollars_lost, speedup_deaths_per_million, speedup_future_per_million, speedup_deaths_added, speedup_future_lost with never_started, speedup_future_animal with side_effect added, speedup_uov, speedup_dalys_from_uov, speedup_dalys) match the reference block formula for formula; `+ speedup_dalys` is in outcome_total; speedup_harm_share is gone from the outcome formula.
- Nothing else changed: every other row, and the top-level fields other than gaps and routes, are identical to 61efceb0 (rows diffed by id); gaps and routes only repoint speedup_harm_share to capabilities_dollars_per_dollar / speedup_dalys.
- Recomputed: speedup_safety_dollars_lost = speedup_base_dollars x capabilities_dollars_per_dollar x 3e9 / 7.25e11 x 3, matches the engine; headline equals the inventory table "after" figure.
- Plausibility of capabilities_dollars_per_dollar: 0.3 (0.02 - 3), shared policy figure; the write-up says much of the work frames the US-China contest, which argues for the upper part of the range but is inside it.
- audit-model (`npx tsx scripts/audit-model.ts institute-for-ai-policy-and-strategy-charityevals`): exit 0, no high finding. audit-receipt prints the Model-sha above.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| (none) | - | - | Scoped round: no source or number of the model changed except through the rule. |

## Drivers
ai_catastrophe_chance, ai_misuse_catastrophe_cut_per_million, mobiliser_share, win_years_counted.
