# Audit: secret-loyalty-audits-charityevals, round 6 (re-verification of rule ai-harms-healthy-years)
Result: 0.002907 years of healthy life per $1,000 (range -0.2226 to 0.1416, 52% of draws at or below zero, as audit-model prints them); was 0.007866 before the rule (the inventory's before and after table).
Verdict: fail
Model-sha: 4a54fb291e5e85adce94d6f8b997a402b790fa2b6da4bf617f9e8864a14d11bf
Rules: 0.15.1
Scope: scoped verification of rule `ai-harms-healthy-years` on this model only (`git diff 61efceb0 HEAD -- models/catastrophic-risk/secret-loyalty-audits-charityevals.json writeups/secret-loyalty-audits-charityevals.md`; docs/normalization.md 2.19 "AI harms in healthy years"; facts/catastrophe.json rows `ai_capabilities_investment_per_year`, `ai_safety_effort_per_year`, `speedup_preparation_multiplier`, `capabilities_per_dollar_*`, `safety_washing_share_*` and the four AI `*_cut_per_million` rows). No source or scope re-audit.
Previous round: round 5's accepted findings are unchanged by this rule; the plausibility mediums audit-model prints (far-below the cause median) are the earlier rounds' accepted ones.

## Findings
| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | write-up | writeups/secret-loyalty-audits-charityevals.md line 53 and line 116 | Line 53 "Speed-up from model access | in a catch-all | 0 | 0, down to -2%" and line 116 "speed-up, in the harm shares" describe the removed share; the push is now `capabilities_dollars_per_dollar` ({{row:capabilities_dollars_per_dollar}} $ per $), `speedup_dalys` -31.4 DALYs against +33.9 before the harm (+12.6 after, alumni included), which is why the result fell from 0.0079 to 0.0029. | Line 53: "Speed-up: audit tooling and model access feed capabilities work | its own row, in healthy years | {{row:capabilities_dollars_per_dollar}} $ of capabilities investment per $". Line 116: "what published methods teach an attacker (hazard share) and the capabilities push (its own row, in healthy years)". | none (text) |
| 2 | low | category | `capabilities_dollars_per_dollar` | See the plausibility note: monitoring (0.2) vs the sibling audit ideas' safety-evaluation figure (0.5). | State in the explainer why audits of models for hidden loyalties sit with monitoring, or set the row to `@catastrophe.capabilities_per_dollar_safety_evals` with `safety_washing_share_audits` and take the false-assurance term out of `unmodelled_benefits_adj` (result then about -0.009). | result about -0.009 if re-categorised |

## Checks
- The move is the rule's: Speedup block (`capabilities_dollars_per_dollar`, `speedup_base_dollars`, `speedup_safety_dollars_lost`, `speedup_deaths_per_million`, `speedup_future_per_million`, `speedup_deaths_added`, `speedup_future_lost` (never_started), `speedup_future_animal` (side_effect added), `speedup_uov`, `speedup_dalys_from_uov`, `speedup_dalys`): every formula equals the rule's template row for row (diffed against the Redwood model and the rule script's template); `speedup_base_dollars` = `cost_total * scale_share_if_running`, `speedup_dalys` carries `* success_adj`; `+ speedup_dalys` is in `outcome_total`; no `safety_washing_share` (false assurance from clean audits is already netted in `unmodelled_benefits_adj`, so adding the share would double count); no `regulation_grounding_share`; `speedup_harm_share` removed. The AI `*_cut_per_million` facts are Rethink's presets without x0.772 (shared, read by the model); nothing else in the model changed (the diff holds only the speedup rows, the `outcome_total` term, the harm-share formula edits and the write-up lines named below).
- Plausibility of `capabilities_dollars_per_dollar`: `capabilities_dollars_per_dollar` = `@catastrophe.capabilities_per_dollar_monitoring` (0.2, 0.01-3). This idea audits AI models themselves with automated tooling; the sibling auditing ideas (independent AI auditors, CoT monitorability) use the safety-evaluation figure (0.5, 0.05-8) and `safety_washing_share_audits`. The monitoring figure is defensible (audits find a hidden behaviour, they do not make models more useful) but not obviously the right bucket; at 0.5 the result would be about -0.008 (+0.0029 now; about -0.009 with the audit safety-washing share), so the sign of the headline rests on the category. Flagged low, a judgment the builder should state in the explainer.
- Write-up: no claim that the result cannot be negative and no citation of 0.772 was found; the headline is typed only through `{{result}}`; the findings above list the stale statements.
- audit-model (`npx tsx scripts/audit-model.ts secret-loyalty-audits-charityevals`): 0 high; mediums: far-below:. audit-receipt: Model-sha above.
- Value changes: none made by this audit.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| (none) | - | - | Scoped round: the shared facts' sources were read as given (Tom's Hardware, Manifund, NickLaing EA Forum post); no number of the model's own changed. |

## Drivers
`capabilities_dollars_per_dollar`, `@catastrophe.ai_capabilities_investment_per_year`, `@catastrophe.speedup_preparation_multiplier`, the AI cuts per $1 million, `ai_catastrophe_chance`.
