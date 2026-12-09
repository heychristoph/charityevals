# Audit: ai-readable-animal-data-charityevals, round 7 (re-verification of rules sads-v2 and broiler-breeders)
Result: 0.03522 ced/$ = 2.084e-4 years of healthy life per 1,000 dollars (range 0.000 - 0.002013, 20% of draws at or below zero); unchanged from round 6 (write-up text only). Hens' climate harm -0.000383 against their gain +0.007348 ced/$ (5.2%); broilers' gain +0.028254, 3.8 times the hens' gain.
Verdict: pass
Model-sha: b565320c8a322ab8f479f209ab237150be6278bd29da765a180a38b440723fe9
Rules: 0.11.1
Scope: the fix commit edead416 (`git diff 32d7ca47..edead416`: write-up line 55 and line 62 only; the model file is unchanged); both sentences checked against the round-6 rows; the write-up and model grepped for the old composition ("outweigh", "similar size", "net harm", "decide whether").
Previous round: round 6 finding 1 (medium, two write-up sentences on the old composition): resolved. Line 55 now says the hens' climate harm is about 5% of their gain, so the weights move how much the hens add, not whether (5.2%); line 62 says almost none of the draws fall below zero, the hens' emissions are about 5% of their gain and the chickens' gain is four times the hens' (0.028254 / 0.007348 = 3.8; 4.1 against the hens' net 0.006965), which matches the round-6 finding that the stored 20th-percentile draw is positive and 19.5% of draws are exactly zero. The only remaining "turn the result negative" is the build history of round 2 (line 97), read as history.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| (none) | | | | No new finding from the fix. | | |

## Checks
- Preflight: passes (no blocking line). One medium, `implementation_adj` does not read the shared pledge-fulfilment rate: on main too, known. audit-model: the same medium plus `spread`, as before.
- Value changes: none.

## Sources checked
No sourced number changed; none re-fetched.

## Drivers
Unchanged: mobiliser_share, ai_purchase_share, share_reached, daly_per_sad, missing_data_discount, win_years_counted, `chicken_vs_person`.
