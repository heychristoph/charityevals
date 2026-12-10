# Audit: securebio-charityevals, round 13 (re-verification of rule ai-harms-healthy-years)
Result: 2.775 years of healthy life per $1,000 (range 0.3215 to 17.57, 0% of draws at or below zero, as audit-model prints them); was 2.465 before the rule (the inventory's before and after table).
Verdict: fail
Model-sha: 52a5fe2c4a16705f36a23f613a7bbed495f91f901f254b677c05df192db49a38
Rules: 0.15.1
Scope: scoped verification of rule `ai-harms-healthy-years` on this model only (`git diff 61efceb0 HEAD -- models/catastrophic-risk/securebio-charityevals.json writeups/securebio-charityevals.md`; docs/normalization.md 2.19 "AI harms in healthy years"; facts/catastrophe.json rows `ai_capabilities_investment_per_year`, `ai_safety_effort_per_year`, `speedup_preparation_multiplier`, `capabilities_per_dollar_*`, `safety_washing_share_*` and the four AI `*_cut_per_million` rows). No source or scope re-audit.
Previous round: round 12's accepted findings are unchanged by this rule; the plausibility mediums audit-model prints (far-below the cause median) are the earlier rounds' accepted ones.

## Findings
| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | double count | `speedup_harm_share` (kept) and writeups/securebio-charityevals.md line 41 | The retained row's explainer is wholly about AI work ("the Virology Capabilities Test is a capability benchmark that developers report and could tune toward, and evaluations map what models can do"), and the rule keeps `speedup_harm_share` only for the mixed models' NON-AI work. That AI push is now counted by `capabilities_dollars_per_dollar` ("its AI work includes testing what AI models can do in biology"), so the VCT benchmark is counted twice: once as -2% of the whole modelled value (pandemic work included, which no benchmark touches) and once as the dollar-based row. SecureBio's non-AI work (the Nucleic Acid Observatory, SecureDNA) has no speed-up of dangerous capabilities to price. | Set `speedup_harm_share` best to 0 (low -0.01, high 0) and rewrite its explainer and line 41 to say the benchmark's push is counted in `capabilities_dollars_per_dollar`, or remove the row and its uses in `outcome_before_alumni`, `proliferation`-type formulas that read it (two references) and the line-41 sentence "The Virology Capabilities Test is a benchmark AI developers could tune toward, at -2%". | headline up by about 2% of the value before alumni (2.775 to about 2.83) |
| 2 | low | write-up | line 22 | "including its chance that a project backfires" is still true for the pandemic and nuclear cuts, but SecureBio's AI cut no longer has the step. | Add "(for the pandemic and nuclear cuts; the AI cut has none)". | none (text) |
| 3 | low | write-up | line 49 | "With the Long-run value set ... the result rises to about 26": the model gives 27.0. | Type "about 27". | none (text) |

## Checks
- The move is the rule's: Speedup block (`capabilities_dollars_per_dollar`, `speedup_base_dollars`, `speedup_safety_dollars_lost`, `speedup_deaths_per_million`, `speedup_future_per_million`, `speedup_deaths_added`, `speedup_future_lost` (never_started), `speedup_future_animal` (side_effect added), `speedup_uov`, `speedup_dalys_from_uov`, `speedup_dalys`): every formula equals the rule's template row for row (diffed against the Redwood model and the rule script's template); `speedup_base_dollars` = `cost_total * ai_cost_share` (mixed charity, `ai_cost_share` 0.2211); `+ speedup_dalys` is in `outcome_total`; no `safety_washing_share` (not an audit lab cites at scale: the AI evaluations are a fifth of spend); no `regulation_grounding_share`; `speedup_harm_share` KEPT, as the rule allows for the mixed models, at -2% (-8% to 0), still in `outcome_before_alumni`; but see finding 1: its content is AI work. The AI `*_cut_per_million` facts are Rethink's presets without x0.772 (shared, read by the model); nothing else in the model changed (the diff holds only the speedup rows, the `outcome_total` term, the harm-share formula edits and the write-up lines named below).
- Plausibility of `capabilities_dollars_per_dollar`: `capabilities_dollars_per_dollar` 0.3 (0.02-5), typed ("mixedbio"): its AI evaluations measure what models can do in biology, which developers use. Plausible; the cost is -18.6 DALYs against +24,080, so it hardly moves the headline (the +13% is the AI cut losing x0.772, the pandemic and nuclear cuts keep it). No change.
- Write-up: no claim that the result cannot be negative and no citation of 0.772 was found; the headline is typed only through `{{result}}`; the findings above list the stale statements.
- audit-model (`npx tsx scripts/audit-model.ts securebio-charityevals`): 0 high; mediums: none. audit-receipt: Model-sha above.
- Value changes: none made by this audit.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| (none) | - | - | Scoped round: the shared facts' sources were read as given (Tom's Hardware, Manifund, NickLaing EA Forum post); no number of the model's own changed. |

## Drivers
`capabilities_dollars_per_dollar`, `@catastrophe.ai_capabilities_investment_per_year`, `@catastrophe.speedup_preparation_multiplier`, the AI cuts per $1 million, `ai_catastrophe_chance`.
