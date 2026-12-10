# Audit: secret-loyalties-investigations-charityevals, round 7 (re-verification of rule ai-harms-healthy-years)
Result: 0.03565 years of healthy life per $1,000 (range -0.1320 to 1.483, 35% of draws at or below zero, as audit-model prints them); was 0.0333 before the rule (the inventory's before and after table).
Verdict: fail
Model-sha: 51189b4bed0d6c3cfebba7c1929a63b3dcc1f3df774c5cbc58bd93a820316129
Rules: 0.15.1
Scope: scoped verification of rule `ai-harms-healthy-years` on this model only (`git diff 61efceb0 HEAD -- models/catastrophic-risk/secret-loyalties-investigations-charityevals.json writeups/secret-loyalties-investigations-charityevals.md`; docs/normalization.md 2.19 "AI harms in healthy years"; facts/catastrophe.json rows `ai_capabilities_investment_per_year`, `ai_safety_effort_per_year`, `speedup_preparation_multiplier`, `capabilities_per_dollar_*`, `safety_washing_share_*` and the four AI `*_cut_per_million` rows). No source or scope re-audit.
Previous round: round 6's accepted findings are unchanged by this rule; the plausibility mediums audit-model prints (far-below the cause median) are the earlier rounds' accepted ones.

## Findings
| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | write-up | writeups/secret-loyalties-investigations-charityevals.md line 46 and line 50 | Line 46: "each dollar ... is valued as a typical small AI safety project's cut ... (Rethink Priorities' cross-cause model, its chance of backfiring included)" describes the dropped x0.772 step. Line 50 (edited by the rule): "the audits build no capabilities ({{row:capabilities_dollars_per_dollar}} of capabilities investment per dollar ...)" says none and then cites 0.2 $ per $, a contradiction; and "harms beyond a typical project's backfire" refers to the same dropped step. | Line 46: "...cross-cause model, without its backfire step". Line 50: "the audits build little ({{row:capabilities_dollars_per_dollar}} of capabilities investment per dollar of the work, counted in healthy years)" and "harms of its own: attack methods ...". | none (text) |
| 2 | low | row text | `hazard_harm_share`, `capabilities_dollars_per_dollar` explainers | "Beyond a typical project's backfire"; the capabilities explainer is the generic monitoring text, not about audits of companies' pipelines. | Drop "Beyond a typical project's backfire:"; open the capabilities explainer with: "Audits of companies' training pipelines build no capabilities; the push is findings that make companies' controls cheaper to adopt, so small." | none (text) |

## Checks
- The move is the rule's: Speedup block (`capabilities_dollars_per_dollar`, `speedup_base_dollars`, `speedup_safety_dollars_lost`, `speedup_deaths_per_million`, `speedup_future_per_million`, `speedup_deaths_added`, `speedup_future_lost` (never_started), `speedup_future_animal` (side_effect added), `speedup_uov`, `speedup_dalys_from_uov`, `speedup_dalys`): every formula equals the rule's template row for row (diffed against the Redwood model and the rule script's template); `speedup_base_dollars` = `cost_total * scale_share_if_running`, `speedup_dalys` carries `* success_adj`; `+ speedup_dalys` is in `outcome_total`; no `safety_washing_share`: false assurance from a passing audit is already in `hazard_harm_share` (-6%), so adding the shared audits share would double count; no `regulation_grounding_share`; `speedup_harm_share` removed. The AI `*_cut_per_million` facts are Rethink's presets without x0.772 (shared, read by the model); nothing else in the model changed (the diff holds only the speedup rows, the `outcome_total` term, the harm-share formula edits and the write-up lines named below).
- Plausibility of `capabilities_dollars_per_dollar`: `capabilities_dollars_per_dollar` = `@catastrophe.capabilities_per_dollar_monitoring` (0.2, 0.01-3). Plausible but at the high side for audits of companies' processes that "build no capabilities": the old share was 0 (0 to -3%). A push of about 0.05 (0-1) would fit the text better; at 0.2 the harm is -36.4 DALYs of +173. Not clearly wrong, a judgment; I leave it as low.
- Write-up: no claim that the result cannot be negative and no citation of 0.772 was found; the headline is typed only through `{{result}}`; the findings above list the stale statements.
- audit-model (`npx tsx scripts/audit-model.ts secret-loyalties-investigations-charityevals`): 0 high; mediums: far-below:. audit-receipt: Model-sha above.
- Value changes: none made by this audit.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| (none) | - | - | Scoped round: the shared facts' sources were read as given (Tom's Hardware, Manifund, NickLaing EA Forum post); no number of the model's own changed. |

## Drivers
`capabilities_dollars_per_dollar`, `@catastrophe.ai_capabilities_investment_per_year`, `@catastrophe.speedup_preparation_multiplier`, the AI cuts per $1 million, `ai_catastrophe_chance`.
