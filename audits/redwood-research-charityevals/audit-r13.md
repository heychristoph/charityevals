# Audit: redwood-research-charityevals, round 13 (re-verification of rule ai-harms-healthy-years)
Result: -0.03372 years of healthy life per $1,000 (range -0.06676 to 0.002933, 64% of draws at or below zero, as audit-model prints them); was 0.03215 before the rule (the inventory's before and after table).
Verdict: fail
Model-sha: 31719455c0f72f522c2e9eb6d5fc84f1aadefae89ae08591d6827369c6bff64d
Rules: 0.15.1
Scope: scoped verification of rule `ai-harms-healthy-years` on this model only (`git diff 61efceb0 HEAD -- models/catastrophic-risk/redwood-research-charityevals.json writeups/redwood-research-charityevals.md`; docs/normalization.md 2.19 "AI harms in healthy years"; facts/catastrophe.json rows `ai_capabilities_investment_per_year`, `ai_safety_effort_per_year`, `speedup_preparation_multiplier`, `capabilities_per_dollar_*`, `safety_washing_share_*` and the four AI `*_cut_per_million` rows). No source or scope re-audit.
Previous round: round 12's accepted findings are unchanged by this rule; the plausibility mediums audit-model prints (far-below the cause median) are the earlier rounds' accepted ones.

## Findings
| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | write-up | writeups/redwood-research-charityevals.md lines 48-51 | Typed sensitivity figures are all stale and the sentences describe a result that cannot go below zero: "the result moves from 0.0024 to 0.32" (catastrophe chance 0.38% to 50%), "from 0.0032 to 0.32" (cut ten times either way), "the result would be 0.49" (hidden-capabilities paper as misuse work), "about 0.91" (Long-run value set). Recomputed by running the model with the input changed: AI catastrophe chance 0.0038 gives -0.0026 and 0.5 gives -0.337; the misalignment cuts at a tenth give -0.068 and at ten times +0.274; `ai_misuse_cost_share` 0.15 gives +0.572; Long-run value (discount 0.1%, never_started_weight 1) gives +0.877. | Replace with: line 48 "from -0.0026 to -0.34"; line 49 "from -0.068 to 0.27 (the cut also sets the harm of speeding AI up)"; line 50 "would be 0.57"; line 51 "about 0.88". | none (text) |
| 2 | medium | write-up | line 16 and the write-up as a whole | "That share comes from Rethink Priorities' cross-cause model, including its chance that a project backfires" describes the dropped x0.772 step. And nothing in the write-up says that the result is negative because of the speedup harm (`speedup_dalys` -555 DALYs against +244 before alumni), the row the sign depends on; the intro says only "deeply uncertain". | Line 16: "...cross-cause model, without its backfire step". Add after line 16: "Redwood's own harm is counted separately: techniques that make models more useful and quicker to deploy are worth {{row:capabilities_dollars_per_dollar}} $ of capabilities investment per $ ({{range:capabilities_dollars_per_dollar}}), which brings transformative AI earlier and costs the world's safety work a share of a year. At the best guess this outweighs the good, so the result is below zero; it is positive only if the push is under about 1.7 $ per $ (a little over half the best guess)." | none (text) |
| 3 | low | row text | `hazard_harm_share` explainer | "Beyond a typical project's backfire" for an AI cut with no backfire. | Drop the phrase. | none (text) |

## Checks
- The move is the rule's: Speedup block (`capabilities_dollars_per_dollar`, `speedup_base_dollars`, `speedup_safety_dollars_lost`, `speedup_deaths_per_million`, `speedup_future_per_million`, `speedup_deaths_added`, `speedup_future_lost` (never_started), `speedup_future_animal` (side_effect added), `speedup_uov`, `speedup_dalys_from_uov`, `speedup_dalys`): every formula equals the rule's template row for row (diffed against the Redwood model and the rule script's template); `speedup_base_dollars` = `cost_total` (an existing charity, `ai_cost_share` 1); `+ speedup_dalys` is in `outcome_total`; `safety_washing_share` = `@catastrophe.safety_washing_share_research` (-3%) enters `outcome_before_alumni`; no `regulation_grounding_share` (Redwood's work is not what laws are written on: fine); `speedup_harm_share` removed. The AI `*_cut_per_million` facts are Rethink's presets without x0.772 (shared, read by the model); nothing else in the model changed (the diff holds only the speedup rows, the `outcome_total` term, the harm-share formula edits and the write-up lines named below).
- Plausibility of `capabilities_dollars_per_dollar`: `capabilities_dollars_per_dollar` 3 (0.3-50), typed. Defensible: control and alignment techniques that make models more useful (RLHF as the precedent) and remove warning shots; the same as the rule script gives FAR (2) and CAIS (1). Redwood's -0.034 (64% of draws at or below zero) rests entirely on this row: at the low end (0.3) the result is +0.035, at the high end -1.22. I could not call 3 wrong, but it is the row the sign depends on; the explainer already says so.
- Write-up: no claim that the result cannot be negative and no citation of 0.772 was found; the headline is typed only through `{{result}}`; the findings above list the stale statements.
- audit-model (`npx tsx scripts/audit-model.ts redwood-research-charityevals`): 0 high; mediums: none. audit-receipt: Model-sha above.
- Value changes: none made by this audit.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| (none) | - | - | Scoped round: the shared facts' sources were read as given (Tom's Hardware, Manifund, NickLaing EA Forum post); no number of the model's own changed. |

## Drivers
`capabilities_dollars_per_dollar`, `@catastrophe.ai_capabilities_investment_per_year`, `@catastrophe.speedup_preparation_multiplier`, the AI cuts per $1 million, `ai_catastrophe_chance`.
