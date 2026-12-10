# Audit: open-forecasting-contributions-charityevals, round 6 (re-verification of rule ai-harms-healthy-years)
Result: 0.1551 years of healthy life per $1,000 (range -0.01913 - 2.236, 27% of draws at or below zero); 0.1267 before the rule.
Verdict: pass
Model-sha: a4d8b5e12e34e73f4fc80f8034fd30ac42100c4c42a02d4ff8ce851213b46f14
Rules: 0.15.2
Scope: the rule ai-harms-healthy-years (`git diff 61efceb0 HEAD` on the model and write-up): the speedup block, the harm and good shares in the outcome formulas, the removed speedup_harm_share, the capabilities_dollars_per_dollar category, and whether the write-up still reads true. No source or scope re-audit.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | low | capabilities_dollars_per_dollar | open-forecasting-contributions-charityevals | Shared policy figure 0.3. The grant pays for frontier-model compute (an open AI forecaster), which is also revenue to the laboratories; not counted here. | Optional: note it in the explainer. | None. |
| 2 | low | template | ai_deaths_per_million, bio_deaths_per_million, nuclear_deaths_per_million | The template-fixed explainers still say "its backfire step included". True for pandemic and nuclear, no longer for AI. Identical in every AI model, so it is a template text, not this model. | Edit the template row explainer for ai_deaths_per_million (and ai_future_per_million) to say the AI cut has no backfire step. | None. |

## Checks
- Idea: speedup_base_dollars = cost_total * scale_share_if_running is right: os_cost_share is 1, the whole grant funds the open-source AI forecaster (bio and nuclear shares 0). success_adj in speedup_dalys. No safety_washing share (not an audit). speedup_dalys -16 of 219.
- Write-up: line 39 side effects now read the new row; line 25 table says "small"; no stale typed figure found.
- Rule applied as written: the speedup block rows (speedup_safety_dollars_lost, speedup_deaths_per_million, speedup_future_per_million, speedup_deaths_added, speedup_future_lost with never_started, speedup_future_animal with side_effect added, speedup_uov, speedup_dalys_from_uov, speedup_dalys) match the reference block formula for formula; `+ speedup_dalys` is in outcome_total; speedup_harm_share is gone from the outcome formula.
- Nothing else changed: every other row, and the top-level fields other than gaps and routes, are identical to 61efceb0 (rows diffed by id); gaps and routes only repoint speedup_harm_share to capabilities_dollars_per_dollar / speedup_dalys.
- Recomputed: speedup_safety_dollars_lost = speedup_base_dollars x capabilities_dollars_per_dollar x 3e9 / 7.25e11 x 3, matches the engine; headline equals the inventory table "after" figure.
- Plausibility of capabilities_dollars_per_dollar: 0.3 (0.02 - 3), shared policy figure for forecasts of AI risk that governments read; category right.
- audit-model (`npx tsx scripts/audit-model.ts open-forecasting-contributions-charityevals`): exit 0, no high finding. audit-receipt prints the Model-sha above.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| (none) | - | - | Scoped round: no source or number of the model changed except through the rule. |

## Drivers
ai_catastrophe_chance, ai_misuse_catastrophe_cut_per_million, mobiliser_share, win_years_counted.

Re-stamped (9 Dec 2026), rule ai-cut-wording: AI cut explainers: Rethink's cut without its backfire step (wording of rule ai-harms-healthy-years). Mechanical: headline unchanged, against the tree before the rule.

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main's rule ai-harms-healthy-years into the reform-speedup branch: both changes combined. Mechanical: headline 0.1551 → 0.1551 (−0.028%), 17 rows changed, against 027fa773.
