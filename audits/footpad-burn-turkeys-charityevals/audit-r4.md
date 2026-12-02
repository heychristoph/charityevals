# Audit: footpad-burn-turkeys-charityevals, round 4
Result: 0.7639 ced/$ = 8.720e-5 years of healthy life per 1,000 dollars (range 0.000–0.006059, 80% of draws at or below zero, as audit-model prints them: the page's); cause median 2.199e-4 (×0.397). Verdict: pass.
Model-sha: a9bd51e008c435425f61eacf480b5a92d8d821b9b82568c992e4ce225458b660
Rules: 0.5.13
Scope: round 4 is a scoped verification of round 3's medium and the change made for it (`git diff 76df3b20 6f1d2232`: one explainer in the model, two passages of the write-up), plus any new high or medium those changes introduced. The idea, its programme, its budget and every value are unchanged ($1.73M over five years; Ambitious Impact's 2020 campaign, with the ask made concrete as the American Humane plant benchmark).
Preflight: pass (no blocking line). Lows: the per-turkey fact swings the result ×0.027 to ×3.5 (a real judgment range, waived as in earlier rounds); generated/distributions.json and usage.json are stale (`npx tsx scripts/summaries.ts`, the builder's).
Previous round:
- 1 (medium, the write-up's sign sentence): resolved. The sentence now reads "at the high end of the slowdown it takes about three-fifths, and at the low end of the turkey figure nearly all of it; with a high slowdown on a high overlap the result turns negative". Against the numbers: slowdown 0.48 alone gives 4.326e-5 against 1.072e-4 with no loss, a loss of 60%, "about three-fifths"; the tornado's low end of the turkey figure (0.25) gives 2.354e-6, so the loss takes nearly all of the gain and the result stays just above zero; a high slowdown on a high overlap gave -1.059e-4 in round 3, negative. The defaults' "about a fifth" (18.7%) is unchanged. "How this model was checked" now says the low end leaves the result just above zero and that a fourth round checks it, which is true.
- 2 (low, `bcc_overlap_share` explainer): fixed. It quotes Provisioner Online's quote of CIWF, says "the members of its US Working Group for Broiler Welfare alone", and drops "to check". The 1.5% still follows (142M ÷ 9.4B).
- Lows from earlier rounds: unchanged and not re-opened.

No finding: the two changed passages introduce no high or medium. The model's values, rows and ranges are identical to round 3 (`git diff` shows only the explainer text), the result reproduces at 8.720e-5, and the working copy is the model as committed at 6f1d2232. The site text makes no comparison with other charities or peers.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| none | | | | | | | |

Peer position: ×0.397 of the cause median, inside the band; unchanged from round 3.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `bcc_overlap_share` (second source) | https://provisioneronline.com/articles/116676-chickentrack-report-highlights-better-chicken-commitment-progress | verified in round 3 | The explainer's quotation is the one round 3 verified: "More than 140 million birds are set to benefit from Compassion in World Farming's U.S. Working Group for Broiler Welfare alone." |
| `bcc_overlap_share` (ChickenTrack report) | https://www.ciwf.com/media/7457132/ciwf_chickentrackreport_2023_usa_final-spreads.pdf | unreachable | Bot check in round 3, now said so in the explainer. |

## Drivers
1. `@sad_factors.sads_per_turkey_footpad_standard`: a judgment (0.25–3.6).
2. `$win_years_counted` (shared).
3. `chicken_vs_person` (shared slider).
4. `$mobiliser_share` (shared), then `engaged_share`: a judgment (8–60%).
5. `$daly_per_sad` and `$missing_data_discount` (shared). After them: `commitment_chance`, the broiler fulfilment rate, `bcc_overlap_share` (unanchored above the ChickenTrack floor) and `bcc_years_slowed`.

What would most improve the model: plant footpad-score data from a company would replace the largest judgment, and named buyers' chicken volumes would anchor the overlap.
