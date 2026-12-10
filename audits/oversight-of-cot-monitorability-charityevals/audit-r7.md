# Audit: oversight-of-cot-monitorability-charityevals, round 7 (re-verification of rule ai-harms-healthy-years)
Result: -0.003787 years of healthy life per $1,000 (range -0.007778 to 9.945e-4, 62% of draws at or below zero, as audit-model prints them); was 0.01203 before the rule (the inventory's before and after table).
Verdict: fail
Model-sha: 462ce880b42a4af36562762414dd236f853f7732c995972f9c4bd59ef4739707
Rules: 0.15.1
Scope: scoped verification of rule `ai-harms-healthy-years` on this model only (`git diff 61efceb0 HEAD -- models/catastrophic-risk/oversight-of-cot-monitorability-charityevals.json writeups/oversight-of-cot-monitorability-charityevals.md`; docs/normalization.md 2.19 "AI harms in healthy years"; facts/catastrophe.json rows `ai_capabilities_investment_per_year`, `ai_safety_effort_per_year`, `speedup_preparation_multiplier`, `capabilities_per_dollar_*`, `safety_washing_share_*` and the four AI `*_cut_per_million` rows). No source or scope re-audit.
Previous round: round 6's accepted findings are unchanged by this rule; the plausibility mediums audit-model prints (far-below the cause median) are the earlier rounds' accepted ones.

## Findings
| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | write-up | writeups/oversight-of-cot-monitorability-charityevals.md line 64 | The table row "Speed-up: findings that make monitorable deployments cheaper and so sooner | in a catch-all | under 1% | -1%, in the speed-up share" describes the removed share. The model now counts it as `capabilities_dollars_per_dollar` ({{row:capabilities_dollars_per_dollar}} $ per $) in healthy years (`speedup_dalys` -109.0 DALYs, which turns the result from positive to {{result}}). | Reword: "Speed-up: findings that make monitorable deployments cheaper and so sooner | its own row, in healthy years | {{row:capabilities_dollars_per_dollar}} $ of capabilities investment per $ | not a share of value". Line 94 already uses the row. | none (text) |
| 2 | medium | write-up | whole write-up | The result is now negative (-0.0038, 62% of draws at or below zero) because the speedup harm (-109 DALYs) exceeds the good before alumni (+67), but the text never says so or why; the intro says only "mostly uncertainty". A reader of the headline would not know the sign comes from the speedup row. | Add to the intro paragraph (line 3) and "Biggest uncertainties": "The result is below zero at the best guess: the findings that make monitorable deployments cheaper bring transformative AI earlier by a share of a year ({{row:capabilities_dollars_per_dollar}} $ of capabilities investment per $), which costs more in lost safety work than the measurements gain." | none (text) |
| 3 | low | double count | `unmodelled_benefits_adj` explainer and write-up line 62 vs `safety_washing_share` | The benefits share nets "false reassurance, where a monitorable verdict helps a company justify a deployment it should not make, about -3%", and the new `safety_washing_share_audits` (-5%) prices the same mechanism (a clean evaluation makes a release look safe). About -3% of the value is counted twice. | Take the false-reassurance -3% out of `unmodelled_benefits_adj` (best 0.05 to 0.08) and line 62 ("netted in the benefits share" to "in the safety-washing share, {{row:safety_washing_share}}"), or state in the explainer that the two are separate mechanisms. | +3% of the value before alumni and the harm, headline moves by about +0.0001 |
| 4 | low | write-up | line 68, 106, 126 | Typed "+267%" for the uncapped staff alumni against the result without the route; the model gives 279%. | Type +279% or use a row reference. | none (text) |

## Checks
- The move is the rule's: Speedup block (`capabilities_dollars_per_dollar`, `speedup_base_dollars`, `speedup_safety_dollars_lost`, `speedup_deaths_per_million`, `speedup_future_per_million`, `speedup_deaths_added`, `speedup_future_lost` (never_started), `speedup_future_animal` (side_effect added), `speedup_uov`, `speedup_dalys_from_uov`, `speedup_dalys`): every formula equals the rule's template row for row (diffed against the Redwood model and the rule script's template); `speedup_base_dollars` = `cost_total * scale_share_if_running`, `speedup_dalys` carries `* success_adj`; `+ speedup_dalys` is in `outcome_total`; `safety_washing_share` = `@catastrophe.safety_washing_share_audits` (-5%, -30% to 0) is in `outcome_without_alumni`; no `regulation_grounding_share` (not law-grounding work: fine); `speedup_harm_share` removed. The AI `*_cut_per_million` facts are Rethink's presets without x0.772 (shared, read by the model); nothing else in the model changed (the diff holds only the speedup rows, the `outcome_total` term, the harm-share formula edits and the write-up lines named below).
- Plausibility of `capabilities_dollars_per_dollar`: `capabilities_dollars_per_dollar` = `@catastrophe.capabilities_per_dollar_safety_evals` (0.5, 0.05-8). Right category: a public suite that reports on chains of thought; the old -1% share matches a push of this size. No change.
- Write-up: no claim that the result cannot be negative and no citation of 0.772 was found; the headline is typed only through `{{result}}`; the findings above list the stale statements.
- audit-model (`npx tsx scripts/audit-model.ts oversight-of-cot-monitorability-charityevals`): 0 high; mediums: none. audit-receipt: Model-sha above.
- Value changes: none made by this audit.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| (none) | - | - | Scoped round: the shared facts' sources were read as given (Tom's Hardware, Manifund, NickLaing EA Forum post); no number of the model's own changed. |

## Drivers
`capabilities_dollars_per_dollar`, `@catastrophe.ai_capabilities_investment_per_year`, `@catastrophe.speedup_preparation_multiplier`, the AI cuts per $1 million, `ai_catastrophe_chance`.
