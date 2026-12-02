# Audit: footpad-burn-turkeys-charityevals, round 5
Result: 1.468 ced/$ = 1.676e-4 years of healthy life per 1,000 dollars (range 0.000–0.004325, 78% of draws at or below zero, as audit-model prints them: the page's); cause median 2.263e-4 (×0.7405). Verdict: fail (one medium, the write-up's sentence on the broilers' loss).
Model-sha: 24d5c7ec14b5c392bf93ec4443c75ef7b88b2aba615c29668b7a0e290955957f
Rules: 0.6.0
Scope: round 5 is a scoped verification of rule pain-weights-2026 (commit d24bb3e3; inventory/rule-changes/pain-weights-2026.md): that the move 8.72e-5 → 1.676e-4 (+92%) is the rule's and applied as it says, that nothing else in the model changed (`git diff 1cba8c37 d24bb3e3` on the model and the write-up), and that every number in the write-up and explainers that depends on the figure or the headline still reads true. The idea, programme, budget and every other value are unchanged.
Preflight: pass (no blocking line). Lows: the per-turkey fact swings the result ×0.094 to ×3.24 (a real judgment range, waived as in earlier rounds); generated/distributions.json is stale (`npx tsx scripts/summaries.ts`, the builder's).
Previous round: round 4 passed with no finding; its lows are the builder's and not re-opened.

1. The move is the rule's. sad_factors.sads_per_turkey_footpad_standard note: pain per day with a severe lesion (6 × 0.245 + 0.5) / 24 = 0.082 (was (6 × 0.1 + 0.5) / 24 = 0.046); 0.43 × 60 × 0.082 = 2.1 (was 1.2); ends a fifth and three times the best guess, 0.4 and 6.3 (was 0.25 and 3.6). pain_weight_hurtful_2026 is 0.245 (15.4 / 62.8 in the ACE 2026 sheet's battery hen rows). The headline rises ×1.92 against the fact's ×1.75 because the broilers' loss, unchanged, is a smaller deduction from a larger gain (loss share 10.6% of the gain at the defaults, was 18.7%).
2. Nothing else changed. The model diff is one explainer (`sads_per_animal_year`: "a twentieth" → "a twelfth"); the write-up diff is the three passages the owner named. No value, row or range moved in the model file.
3. Dependent text. Reproduced with the engine (inputs overridden, headline with and without the broilers' loss):

| Case | Result | Loss as a share of the no-loss result |
|---|---|---|
| defaults | 1.676e-4 | 10.6% |
| slowdown 0.48 | 1.236e-4 | 34% |
| turkey figure 0.4 | 1.575e-5 | 56% |
| turkey 0.4, slowdown 0.48 | -2.82e-5 | 179% (negative) |
| slowdown 0.48, overlap 25% | -2.55e-5 | 114% (negative) |

AIM's figure (3.156e-4) is still higher than ours, so "higher than ours" holds. "A fifth to three times its best guess" holds (0.19×, 3.0×).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | text | write-up, "What drives the result" | The sentence giving the broilers' loss as a share of the result is stale. A larger turkey gain makes the same loss a smaller share: at the defaults it takes about a tenth (10.6%), not a fifth; at the high end of the slowdown about a third (34%), not three-fifths; at the low end of the turkey figure a little over half (56%), not nearly all. The result at that low end is 1.6e-5, still above zero. A high slowdown at the low end of the turkey figure now turns it negative (-2.8e-5), which the sentence omits. | table above | Replace "At the defaults the broilers' loss takes about a fifth off the turkeys' gain; at the high end of the slowdown it takes about three-fifths, and at the low end of the turkey figure nearly all of it; with a high slowdown on a high overlap the result turns negative." with "At the defaults the broilers' loss takes about a tenth off the turkeys' gain; at the high end of the slowdown it takes about a third, and at the low end of the turkey figure a little over half; with a high slowdown on a high overlap, or on the low end of the turkey figure, the result turns negative." | none (text) |
| 2 | low | text | write-up, "Where we differ", Suffering per turkey | "get about a quarter of that, with the other gains of drier litter": the figure with the other gains is 2.1 × 1.2 = 2.5 days, about a third of eight (2.1 alone is a quarter). The old "a fifth" was the inclusive reading (1.44 / 8). | 2.52 / 8 = 0.31 | "about a third of that, with the other gains of drier litter" (or "about a quarter of that, before the other gains of drier litter"). | none (text) |
| 3 | low | text | write-up, "How this model was checked" | Add a line that a fifth round checked the pain-weights-2026 restatement (the sentence on rounds ends at the fourth). It also still says the result stays "just above zero" at the low end of the turkey figure; it is 1.6e-5, a tenth of the default, so "still above zero" is plainer. | | Reword when fixing finding 1. | none (text) |

Peer position: ×0.7405 of the cause median, inside the band (was ×0.397).

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `sads_per_animal_year` (pain weights) | https://docs.google.com/spreadsheets/d/14D-LlxdO88dVXyY9FlNJd6oJfX9PCCIJCKavTERTQEU/edit | not re-fetched | Shared fact `pain_weight_hurtful_2026` (0.245), verified by the rule's own round; arithmetic of the footpad note recomputed here. |

## Drivers
1. `chicken_vs_person` (shared slider).
2. `@sad_factors.sads_per_turkey_footpad_standard`: a judgment (0.4–6.3).
3. `$win_years_counted` (shared).
4. `$mobiliser_share` (shared), then `engaged_share`: a judgment (8–60%).
5. `$daly_per_sad` and `$missing_data_discount` (shared). After them: `commitment_chance`, the broiler fulfilment rate, `bcc_overlap_share` and `bcc_years_slowed`.
