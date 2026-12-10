# Audit: robot-ai-safety-evaluations-charityevals, round 5 (re-verification of rule ai-harms-healthy-years)
Result: 0.01686 years of healthy life per $1,000 (range -1.679 to 0.4240, 63% of draws at or below zero, as audit-model prints them); was 0.04006 before the rule (the inventory's before and after table).
Verdict: fail
Model-sha: 9ae0b90686f816afee35ad17e3d82b2809eb65cf57600475a5ec1a3d03230c69
Rules: 0.15.1
Scope: scoped verification of rule `ai-harms-healthy-years` on this model only (`git diff 61efceb0 HEAD -- models/catastrophic-risk/robot-ai-safety-evaluations-charityevals.json writeups/robot-ai-safety-evaluations-charityevals.md`; docs/normalization.md 2.19 "AI harms in healthy years"; facts/catastrophe.json rows `ai_capabilities_investment_per_year`, `ai_safety_effort_per_year`, `speedup_preparation_multiplier`, `capabilities_per_dollar_*`, `safety_washing_share_*` and the four AI `*_cut_per_million` rows). No source or scope re-audit.
Previous round: round 4's accepted findings are unchanged by this rule; the plausibility mediums audit-model prints (far-below the cause median) are the earlier rounds' accepted ones.

## Findings
| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | write-up | writeups/robot-ai-safety-evaluations-charityevals.md line 70 and line 42 | Line 70 (edited by the rule) reads "safety-washing and benchmark-chasing take {{row:capabilities_dollars_per_dollar}} of capabilities investment per dollar": the row is the capabilities push only, safety-washing is now its own row `safety_washing_share` (-3%). Line 42 "Harm: safety-washing, a good score used to say a robot is safe and speed its deployment | in a catch-all | under 1% | -5%, in the speed-up share" describes the removed share; line 97 "harms of safety-washing ... in the harm shares" is half stale. | Line 70: "benchmark-chasing takes {{row:capabilities_dollars_per_dollar}} of capabilities investment per dollar of the work, counted in healthy years; safety-washing takes {{row:safety_washing_share}} of the value". Line 42: "Harm: safety-washing ... | its own share | {{row:safety_washing_share}} of the value" and add a row "Harm: benchmark-chasing and faster deployment | its own row, in healthy years | {{row:capabilities_dollars_per_dollar}} $ per $". Line 97: "safety-washing in its share, published jailbreaks in the hazard share". | none (text) |
| 2 | low | write-up | lines 47, 79, 96 | Typed "+1,262%" for the uncapped staff alumni; model gives 1,237%. | Type +1,237% or reference the row. | none (text) |

## Checks
- The move is the rule's: Speedup block (`capabilities_dollars_per_dollar`, `speedup_base_dollars`, `speedup_safety_dollars_lost`, `speedup_deaths_per_million`, `speedup_future_per_million`, `speedup_deaths_added`, `speedup_future_lost` (never_started), `speedup_future_animal` (side_effect added), `speedup_uov`, `speedup_dalys_from_uov`, `speedup_dalys`): every formula equals the rule's template row for row (diffed against the Redwood model and the rule script's template); `speedup_base_dollars` = `cost_total * scale_share_if_running`, `speedup_dalys` carries `* success_adj`; `+ speedup_dalys` is in `outcome_total`; `safety_washing_share` = `@catastrophe.safety_washing_share_research` (-3%) in `outcome_without_alumni`; no `regulation_grounding_share`; `speedup_harm_share` removed. The AI `*_cut_per_million` facts are Rethink's presets without x0.772 (shared, read by the model); nothing else in the model changed (the diff holds only the speedup rows, the `outcome_total` term, the harm-share formula edits and the write-up lines named below).
- Plausibility of `capabilities_dollars_per_dollar`: `capabilities_dollars_per_dollar` 1 (0.1-15), typed (the shared capability-evaluation figure is 2, 0.2-30; this idea runs safety tests of robot models, so half of it is reasonable, and the old text names benchmark-chasing). The safety-washing the old -5% share also held is now the separate `safety_washing_share_research` -3%; because the explainer of the old share named a good score used to say a robot is safe, `safety_washing_share_audits` (-5%) would fit slightly better. No change required.
- Write-up: no claim that the result cannot be negative and no citation of 0.772 was found; the headline is typed only through `{{result}}`; the findings above list the stale statements.
- audit-model (`npx tsx scripts/audit-model.ts robot-ai-safety-evaluations-charityevals`): 0 high; mediums: far-below:. audit-receipt: Model-sha above.
- Value changes: none made by this audit.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| (none) | - | - | Scoped round: the shared facts' sources were read as given (Tom's Hardware, Manifund, NickLaing EA Forum post); no number of the model's own changed. |

## Drivers
`capabilities_dollars_per_dollar`, `@catastrophe.ai_capabilities_investment_per_year`, `@catastrophe.speedup_preparation_multiplier`, the AI cuts per $1 million, `ai_catastrophe_chance`.
