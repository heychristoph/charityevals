# Audit: machine-intelligence-research-institute-charityevals, round 11 (re-verification of rule ai-harms-healthy-years)
Result: 0.039 years of healthy life per $1,000 (range -0.2572 - 1.490, 19% of draws at or below zero); 0.03514 before the rule.
Verdict: fail
Model-sha: 78f3a41dec17ba4dbbfa4f9062d73c94bf8ad179bc89046975879bf9938f021f
Rules: 0.15.1
Scope: the rule ai-harms-healthy-years (`git diff 61efceb0 HEAD` on the model and write-up): the speedup block, the harm and good shares in the outcome formulas, the removed speedup_harm_share, the capabilities_dollars_per_dollar category, and whether the write-up still reads true. No source or scope re-audit.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | write-up | writeups/machine-intelligence-research-institute-charityevals.md line 16 | Says the typical-project cut includes Rethink's chance that a project backfires. Since the rule the AI cuts leave the backfire step out (facts/catastrophe.json explainers: "Without Rethink's backfire step"), so the sentence is false for AI. | Reword to "from Rethink Priorities' cross-cause model, without its backfire step: this model counts its own harms in healthy years (speedup_dalys)". | None on the number; the page misdescribes it. |
| 2 | medium | write-up | writeups/machine-intelligence-research-institute-charityevals.md line 46 | Typed "Across it the result moves from 0.0024 to 0.31" is the pre-rule range; the engine gives 0.0030 to 0.39. | Retype as 0.0030 to 0.39. | Page claim wrong; no model change. |
| 3 | low | audit-model | machine-intelligence-research-institute-charityevals | audit-model medium far-below (0.039 is 0.08 x cause median); explained by the AI cut being a 170th to 1000th of the nuclear/pandemic cuts, as the write-up says, and a speedup term of -138 of 826. | None. | None. |

## Checks
- speedup_base_dollars = cost_total (ai_cost_share 1).
- Rule applied as written: the speedup block rows (speedup_safety_dollars_lost, speedup_deaths_per_million, speedup_future_per_million, speedup_deaths_added, speedup_future_lost with never_started, speedup_future_animal with side_effect added, speedup_uov, speedup_dalys_from_uov, speedup_dalys) match the reference block formula for formula; `+ speedup_dalys` is in outcome_total; speedup_harm_share is gone from the outcome formula.
- Nothing else changed: every other row, and the top-level fields other than gaps and routes, are identical to 61efceb0 (rows diffed by id); gaps and routes only repoint speedup_harm_share to capabilities_dollars_per_dollar / speedup_dalys.
- Recomputed: speedup_safety_dollars_lost = speedup_base_dollars x capabilities_dollars_per_dollar x 3e9 / 7.25e11 x 3, matches the engine; headline equals the inventory table "after" figure.
- Plausibility of capabilities_dollars_per_dollar: 0.3 (0 - 5): early writing helped convince founders and funders; present work argues for a halt. Explainer gives both sides; fine.
- audit-model (`npx tsx scripts/audit-model.ts machine-intelligence-research-institute-charityevals`): exit 0, no high finding. audit-receipt prints the Model-sha above.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| (none) | - | - | Scoped round: no source or number of the model changed except through the rule. |

## Drivers
capabilities_dollars_per_dollar (0.046 to -0.063), ai_misuse_catastrophe_cut_per_million, mobiliser_share, ai_catastrophe_chance.
