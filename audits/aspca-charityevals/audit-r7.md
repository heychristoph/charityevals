# Audit: aspca-charityevals, round 7 (scoped verification)

Result: 1.171 ced/$ = 1.336e-4 years of healthy life per $1,000 (range 2.169e-5 – 5.802e-4, 0% of draws at or below zero, as audit-model prints them); unchanged from round 6. Verdict: **pass** (0 high, 0 medium, 0 low).
Model-sha: 4c02ab748a2811e680bce9e1974a0d609ef23295be4e5dbc53e4245484c16534
Rules: 0.5.1
Scope: unchanged. This round covers only `git diff d3be6f5b4 0407cb888 -- models/animal-welfare/aspca-charityevals.json`: the PETA build moved 15 companion-animal judgments into facts/companion_animals.json, and the model's rows now read them.
Preflight: audit-model exits 0 (no high finding; every normalization invariant holds).
Previous round: round 6 had no high or medium.

## Checks

- **Same values.** Each of the 15 rows' old literal equals the shared fact's low/best/high, except `food_suffering_per_pet_day` (was 0.002/0.01/0.04, the fact 0.003/0.01/0.03): the best guess is unchanged and the range is the one every companion-animal model now shares.
- **Same result.** The old model file run against today's facts and the new one give the same headline (1.3364e-4) and the same page range as round 6.
