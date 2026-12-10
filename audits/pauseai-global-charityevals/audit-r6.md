# Audit: pauseai-global-charityevals, round 6 (re-verification of rule ai-harms-healthy-years)
Result: 0.05770 years of healthy life per $1,000 (range -0.003025 to 0.4960, 6% of draws at or below zero, as audit-model prints them); was 0.04598 before the rule (the inventory's before and after table).
Verdict: fail
Model-sha: 2078c902d76a1a6ff153de3e5de6ab4665f464ec09671561dc1376659b95fa4a
Rules: 0.15.1
Scope: scoped verification of rule `ai-harms-healthy-years` on this model only (`git diff 61efceb0 HEAD -- models/catastrophic-risk/pauseai-global-charityevals.json writeups/pauseai-global-charityevals.md`; docs/normalization.md 2.19 "AI harms in healthy years"; facts/catastrophe.json rows `ai_capabilities_investment_per_year`, `ai_safety_effort_per_year`, `speedup_preparation_multiplier`, `capabilities_per_dollar_*`, `safety_washing_share_*` and the four AI `*_cut_per_million` rows). No source or scope re-audit.
Previous round: round 5's accepted findings are unchanged by this rule; the plausibility mediums audit-model prints (far-below the cause median) are the earlier rounds' accepted ones.

## Findings
| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | write-up | writeups/pauseai-global-charityevals.md line 35 | "That cut comes from Rethink Priorities' cross-cause model, including its chance that a project backfires." The AI cuts no longer include the backfire step (rule ai-harms-healthy-years: `ai_*_cut_per_million` are Rethink's preset without the x0.772); the harm is now counted by the model's own rows. | Reword: "That cut comes from Rethink Priorities' cross-cause model, without its backfire step: the model counts PauseAI's own harms itself (a small push to capabilities, {{row:capabilities_dollars_per_dollar}} $ of investment per $, and backlash, {{row:backlash_harm_share}})." | none (text) |
| 2 | low | row text | `hazard_harm_share`, `unmodelled_benefits_adj` explainers | Still say "Beyond a typical project's backfire" for an AI cut that has no backfire step. | Drop "Beyond a typical project's backfire:" from the AI harm rows of this model. | none (text) |

## Checks
- The move is the rule's: Speedup block (`capabilities_dollars_per_dollar`, `speedup_base_dollars`, `speedup_safety_dollars_lost`, `speedup_deaths_per_million`, `speedup_future_per_million`, `speedup_deaths_added`, `speedup_future_lost` (never_started), `speedup_future_animal` (side_effect added), `speedup_uov`, `speedup_dalys_from_uov`, `speedup_dalys`): every formula equals the rule's template row for row (diffed against the Redwood model and the rule script's template); `speedup_base_dollars` = `cost_total` (an existing charity; `ai_cost_share` is 0.65 for Global and 0.7 for UK, and the campaigning is wholly the push, so the full spend is the right base); `+ speedup_dalys` is in `outcome_total`; no `safety_washing_share` or `regulation_grounding_share` (campaigns: fine); `speedup_harm_share` removed. The AI `*_cut_per_million` facts are Rethink's presets without x0.772 (shared, read by the model); nothing else in the model changed (the diff holds only the speedup rows, the `outcome_total` term, the harm-share formula edits and the write-up lines named below).
- Plausibility of `capabilities_dollars_per_dollar`: `capabilities_dollars_per_dollar` 0.05 (0-1), typed with reasons, the "pause" figure of the rule script. Right: campaigns argue to stop AI; the push is near zero. The old share was 0 (0 to -3%); the new row costs 0.67 DALYs of 17.1 before alumni. No change.
- Write-up: no claim that the result cannot be negative and no citation of 0.772 was found; the headline is typed only through `{{result}}`; the findings above list the stale statements.
- audit-model (`npx tsx scripts/audit-model.ts pauseai-global-charityevals`): 0 high; mediums: none. audit-receipt: Model-sha above.
- Value changes: none made by this audit.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| (none) | - | - | Scoped round: the shared facts' sources were read as given (Tom's Hardware, Manifund, NickLaing EA Forum post); no number of the model's own changed. |

## Drivers
`capabilities_dollars_per_dollar`, `@catastrophe.ai_capabilities_investment_per_year`, `@catastrophe.speedup_preparation_multiplier`, the AI cuts per $1 million, `ai_catastrophe_chance`.
