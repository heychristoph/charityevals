# Audit: state-of-ai-risk-report-charityevals, round 5 (re-verification of rule ai-harms-healthy-years)
Result: 3.263 years of healthy life per $1,000 (range 0.000 to 33.16, 21% of draws at or below zero, as audit-model prints them); was 2.59 before the rule (the inventory's before and after table).
Verdict: fail
Model-sha: 57cfe77b7cdf70610986dd5e96760e327bf50e6fd59168c77adb92cbd3333b05
Rules: 0.15.1
Scope: scoped verification of rule `ai-harms-healthy-years` on this model only (`git diff 61efceb0 HEAD -- models/catastrophic-risk/state-of-ai-risk-report-charityevals.json writeups/state-of-ai-risk-report-charityevals.md`; docs/normalization.md 2.19 "AI harms in healthy years"; facts/catastrophe.json rows `ai_capabilities_investment_per_year`, `ai_safety_effort_per_year`, `speedup_preparation_multiplier`, `capabilities_per_dollar_*`, `safety_washing_share_*` and the four AI `*_cut_per_million` rows). No source or scope re-audit.
Previous round: round 4's accepted findings are unchanged by this rule; the plausibility mediums audit-model prints (far-below the cause median) are the earlier rounds' accepted ones.

## Findings
| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | write-up | writeups/state-of-ai-risk-report-charityevals.md line 27 | "Harm: reviews read as an advertisement for capabilities | in a catch-all | 2% | -2%, in the harm share" is the removed share; it is now `capabilities_dollars_per_dollar` ({{row:capabilities_dollars_per_dollar}} $ per $) in healthy years. Line 45 (edited by the rule) is right. | "... | its own row, in healthy years | {{row:capabilities_dollars_per_dollar}} $ of capabilities investment per $". | none (text) |

## Checks
- The move is the rule's: Speedup block (`capabilities_dollars_per_dollar`, `speedup_base_dollars`, `speedup_safety_dollars_lost`, `speedup_deaths_per_million`, `speedup_future_per_million`, `speedup_deaths_added`, `speedup_future_lost` (never_started), `speedup_future_animal` (side_effect added), `speedup_uov`, `speedup_dalys_from_uov`, `speedup_dalys`): every formula equals the rule's template row for row (diffed against the Redwood model and the rule script's template); `speedup_base_dollars` = `cost_total * scale_share_if_running` (the idea has `ai_cost_share` 0.75, the rest pandemic-bio policy work; the whole is capability-evidence reviews, so the full base is defensible), `speedup_dalys` carries `* success_adj`; `+ speedup_dalys` is in `outcome_total`; no `safety_washing_share` or `regulation_grounding_share` (reviews, not audits); `speedup_harm_share` removed. The AI `*_cut_per_million` facts are Rethink's presets without x0.772 (shared, read by the model); nothing else in the model changed (the diff holds only the speedup rows, the `outcome_total` term, the harm-share formula edits and the write-up lines named below).
- Plausibility of `capabilities_dollars_per_dollar`: `capabilities_dollars_per_dollar` = `@catastrophe.capabilities_per_dollar_policy` (0.3, 0.02-3). Right: living reviews that brief decision-makers on what models can do; the old -2% (-8% to 0) was the same idea. Cost -45.2 DALYs of +12,956. No change.
- Write-up: no claim that the result cannot be negative and no citation of 0.772 was found; the headline is typed only through `{{result}}`; the findings above list the stale statements.
- audit-model (`npx tsx scripts/audit-model.ts state-of-ai-risk-report-charityevals`): 0 high; mediums: none. audit-receipt: Model-sha above.
- Value changes: none made by this audit.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| (none) | - | - | Scoped round: the shared facts' sources were read as given (Tom's Hardware, Manifund, NickLaing EA Forum post); no number of the model's own changed. |

## Drivers
`capabilities_dollars_per_dollar`, `@catastrophe.ai_capabilities_investment_per_year`, `@catastrophe.speedup_preparation_multiplier`, the AI cuts per $1 million, `ai_catastrophe_chance`.
