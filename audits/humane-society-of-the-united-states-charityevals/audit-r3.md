# Audit: humane-society-of-the-united-states-charityevals, round 3 (scoped verification)

Result: 2.038 ced/$ = 2.326e-4 years of healthy life per $1,000 (range 7.843e-5 – 8.266e-4, 0% of draws at or below zero, as audit-model prints them); unchanged from round 2. Verdict: **pass** (0 high, 0 medium, 0 low).
Model-sha: 39ad637ce35ff9734d2111d2e6b7a2aa6728be5dd85937bef8b2b28ad0d0956d
Rules: 0.5.1
Scope: unchanged. This round covers only five rows that copied shared companion-animal figures as literals (INV-4): `vet_pain_days_per_animal`, `neu_female_share`, `neu_litters_per_year`, `neu_young_death_share` and `pets_per_household` now read `@companion_animals.*`, as the ASPCA, Dogs Trust and PETA models do.
Preflight: audit-model exits 0 (no high finding; every normalization invariant holds).
Previous round: round 2 had no high or medium.

## Checks

- **Same values.** Each of the five rows' old literal equals the shared fact's low/best/high.
- **Same result.** The old model file and the new one give the same headline (2.3263e-4) and the same page range as round 2.
