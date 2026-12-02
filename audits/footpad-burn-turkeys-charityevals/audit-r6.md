# Audit: footpad-burn-turkeys-charityevals, round 6
Result: 1.468 ced/$ = 1.676e-4 years of healthy life per 1,000 dollars (unchanged from round 5; engine headline 1.6759e-4). Verdict: pass (no high or medium).
Model-sha: 24d5c7ec14b5c392bf93ec4443c75ef7b88b2aba615c29668b7a0e290955957f
Rules: 0.6.0
Scope: round 6 is a scoped verification of round 5's findings and of commit 50c5be93 (`git show 50c5be93 -- writeups/footpad-burn-turkeys-charityevals.md`), plus any new high or medium it introduced. The model file is unchanged since round 5 except its explainer ("a twelfth of a day" now read in the write-up too).
Preflight: pass (no blocking line). Lows (not re-opened): the per-turkey fact swings the result ×0.094 to ×3.24 (a judgment range, waived as before); generated/distributions.json is stale (`npx tsx scripts/summaries.ts`, the builder's).
Previous round: round 5 found one medium and two lows.

Engine cases rerun (headline, and with the broilers' loss removed by `bcc_years_slowed` = 0):

| Case | Result | No-loss result | Loss as a share of the no-loss result |
|---|---|---|---|
| defaults | 1.676e-4 | 1.876e-4 | 10.6% |
| slowdown 0.48 | 1.236e-4 | 1.876e-4 | 34.1% |
| turkey figure 0.4 | 1.575e-5 | 3.573e-5 | 55.9% |
| turkey 0.4, slowdown 0.48 | -2.82e-5 | 3.573e-5 | 178.9% (negative) |
| slowdown 0.48, overlap 25% | -2.55e-5 | 1.876e-4 | 113.6% (negative) |

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | resolved | text | write-up, "What drives the result" | Round 5 medium. Now reads "about a tenth ... about a third ... a little over half; with a high slowdown on a high overlap, or on the low end of the turkey figure, the result turns negative", matching 10.6%, 34.1%, 55.9% and the two negative cases. | table above | none | none |
| 2 | resolved | text | write-up, "Where we differ" | Round 5 low. "about a third of that" matches 2.52 / 8 = 0.31. The "0.4 to 6.3 days ... a fifth to three times" line holds (0.19×, 3.0×). | | none | none |
| 3 | resolved | text | write-up, "How this model was checked" | Round 5 low. The paragraph now covers the pain-weights restatement and the fifth round, and says the result stays positive at the low end of the turkey figure (1.6e-5), turning negative only with a high slowdown (true of both negative cases). | | none | none |

No new high or medium: the diff touched only the write-up; the "twelfth of a day" sentence matches 0.082 per day with a severe lesion (6 × 0.245 + 0.5) / 24, and the "0.245 of disabling pain" weight is the shared fact's. No other stale figure (1.2, 3.6, a twentieth) remains in the write-up or model.

Peer position: ×0.7405 of the cause median, inside the band.

## Sources checked
None re-fetched; no source or value changed since round 5.

## Drivers
As in round 5.
