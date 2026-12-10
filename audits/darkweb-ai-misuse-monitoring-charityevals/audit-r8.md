# Audit: darkweb-ai-misuse-monitoring-charityevals, round 8 (re-verification of rule ai-harms-healthy-years)
Result: 0.1225 years of healthy life per $1,000 (range -0.08153 - 3.293, 29% of draws at or below zero); 0.1003 before the rule.
Verdict: pass
Model-sha: 25b3a1a275d3faa93812173b396413b91be487a4e5e4733ed94b09a20cbb988f
Rules: 0.15.2
Scope: the rule ai-harms-healthy-years (`git diff 61efceb0 HEAD` on the model and write-up): the speedup block, the harm and good shares in the outcome formulas, the removed speedup_harm_share, the capabilities_dollars_per_dollar category, and whether the write-up still reads true. No source or scope re-audit.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | low | write-up | writeups/darkweb-ai-misuse-monitoring-charityevals.md (side effects, line 99) | The write-up lists only the hazard harm (advertising tools) as a harm; it does not mention the new speedup term (a few thousand dollars of safety work lost, -15 healthy years in 252 total). | Add one clause to the side-effects line: "{{row:capabilities_dollars_per_dollar}} of capabilities investment per dollar of the work, counted in healthy years (speedup_dalys)". | None. |
| 2 | low | template | ai_deaths_per_million, bio_deaths_per_million, nuclear_deaths_per_million | The template-fixed explainers still say "its backfire step included". True for pandemic and nuclear, no longer for AI. Identical in every AI model, so it is a template text, not this model. | Edit the template row explainer for ai_deaths_per_million (and ai_future_per_million) to say the AI cut has no backfire step. | None. |

## Checks
- Idea model: speedup_dalys carries `* success_adj`, as the rule says for ideas. speedup_dalys is -15.2 of outcome_total 251.8 (6%), so the result stays positive in 71% of draws.
- Write-up: no "cannot be negative", no 0.772, no old capped share, no typed headline (`{{result}}` used). Typed staff-alumni "about 30%" is rule-independent.
- Rule applied as written: the speedup block rows (speedup_safety_dollars_lost, speedup_deaths_per_million, speedup_future_per_million, speedup_deaths_added, speedup_future_lost with never_started, speedup_future_animal with side_effect added, speedup_uov, speedup_dalys_from_uov, speedup_dalys) match the reference block formula for formula; `+ speedup_dalys` is in outcome_total; speedup_harm_share is gone from the outcome formula.
- Nothing else changed: every other row, and the top-level fields other than gaps and routes, are identical to 61efceb0 (rows diffed by id); gaps and routes only repoint speedup_harm_share to capabilities_dollars_per_dollar / speedup_dalys.
- Recomputed: speedup_safety_dollars_lost = speedup_base_dollars x capabilities_dollars_per_dollar x 3e9 / 7.25e11 x 3, matches the engine; headline equals the inventory table "after" figure.
- Plausibility of capabilities_dollars_per_dollar: 0.2 (0.01 - 3) is the shared monitoring figure; the work only tracks what criminals sell and adds almost nothing to what developers build. Right category. speedup_base_dollars = cost_total * scale_share_if_running, correct for an idea.
- audit-model (`npx tsx scripts/audit-model.ts darkweb-ai-misuse-monitoring-charityevals`): exit 0, no high finding. audit-receipt prints the Model-sha above.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| (none) | - | - | Scoped round: no source or number of the model changed except through the rule. |

## Drivers
Unchanged order: ai_catastrophe_chance, ai_misuse_catastrophe_cut_per_million, mobiliser_share, win_years_counted. The new speedup term is minor here (capabilities_dollars_per_dollar not in the top four).

Re-stamped (9 Dec 2026), rule ai-cut-wording: AI cut explainers: Rethink's cut without its backfire step (wording of rule ai-harms-healthy-years). Mechanical: headline unchanged, against the tree before the rule.

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main's rule ai-harms-healthy-years into the reform-speedup branch: both changes combined. Mechanical: headline unchanged, 1 row changed, against 027fa773.
