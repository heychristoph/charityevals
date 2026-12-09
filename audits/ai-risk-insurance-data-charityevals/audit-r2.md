# Audit: ai-risk-insurance-data-charityevals, round 2
Result: 3.614e-6 daly/$ = 0.0036 years of healthy life per 1,000 dollars (range 0.000–0.043, 22% of draws at or below zero, as audit-model prints them: the page's); cause median 0.336 (×0.011). Verdict: pass.
Model-sha: 64983478fc1da169bd2b67302070728b867ba8aae768e70c6dc3caa8baad0d26
Rules: 0.9.0
Scope: unchanged from round 1. An idea model (theoretical, no accounts): a US nonprofit building an open AI loss database and open risk models for insurers, reinsurers and regulators over its first five years, about $5.17M. This is a scoped round-2 check of round 1's highs and mediums and of the changes made for them (fix notes: /tmp/fixnotes/ai-risk-insurance-data-charityevals.md).
Preflight: pass (one low: generated/distributions.json out of date, run `npx tsx scripts/summaries.ts`)
Previous round:
- 1 high (`ai_misuse_cost_share` valued insurable misuse at the catastrophic-misuse preset): **resolved**. The row is now the formula `@catastrophe.ai_safety_grants_misuse_share`. It is redefined as the share of the catastrophe-relevant data that bears on catastrophic misuse. The explainer gives the RAND fn 5 reasoning and states the fact's rule (field mix, never the preset gap). The claims-data quote is gone. `ai_misuse_value_share` is now 0.91. That is how the field's mix behaves under the two presets in every model that uses the fact, so it is not a gap in this model.
- 2 high (credit cut twice for the carriers): **resolved**. `attr_misuse` and `attr_autonomous` are now 0.75 (0.5–0.9) and name the non-adopter co-producers (taxonomy researchers, incident databases, co-funders). Carriers are credited only under `mobiliser_share`. `attribution_share` is 0.225 = 0.75 × 0.3. The write-up and story question match.
- 3 high (harm under-sized): **resolved**. `speedup_harm_share` is now −0.35 (−1.0 to 0). The explainer covers moral hazard plus cheaper cover across the whole data product, against the catastrophe-relevant tenth, with the cyber record as the reference class. The route share (5%), the gap note and the write-up are updated. Check: at −1.0 the side-effect sum is 1 + 0.14 − 1.0 − 0.03 = 0.11, and the tornado low (5.2e-4 = 0.145× the result) matches.
- 4 medium (`work_to_effect_years` contradicted its source): **resolved**. It is now 5 (2–12), with the DHS 10–15 years as the upper anchor and early pricing on sparse data as the low end. The write-up Timing line uses `{{row:work_to_effect_years}}`.
- 5 medium (`uptake_adj` without a reference class): **resolved**. It is now 0.3 (0.05–0.8), with the cyber market named as the reference class (low end) and regulators' requirements (Weil) as the high end.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | `ai_misuse_value_share` explainer | The explainer says "even at the field's 10% mix", but the shared fact `ai_safety_grants_misuse_share` now stands at 0.08 (0.04–0.15). The fix notes also say 0.1 (0.05–0.2). The row reads the fact, so the number is right and only the text is stale. | facts/catastrophe.json `ai_safety_grants_misuse_share` | Replace "10%" with `{{row:ai_misuse_cost_share}}` or "the field's typical mix". | none |
| 2 | low | presentation | write-up "How this model was checked" | The write-up says "Together these lowered the result by about five sixths". The live result is 0.0036 against 0.0269, a fall of 87%, about seven eighths. "Round 2 … is pending" also needs updating. | audit-model bottom line 0.003614 | Say "by about seven eighths" (or give no fraction), and record round 2 as passed. | none |

No new high or medium was introduced by the changes. The changed rows are consistent across row, routes, gaps, story and write-up. The live placeholders carry the numbers, and the shared fact is read rather than copied.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `attr_misuse`, `attr_autonomous` (new quote) | rand.org …/RRA5100/RRA5130-1/RAND_RRA5130-1.pdf | verified | "Therefore, policy researchers and brokers, carriers, and reinsurers should develop a common taxonomy for AI incidents, claims, and controls." p. 27 |
| `unmodelled_benefits_adj` (new quote) | same | verified | "Therefore, insurers and reinsurers should conduct and disclose AI aggregation scenario analysis focusing on actual deployment use cases of AI tools, shared model dependency, common infrastructure failure, and regulatory shock." |
| `catastrophe_relevant_share`, `hazard_harm_share` (corrected URL) | same | verified | fn 5: "these are beyond the scope of U.S. insurability and, therefore, of this research" |
| write-up data-gap line | same | verified | "public information on AI claims data is nonexistent" |
| `uptake_adj`, `speedup_harm_share` | tylermoore.utulsa.edu/govins20.pdf | verified in round 1, unchanged | quote and anchor now match the values |
| `work_to_effect_years` | route-fifty.com … dhs-preps-cyber-incident-data-repository | verified in round 1 | now used as the upper anchor, consistent with 5 (2–12) |
| `ai_misuse_cost_share` | facts/catastrophe.json | read | shared fact, 0.08 (0.04–0.15); not audited here |

## Drivers
1. `ai_catastrophe_chance` (slider), shared.
2. `@catastrophe.ai_misuse_catastrophe_cut_per_million`, shared. Through the field's mix it still carries about 91% of the value, as in every model that uses the fact.
3. `mobiliser_share` (slider), shared. It is now cut only once (attribution 0.225).
4. `uptake_adj` 0.3 (0.05–0.8), a judgment with the cyber-insurance record as its reference class.
5. `win_years_counted` (shared), then `speedup_harm_share` −0.35 (−1 to 0) and `catastrophe_relevant_share` 0.1 (0.03–0.3), both judgments anchored on the cyber record and on RAND fn 5.

What would most improve the model: an empirical anchor for how far AI-insurance pricing changes deployers' or developers' practice (the first AIUC-1 audit outcomes, or premium-control data from Armilla or Munich Re). That would narrow uptake and the moral-hazard offset, which together span about 18× of the result. The left-out staff-alumni route (about +500%) awaits the family proposal.
