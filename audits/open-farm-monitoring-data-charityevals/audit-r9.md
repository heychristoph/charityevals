# Audit: open-farm-monitoring-data-charityevals, round 9 (scoped verification of rules sads-v2 and broiler-breeders)
Result: 0.002596 years of healthy life per $1,000 (range 0.000 – 0.0479; 66% of draws at zero or below), before 0.001164 (+123%). 0.4388 chicken pain days a dollar, all broiler chickens (2026 SADs); buyers' terms, the French rule and the EU rule branches. Verdict: pass.
Verdict: pass
Model-sha: 782dd359f89c7fbfe65314829f9420a0532df54f0cf0f05fba1566872485c55b
Rules: 0.11.1
Scope: Only the shared-fact changes of rules sads-v2 (2026 SADs restatement, chicken slider re-anchored 0.0023237 to 0.0051832, replaced meal rebuilt) and broiler-breeders (Better Chicken Commitment 0.64 to 0.76) as they reach this model, plus the model's own text and judgments that type a figure those rules changed. The model file and writeup are unchanged since 6ca6ece6 (git diff empty). No re-audit of earlier rounds.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | mechanical | audit-model | 'spread' medium (13554x): the summary already says most draws are zero and the rest span a hundredfold. Not new. | audit-model | none | none |

Checks
- **The move is the rule's**: no row changed (rows changed: none). The model is all 2026 SADs (sads_per_severe_footpad_lesion_averted, ced_chicken on aim_sads.chicken_2026, weight 1), no money term, so the headline rises by the slider's 2.23x exactly (0.001164 to 0.002596): the 2026-SADs branch rises about 2.2x, as the rules say.
- **Model-own constants**: implementation_adj reads sad_factors.commitment_fulfilment_broiler (not the BCC figure); the 0.64 to 0.76 broiler-breeders change does not touch it. 'About 0.1 SADs each' for pigs in the gaps list is a 2026 figure, unchanged.
- **Text**: no figure the rules changed.
- **Preflight**: no blocking line.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| (none) | - | not re-fetched | Scoped. |

## Drivers
Not re-assessed. Whether buyers share data and enforce thresholds; how much a lesion hurts (shared, twenty-fold).

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline unchanged, against the tree before the rule.
