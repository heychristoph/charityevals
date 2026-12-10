# Audit: safeguard-drift-monitor-charityevals, round 4 (re-verification of rule ai-harms-healthy-years)
Result: 0.2403 years of healthy life per $1,000 (range -0.3217 to 9.263, 32% of draws at or below zero, as audit-model prints them); was 0.2095 before the rule (the inventory's before and after table).
Verdict: fail
Model-sha: b1ea197c86438a97c6fd941e5e26f58b7f086744a7a275ce8b694f6a4a30d129
Rules: 0.15.1
Scope: scoped verification of rule `ai-harms-healthy-years` on this model only (`git diff 61efceb0 HEAD -- models/catastrophic-risk/safeguard-drift-monitor-charityevals.json writeups/safeguard-drift-monitor-charityevals.md`; docs/normalization.md 2.19 "AI harms in healthy years"; facts/catastrophe.json rows `ai_capabilities_investment_per_year`, `ai_safety_effort_per_year`, `speedup_preparation_multiplier`, `capabilities_per_dollar_*`, `safety_washing_share_*` and the four AI `*_cut_per_million` rows). No source or scope re-audit.
Previous round: round 3's accepted findings are unchanged by this rule; the plausibility mediums audit-model prints (far-below the cause median) are the earlier rounds' accepted ones.

## Findings
| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | write-up | writeups/safeguard-drift-monitor-charityevals.md line 45 | The table row "Speed-up: a clean record makes shipping updates easier | in a catch-all | under 1% | -0.5%" describes the removed share; the push is now `capabilities_dollars_per_dollar` ({{row:capabilities_dollars_per_dollar}} $ per $) in healthy years. Line 67 (edited by the rule) is right. | Reword the row: "Speed-up: a clean record makes shipping updates easier | its own row, in healthy years | {{row:capabilities_dollars_per_dollar}} $ of capabilities investment per $". The false-assurance part is in `safety_washing_share` ({{row:safety_washing_share}}). | none (text) |
| 2 | low | double count | `unmodelled_benefits_adj` explainer ("(-) false assurance: a clean dashboard may be read ...") and write-up line 67 ("less false assurance and Goodhart") | The benefits share still nets a false-assurance harm and `safety_washing_share_audits` (-5%) now prices the same mechanism; the overlap is a few percent of the value. | Remove the false-assurance term from `unmodelled_benefits_adj` (best 0.01 up by its size) or say in its explainer that it excludes what `safety_washing_share` holds. | a few percent of the value before alumni |
| 3 | low | write-up | lines 51, 100, 119 | Typed "+352%" for the uncapped staff alumni against the result without the route; the model gives 692% (stale since the round-1 fixes lowered uptake, not caused by the rule). | Type +692% or reference the row. | none (text) |

## Checks
- The move is the rule's: Speedup block (`capabilities_dollars_per_dollar`, `speedup_base_dollars`, `speedup_safety_dollars_lost`, `speedup_deaths_per_million`, `speedup_future_per_million`, `speedup_deaths_added`, `speedup_future_lost` (never_started), `speedup_future_animal` (side_effect added), `speedup_uov`, `speedup_dalys_from_uov`, `speedup_dalys`): every formula equals the rule's template row for row (diffed against the Redwood model and the rule script's template); `speedup_base_dollars` = `cost_total * scale_share_if_running`, `speedup_dalys` carries `* success_adj`; `+ speedup_dalys` is in `outcome_total`; `safety_washing_share` = `@catastrophe.safety_washing_share_audits` (-5%) in `outcome_without_alumni`; no `regulation_grounding_share`; `speedup_harm_share` removed. The AI `*_cut_per_million` facts are Rethink's presets without x0.772 (shared, read by the model); nothing else in the model changed (the diff holds only the speedup rows, the `outcome_total` term, the harm-share formula edits and the write-up lines named below).
- Plausibility of `capabilities_dollars_per_dollar`: `capabilities_dollars_per_dollar` = `@catastrophe.capabilities_per_dollar_safety_evals` (0.5, 0.05-8). Right category for outside tests of hosted systems that report to providers; the old -0.5% share is far smaller than 0.5 $/$ now implies (-38.5 DALYs of +499), which is the rule's intent. No change.
- Write-up: no claim that the result cannot be negative and no citation of 0.772 was found; the headline is typed only through `{{result}}`; the findings above list the stale statements.
- audit-model (`npx tsx scripts/audit-model.ts safeguard-drift-monitor-charityevals`): 0 high; mediums: none. audit-receipt: Model-sha above.
- Value changes: none made by this audit.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| (none) | - | - | Scoped round: the shared facts' sources were read as given (Tom's Hardware, Manifund, NickLaing EA Forum post); no number of the model's own changed. |

## Drivers
`capabilities_dollars_per_dollar`, `@catastrophe.ai_capabilities_investment_per_year`, `@catastrophe.speedup_preparation_multiplier`, the AI cuts per $1 million, `ai_catastrophe_chance`.
