# Audit: humane-society-of-the-united-states-charityevals, round 3 (scoped verification)

Result: 2.038 ced/$ = 2.326e-4 years of healthy life per $1,000 (range 7.843e-5 – 8.266e-4, 0% of draws at or below zero, as audit-model prints them); unchanged from round 2. Verdict: **pass** (0 high, 0 medium, 0 low).
Model-sha: 3e284fc4353044885ada2bf5093a07df7526987e30644ad1403925eca99f9adf
Rules: 0.5.1
Scope: unchanged. This round covers only five rows that copied shared companion-animal figures as literals (INV-4): `vet_pain_days_per_animal`, `neu_female_share`, `neu_litters_per_year`, `neu_young_death_share` and `pets_per_household` now read `@companion_animals.*`, as the ASPCA, Dogs Trust and PETA models do.
Preflight: audit-model exits 0 (no high finding; every normalization invariant holds).
Previous round: round 2 had no high or medium.

## Checks

- **Same values.** Each of the five rows' old literal equals the shared fact's low/best/high.
- **Same result.** The old model file and the new one give the same headline (2.3263e-4) and the same page range as round 2.

Re-stamped (2 Dec 2026), rule pain-weights-2026: 2026 SADs weight hurtful pain at 0.245 and annoying at 0.057 of disabling pain (AIM's v2 pain scaling), not the unsourced tenth and hundredth; judgments restated from their hours by pain level. Mechanical: headline 0.0002326 → 0.0002328 (+0.059%), 43 rows changed, against the tree before the rule.

Re-stamped (3 Dec 2026): enforcement taken out of the evidence adjustment, where it repeated the share delivered or enforced (double-counting audit). Mechanical: headline 0.0002673 → 0.0002681 (+0.27%), 14 rows changed, against HEAD.
