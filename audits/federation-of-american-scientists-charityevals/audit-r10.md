# Audit: federation-of-american-scientists-charityevals, round 10 (re-verification of rule ai-harms-healthy-years)
Result: 0.4972 years of healthy life per $1,000 (range 0.05847 - 3.453, 0% of draws at or below zero); 0.4871 before the rule.
Verdict: pass
Model-sha: 39febcf6d62ae4508c5003d2335f1ec579f202bdf9396a8bf571913ba2ca0f71
Rules: 0.15.2
Scope: the rule ai-harms-healthy-years (`git diff 61efceb0 HEAD` on the model and write-up): the speedup block, the harm and good shares in the outcome formulas, the removed speedup_harm_share, the capabilities_dollars_per_dollar category, and whether the write-up still reads true. No source or scope re-audit.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | low | write-up | writeups/federation-of-american-scientists-charityevals.md line 46 | Typed "from 0.12 to 4.1" for the nuclear cut range; the engine now gives 0.132 to 4.147 (two-figure rounding, so "0.13 to 4.1"). | Retype as 0.13 to 4.1. | None. |
| 2 | low | speedup_harm_share | federation-of-american-scientists-charityevals | Kept as the rule allows (non-AI work, best guess 0, 0 to -5%), but it multiplies the whole pre-alumni result, AI part included (about 7% of the result). At a 0 best guess nothing is counted twice; at its -5% end 0.35% of the result would be. | Optional: say in its explainer that it applies to the whole result. | At most -0.3%. |
| 3 | low | template | ai_deaths_per_million, bio_deaths_per_million, nuclear_deaths_per_million | The template-fixed explainers still say "its backfire step included". True for pandemic and nuclear, no longer for AI. Identical in every AI model, so it is a template text, not this model. | Edit the template row explainer for ai_deaths_per_million (and ai_future_per_million) to say the AI cut has no backfire step. | None. |

## Checks
- speedup_base_dollars = cost_total * ai_cost_share, as the brief asks for mixed models; the formula of the rest of the block matches. speedup_dalys -3.6 of 34,180.
- speedup_harm_share and hazard_harm_share remain in outcome_before_alumni for non-AI work; the speedup term is separate.
- Write-up has no claim about the speedup or backfire; nothing stale except the one typed range.
- Rule applied as written: the speedup block rows (speedup_safety_dollars_lost, speedup_deaths_per_million, speedup_future_per_million, speedup_deaths_added, speedup_future_lost with never_started, speedup_future_animal with side_effect added, speedup_uov, speedup_dalys_from_uov, speedup_dalys) match the reference block formula for formula; `+ speedup_dalys` is in outcome_total; speedup_harm_share is gone from the outcome formula.
- Nothing else changed: every other row, and the top-level fields other than gaps and routes, are identical to 61efceb0 (rows diffed by id); gaps and routes only repoint speedup_harm_share to capabilities_dollars_per_dollar / speedup_dalys.
- Recomputed: speedup_safety_dollars_lost = speedup_base_dollars x capabilities_dollars_per_dollar x 3e9 / 7.25e11 x 3, matches the engine; headline equals the inventory table "after" figure.
- Plausibility of capabilities_dollars_per_dollar: 0.1 (0 - 1) on AI spending only (cost_total * ai_cost_share = 1.5% of spend); FAS's AI work is policy and analysis that argues for caution. Right category (policy).
- audit-model (`npx tsx scripts/audit-model.ts federation-of-american-scientists-charityevals`): exit 0, no high finding. audit-receipt prints the Model-sha above.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| (none) | - | - | Scoped round: no source or number of the model changed except through the rule. |

## Drivers
nuclear_catastrophe_cut_per_million (0.13 - 4.1), mobiliser_share, win_years_counted, missing_data_discount.

Re-stamped (9 Dec 2026), rule ai-cut-wording: AI cut explainers: Rethink's cut without its backfire step (wording of rule ai-harms-healthy-years). Mechanical: headline unchanged, against the tree before the rule.

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main's rule ai-harms-healthy-years into the reform-speedup branch: both changes combined. Mechanical: headline unchanged, against 027fa773.
