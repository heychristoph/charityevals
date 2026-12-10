# Audit: registry-verification-grants-charityevals, round 5 (re-verification of rule ai-harms-healthy-years)
Result: -0.02894 years of healthy life per $1,000 (range -0.06267 to 8.750e-4, 87% of draws at or below zero, as audit-model prints them); was 0.005686 before the rule (the inventory's before and after table).
Verdict: fail
Model-sha: 8cbb8cb5dceb59e5ab47d33c234be6c812cf491e84ab9fa6eb53fa8686705cfe
Rules: 0.15.1
Scope: scoped verification of rule `ai-harms-healthy-years` on this model only (`git diff 61efceb0 HEAD -- models/catastrophic-risk/registry-verification-grants-charityevals.json writeups/registry-verification-grants-charityevals.md`; docs/normalization.md 2.19 "AI harms in healthy years"; facts/catastrophe.json rows `ai_capabilities_investment_per_year`, `ai_safety_effort_per_year`, `speedup_preparation_multiplier`, `capabilities_per_dollar_*`, `safety_washing_share_*` and the four AI `*_cut_per_million` rows). No source or scope re-audit.
Previous round: round 4's accepted findings are unchanged by this rule; the plausibility mediums audit-model prints (far-below the cause median) are the earlier rounds' accepted ones.

## Findings
| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | write-up | writeups/registry-verification-grants-charityevals.md line 41 and line 81 | Line 41 "Harms: surveillance, exclusion, false trust and gaming, power concentration, safety-washing, faster deployment | in a catch-all or hazard shares | about 8%" and line 81 "the hazard and speed-up shares, as in the sibling idea" describe the removed speed-up share: faster deployment is now `capabilities_dollars_per_dollar` ({{row:capabilities_dollars_per_dollar}} $ per $) in healthy years, `speedup_dalys` -124.4 DALYs. | Line 41: split "faster deployment" into its own row "its own row, in healthy years, {{row:capabilities_dollars_per_dollar}} $ of capabilities investment per $" and leave the rest as "hazard shares, about 8%". Line 81: "the hazard share, and the capabilities push counted in healthy years, as in the sibling idea". | none (text) |
| 2 | medium | write-up | whole write-up | The result is now negative (-0.029, 87% of draws at or below zero): the speedup harm (-124 DALYs) exceeds the good (+21 before alumni, +6 alumni). The text (line 9) says only "mostly uncertainty" and the sibling idea's reasons; it never says the harm of speeding deployment outweighs the good at the best guess. | Add to line 9: "At the best guess the result is below zero: a registry that makes agents easier to trust and deploy brings transformative AI earlier by about {{row:capabilities_dollars_per_dollar}} $ of capabilities investment per $, which costs more in lost safety work than the record gains." | none (text) |

## Checks
- The move is the rule's: Speedup block (`capabilities_dollars_per_dollar`, `speedup_base_dollars`, `speedup_safety_dollars_lost`, `speedup_deaths_per_million`, `speedup_future_per_million`, `speedup_deaths_added`, `speedup_future_lost` (never_started), `speedup_future_animal` (side_effect added), `speedup_uov`, `speedup_dalys_from_uov`, `speedup_dalys`): every formula equals the rule's template row for row (diffed against the Redwood model and the rule script's template); `speedup_base_dollars` = `cost_total * scale_share_if_running`, `speedup_dalys` carries `* success_adj`; `+ speedup_dalys` is in `outcome_total`; no `safety_washing_share` (the hazard share already holds false trust at -5%: no double count); no `regulation_grounding_share`; `speedup_harm_share` removed. The AI `*_cut_per_million` facts are Rethink's presets without x0.772 (shared, read by the model); nothing else in the model changed (the diff holds only the speedup rows, the `outcome_total` term, the harm-share formula edits and the write-up lines named below).
- Plausibility of `capabilities_dollars_per_dollar`: `capabilities_dollars_per_dollar` 1 (0.1-10), the "adoption" figure: trust infrastructure for agents lowers a deployment barrier. Plausible; it replaces the old -10% (-40% to 0) share, whose text named exactly this mechanism. No change.
- Write-up: no claim that the result cannot be negative and no citation of 0.772 was found; the headline is typed only through `{{result}}`; the findings above list the stale statements.
- audit-model (`npx tsx scripts/audit-model.ts registry-verification-grants-charityevals`): 0 high; mediums: none. audit-receipt: Model-sha above.
- Value changes: none made by this audit.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| (none) | - | - | Scoped round: the shared facts' sources were read as given (Tom's Hardware, Manifund, NickLaing EA Forum post); no number of the model's own changed. |

## Drivers
`capabilities_dollars_per_dollar`, `@catastrophe.ai_capabilities_investment_per_year`, `@catastrophe.speedup_preparation_multiplier`, the AI cuts per $1 million, `ai_catastrophe_chance`.
