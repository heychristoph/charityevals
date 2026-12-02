# Audit: open-farm-monitoring-data-charityevals, round 4
Result: 0.1573 ced/$ = 1.796e-5 years of healthy life per 1,000 dollars (range 0.000–3.373e-4, 72% of draws at or below zero, as audit-model prints them: the page's). Verdict: pass.
Model-sha: 74d5855f116499626a6c491d816857de03bf77ba0e0aebdd9871f9b70f23b593
Rules: 0.6.0
Scope: a scoped verification after rule pain-weights-2026 (commit 1438109e; docs/normalization.md 2.4). It covers four things: the one moved fact is the rule's and applied as it says; nothing else in the model changed; the hard-coded numbers in the write-up and explainers that depend on it still read true; preflight. The idea, programme, budget and reach are unchanged from round 3.
Preflight: pass (no blocking line). One low: generated/distributions.json is out of date for this model (the caller's step: `npx tsx scripts/summaries.ts`).

1. The move is the rule's. `sad_factors.sads_per_severe_footpad_lesion_averted` went from 0.8 (0.15–3) to 2.1 (0.47–6). Recomputed from its note with hurtful 0.245 and annoying 0.057 (facts pain_weight_hurtful_2026, pain_weight_annoying_2026): 0.5 × 0.245 + 0.5 × 0.057 + 0.01 = 0.161 a day (low 0.095, high 0.3); 12 days × 0.161 × 1.1 = 2.1; ends 5 × 0.095 = 0.47 and 20 × 0.3 = 6. Days (12, 5–20) and the hock-burn tenth are untouched. Matches.
2. Nothing else changed. The model file's diff against 03845be8 is empty; the write-up's only change is "twentyfold" to "thirteenfold" in the Effect bullet (6 / 0.47 = 12.8, true). The result moves ×2.6 (6.841e-6 to 1.796e-5), as the fact moves ×2.6 (2.1 / 0.8); the pass-through is linear, as the formula is a product.
3. Dependent text. The summary's "about three draws in four are zero" matches 72%; "the rest span more than a hundredfold" still holds. The explainer of `sads_per_severe_lesion` and the write-up carry no number of the old figure. No sentence gives a share of the result or the headline (the write-up and summary use {{result}}). Tornado: the fact is still fourth; the write-up names no driver order.

## Findings
None at high or medium.
| # | Severity | Category | Row | Finding | Fix |
|---|---|---|---|---|---|
| 1 | low | generated | whole model | `generated/distributions.json` is out of date. | Run `npx tsx scripts/summaries.ts` before merging. |

## Sources checked
No new source: the figure rests on the shared fact's note, whose sources were checked in earlier rounds and by the footpad model's receipts.
