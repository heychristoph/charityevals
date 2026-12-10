# Audit: threat-modeling-institute-charityevals, round 9 (re-verification of rule ai-harms-healthy-years)
Result: 0.4323 years of healthy life per $1,000 (range 0.000 to 4.318, 21% of draws at or below zero, as audit-model prints them); was 0.3501 before the rule (the inventory's before and after table).
Verdict: fail
Model-sha: ffd36c464eb2d043d6c5c74372f9b1b19f0cf90233c9311bb65923f7987d3b53
Rules: 0.15.1
Scope: scoped verification of rule `ai-harms-healthy-years` on this model only (`git diff 61efceb0 HEAD -- models/catastrophic-risk/threat-modeling-institute-charityevals.json writeups/threat-modeling-institute-charityevals.md`; docs/normalization.md 2.19 "AI harms in healthy years"; facts/catastrophe.json rows `ai_capabilities_investment_per_year`, `ai_safety_effort_per_year`, `speedup_preparation_multiplier`, `capabilities_per_dollar_*`, `safety_washing_share_*` and the four AI `*_cut_per_million` rows). No source or scope re-audit.
Previous round: round 8's accepted findings are unchanged by this rule; the plausibility mediums audit-model prints (far-below the cause median) are the earlier rounds' accepted ones.

## Findings
| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | write-up | writeups/threat-modeling-institute-charityevals.md line 40 and line 60 | Line 40 "Harm: a threat model as a to-do list; modest threat models used to argue racing is safe | in a catch-all | under 1% | -1%, in the harm share" and line 60 "threat models read as a list of what to build (-1%)" describe the removed share; the model now counts it as `capabilities_dollars_per_dollar` in healthy years. The write-up was not touched by the rule. | Line 40: "... | its own row, in healthy years | {{row:capabilities_dollars_per_dollar}} $ of capabilities investment per $". Line 60: "threat models read as a list of what to build ({{row:capabilities_dollars_per_dollar}} of capabilities investment per dollar of the work, counted in healthy years)". | none (text) |

## Checks
- The move is the rule's: Speedup block (`capabilities_dollars_per_dollar`, `speedup_base_dollars`, `speedup_safety_dollars_lost`, `speedup_deaths_per_million`, `speedup_future_per_million`, `speedup_deaths_added`, `speedup_future_lost` (never_started), `speedup_future_animal` (side_effect added), `speedup_uov`, `speedup_dalys_from_uov`, `speedup_dalys`): every formula equals the rule's template row for row (diffed against the Redwood model and the rule script's template); `speedup_base_dollars` = `cost_total * scale_share_if_running` (the idea has `ai_cost_share` 0.95), `speedup_dalys` carries `* success_adj`; `+ speedup_dalys` is in `outcome_total`; no `safety_washing_share` or `regulation_grounding_share` (research: fine); `speedup_harm_share` removed. The AI `*_cut_per_million` facts are Rethink's presets without x0.772 (shared, read by the model); nothing else in the model changed (the diff holds only the speedup rows, the `outcome_total` term, the harm-share formula edits and the write-up lines named below).
- Plausibility of `capabilities_dollars_per_dollar`: `capabilities_dollars_per_dollar` = `@catastrophe.capabilities_per_dollar_policy` (0.3, 0.02-3). Right: threat models can read as a list of what to build; same size as the old -1% (-5% to 0). Cost -33.6 DALYs of +1,300. No change.
- Write-up: no claim that the result cannot be negative and no citation of 0.772 was found; the headline is typed only through `{{result}}`; the findings above list the stale statements.
- audit-model (`npx tsx scripts/audit-model.ts threat-modeling-institute-charityevals`): 0 high; mediums: none. audit-receipt: Model-sha above.
- Value changes: none made by this audit.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| (none) | - | - | Scoped round: the shared facts' sources were read as given (Tom's Hardware, Manifund, NickLaing EA Forum post); no number of the model's own changed. |

## Drivers
`capabilities_dollars_per_dollar`, `@catastrophe.ai_capabilities_investment_per_year`, `@catastrophe.speedup_preparation_multiplier`, the AI cuts per $1 million, `ai_catastrophe_chance`.
