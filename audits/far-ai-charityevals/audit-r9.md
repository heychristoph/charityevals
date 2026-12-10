# Audit: far-ai-charityevals, round 9 (re-verification of rule ai-harms-healthy-years)
Result: 0.6773 years of healthy life per $1,000 (range -0.1623 - 11.47, 8% of draws at or below zero); 0.5375 before the rule.
Verdict: fail
Model-sha: d303fe3b6014d9cde0d111153aecb1d17d98116600f38f0785f48148ced2f041
Rules: 0.15.1
Scope: the rule ai-harms-healthy-years (`git diff 61efceb0 HEAD` on the model and write-up): the speedup block, the harm and good shares in the outcome formulas, the removed speedup_harm_share, the capabilities_dollars_per_dollar category, and whether the write-up still reads true. No source or scope re-audit.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | write-up | writeups/far-ai-charityevals.md line 18 | Says the typical-project cut includes Rethink's chance that a project backfires. Since the rule the AI cuts leave the backfire step out (facts/catastrophe.json explainers: "Without Rethink's backfire step"), so the sentence is false for AI. | Reword to "from Rethink Priorities' cross-cause model, without its backfire step: this model counts its own harms in healthy years (speedup_dalys)". | None on the number; the page misdescribes it. |
| 2 | medium | write-up | writeups/far-ai-charityevals.md lines 50-52 | Typed sensitivities are the old model's: "from 0.063 to 4.6" (misuse cut), "0.036 to 4.8" (catastrophe chance), "From 11% to 40% moves the result from 0.20 to 0.67". The engine now gives misuse-cut range 0.089 to 6.56, chance 0.38% to 50% 0.051 to 6.77, misuse share 11% to 40% 0.270 to 0.965. | Retype the three figures. | Page claims wrong; no model change. |
| 3 | low | write-up | writeups/far-ai-charityevals.md (side effects) | The write-up never mentions the new harms (speedup 0.69 to 0.19 healthy years per $1,000 across the range, safety-washing -3%). | Add a side-effects sentence using {{row:capabilities_dollars_per_dollar}} and {{row:safety_washing_share}}. | None. |
| 4 | low | template | ai_deaths_per_million, bio_deaths_per_million, nuclear_deaths_per_million | The template-fixed explainers still say "its backfire step included". True for pandemic and nuclear, no longer for AI. Identical in every AI model, so it is a template text, not this model. | Edit the template row explainer for ai_deaths_per_million (and ai_future_per_million) to say the AI cut has no backfire step. | None. |

## Checks
- safety_washing_share = shared research row (-3%), in outcome_before_alumni; regulation_grounding absent, fine for a research group. speedup_dalys -817 of 29,130.
- audit-model: five lows (estimates without a range), no medium.
- Rule applied as written: the speedup block rows (speedup_safety_dollars_lost, speedup_deaths_per_million, speedup_future_per_million, speedup_deaths_added, speedup_future_lost with never_started, speedup_future_animal with side_effect added, speedup_uov, speedup_dalys_from_uov, speedup_dalys) match the reference block formula for formula; `+ speedup_dalys` is in outcome_total; speedup_harm_share is gone from the outcome formula.
- Nothing else changed: every other row, and the top-level fields other than gaps and routes, are identical to 61efceb0 (rows diffed by id); gaps and routes only repoint speedup_harm_share to capabilities_dollars_per_dollar / speedup_dalys.
- Recomputed: speedup_safety_dollars_lost = speedup_base_dollars x capabilities_dollars_per_dollar x 3e9 / 7.25e11 x 3, matches the engine; headline equals the inventory table "after" figure.
- Plausibility of capabilities_dollars_per_dollar: 1.5 (0.3 - 40) for alignment and control research, red-teaming and workshops, with RLHF as the cited precedent. Between the safety-evals (0.5) and capability-evals (2) figures; the explainer gives the reason. Not clearly wrong.
- audit-model (`npx tsx scripts/audit-model.ts far-ai-charityevals`): exit 0, no high finding. audit-receipt prints the Model-sha above.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| (none) | - | - | Scoped round: no source or number of the model changed except through the rule. |

## Drivers
ai_catastrophe_chance, ai_misuse_catastrophe_cut_per_million, mobiliser_share, win_years_counted; capabilities_dollars_per_dollar moves the result only 0.69 to 0.19.
