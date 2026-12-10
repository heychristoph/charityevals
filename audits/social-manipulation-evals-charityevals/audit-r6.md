# Audit: social-manipulation-evals-charityevals, round 6 (re-verification of rule ai-harms-healthy-years)
Result: -0.01428 years of healthy life per $1,000 (range -0.03756 to 3.779e-4, 82% of draws at or below zero, as audit-model prints them); was 0.004102 before the rule (the inventory's before and after table).
Verdict: fail
Model-sha: 5b1ffa4bdfaacdde15998c87619257481bc7cc7589247d3fe5936bd274faf8a1
Rules: 0.15.1
Scope: scoped verification of rule `ai-harms-healthy-years` on this model only (`git diff 61efceb0 HEAD -- models/catastrophic-risk/social-manipulation-evals-charityevals.json writeups/social-manipulation-evals-charityevals.md`; docs/normalization.md 2.19 "AI harms in healthy years"; facts/catastrophe.json rows `ai_capabilities_investment_per_year`, `ai_safety_effort_per_year`, `speedup_preparation_multiplier`, `capabilities_per_dollar_*`, `safety_washing_share_*` and the four AI `*_cut_per_million` rows). No source or scope re-audit.
Previous round: round 5's accepted findings are unchanged by this rule; the plausibility mediums audit-model prints (far-below the cause median) are the earlier rounds' accepted ones.

## Findings
| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | write-up | writeups/social-manipulation-evals-charityevals.md line 5 | "About {{row:wb_share_of_result}} of it comes from chatbot users ... The rest comes from a lower chance of an AI catastrophe." The share (83%) is of the result before the speedup harm; the model now ends at -0.0143 because `speedup_dalys` (-46.7 DALYs) exceeds the good before alumni (+8.3), so "of it" (the headline) is wrong: neither the wellbeing nor the catastrophe branch is the sign of the result. | Reword: "About {{row:wb_share_of_result}} of the good before the speed-up harm comes from chatbot users ...; the rest from a lower chance of an AI catastrophe. Against that stands the harm of making models more persuasive and quicker to ship ({{row:capabilities_dollars_per_dollar}} $ of capabilities investment per $), which at the best guess outweighs the good, so the headline is below zero." | none (text) |
| 2 | medium | write-up | line 67 (and 63) | Line 67 "Harm: persuasion studies show how to make models more persuasive | in a catch-all | under 1% | -6%" is the removed speed-up share, now `capabilities_dollars_per_dollar` in healthy years. Line 63 "Harm: a good score used as a safety stamp for a companion app | -3%" is now also priced by `safety_washing_share` (-5%), so the two overlap. | Line 67: "... | its own row, in healthy years | {{row:capabilities_dollars_per_dollar}} $ per $". Line 63: point to `safety_washing_share` ({{row:safety_washing_share}}) and take its -3% out of `unmodelled_benefits_adj` (best -0.08 to -0.05). | line 63 fix: about +3% of the value before alumni |

## Checks
- The move is the rule's: Speedup block (`capabilities_dollars_per_dollar`, `speedup_base_dollars`, `speedup_safety_dollars_lost`, `speedup_deaths_per_million`, `speedup_future_per_million`, `speedup_deaths_added`, `speedup_future_lost` (never_started), `speedup_future_animal` (side_effect added), `speedup_uov`, `speedup_dalys_from_uov`, `speedup_dalys`): every formula equals the rule's template row for row (diffed against the Redwood model and the rule script's template); `speedup_base_dollars` = `cost_total * scale_share_if_running`, `speedup_dalys` carries `* success_adj`; `+ speedup_dalys` is in `outcome_total`; `safety_washing_share` = `@catastrophe.safety_washing_share_audits` (-5%) in `outcome_without_alumni`; no `regulation_grounding_share`; `speedup_harm_share` removed. The AI `*_cut_per_million` facts are Rethink's presets without x0.772 (shared, read by the model); nothing else in the model changed (the diff holds only the speedup rows, the `outcome_total` term, the harm-share formula edits and the write-up lines named below).
- Plausibility of `capabilities_dollars_per_dollar`: `capabilities_dollars_per_dollar` = `@catastrophe.capabilities_per_dollar_safety_evals` (0.5, 0.05-8). The old share was -6% (-20% to 0), whose explainer says the studies of what makes models persuasive "show developers ... how to make them more so" and measure a capability; that is closer to capability measurement (shared figure 2, 0.2-30; the rule script gives the closest sibling, robot evaluations, 1, 0.1-15). I flag it low: a best guess of 1 (0.1-15) would fit the explainer, and would make the result about -0.033 (now -0.0143), the sign unchanged.
- Write-up: no claim that the result cannot be negative and no citation of 0.772 was found; the headline is typed only through `{{result}}`; the findings above list the stale statements.
- audit-model (`npx tsx scripts/audit-model.ts social-manipulation-evals-charityevals`): 0 high; mediums: none. audit-receipt: Model-sha above.
- Value changes: none made by this audit.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| (none) | - | - | Scoped round: the shared facts' sources were read as given (Tom's Hardware, Manifund, NickLaing EA Forum post); no number of the model's own changed. |

## Drivers
`capabilities_dollars_per_dollar`, `@catastrophe.ai_capabilities_investment_per_year`, `@catastrophe.speedup_preparation_multiplier`, the AI cuts per $1 million, `ai_catastrophe_chance`.
