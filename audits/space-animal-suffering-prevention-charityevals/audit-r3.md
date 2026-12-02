# Audit: space-animal-suffering-prevention-charityevals, round 3
Result: 4.829e-5 ced/$ = 5.513e-9 years of healthy life per 1,000 dollars (range 0.000–8.469e-8, 20% of draws at or below zero, as audit-model prints them: the page's). Verdict: pass.
Model-sha: b47012e22997dccad9e980daa5df14386337d708a1d0b3bcd18c4f1f356be3a4
Rules: 0.6.3
Scope: a scoped verification after rule pain-weights-2026-anchors (commit 2a770b12; docs/normalization.md 2.4). It covers four things: the one moved shared fact is the rule's and applied as its note says; nothing else in the model changed; the hard-coded numbers in the summary, explainers and write-up that depended on it still read true; preflight. The idea, programme, budget and reach are unchanged from round 2.
Preflight: pass (no blocking line). Two lows, both as in round 2: `crewed_test_person_days_per_year` moves the result ×0.25 / ×12.5 (a checked false positive: a skewed judgment of a count); `generated/distributions.json` is out of date (the caller's step: `npx tsx scripts/summaries.ts`).

1. The move is the rule's. `sad_factors.sads_per_farmed_mealworm` went from 1.2 (0.23–7.5) to 1.1 (0.23–7.5). Recomputed from its note: the black soldier fly figure's daily rate, 0.124 a day (5.2 days / 42) over about nine, is 0.0138, taken as 0.014 (the same as `sads_per_farmed_bsf_larva`); 75 × 0.014 + 0.05 = 1.10; ends 56 × 0.004 + 0.002 = 0.226 (0.23) and 120 × 0.06 + 0.3 = 7.5. Matches. Only the daily rate moved (0.015 to 0.014); the days, slaughter and ends are the same.
2. Nothing else changed. `git diff ee93d692 HEAD` on the model file is empty, so the Model-sha equals round 2's (the content sha covers the model file, not shared facts). The headline moves ×0.9165 (6.015e-9 to 5.513e-9), the fact's ratio 1.1 / 1.2 = 0.9167: the result is linear in it (a product). The 20% at or below zero is unchanged.
3. Dependent text. The summary and write-up use {{result}}, {{high}} and row placeholders; they carry no hard-coded number from the old 1.2 or the old headline. The `sads_per_larva_hatched` explainer gives no figure of the fact. The write-up has no percentages or multiples of the result. The tornado still lists the fact fourth.

## Findings
None at high or medium.
| # | Severity | Category | Row | Finding | Fix |
|---|---|---|---|---|---|
| 1 | low | generated | whole model | `generated/distributions.json` is out of date. | Run `npx tsx scripts/summaries.ts` before merging. |

## Sources checked
No new source: the figure rests on the shared fact's note, whose sources were checked in earlier rounds.
