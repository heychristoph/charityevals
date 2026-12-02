# Audit: good-food-institute-charityevals, round 6 (scoped verification)

Result: 3.641 ced/$ = 4.157e-4 years of healthy life per $1,000 (range 2.094e-5 – 3.642e-3, 0% of draws at or below zero, as audit-model prints them); unchanged from round 5. Verdict: **pass** (0 high, 0 medium, 0 low).
Model-sha: 650ffe68ac1b411f168235570965ac83b52d08868caea8aa0535bb01bc76e5e1
Rules: 0.5.1
Scope: unchanged. This round covers only `git diff ef163549c 0407cb888 -- models/animal-welfare/good-food-institute-charityevals.json`: the PETA build moved six diet judgments (meat and seafood per meal, dairy emissions per meal, health DALYs per kg of meat and seafood, the methane share) into facts/diet_effects.json, and the model's rows now read them.
Preflight: audit-model exits 0 (no high finding; every normalization invariant holds).
Previous round: round 5 had no high or medium.

## Checks

- **Same values.** Each of the six rows' old literal equals the shared fact's low/best/high.
- **Same result.** The old model file run against today's facts and the new one give the same headline (4.1571e-4) and the same page range as round 5.

Re-stamped (1 Dec 2026): Restamped 1 Dec 2026: the field figures typed in this model (world meat, market share gain, meals and emissions per meal, past and yearly resources, meat not eaten per meal) moved into the shared facts/alt_protein.json, read by the alternative-protein idea model too; values unchanged. Mechanical: headline unchanged, against 0407cb88.
Re-stamped (1 Dec 2026): Two typed judgments (seafood and egg greenhouse gases) moved unchanged into facts/diet_effects.json and read from there; values unchanged. Mechanical: headline unchanged, against 0407cb88.

Re-stamped (1 Dec 2026): Merging two idea builds: seafood and egg greenhouse-gas figures read from facts/diet_effects.json only (one copy; values unchanged). Mechanical: headline unchanged, against 6246cd8b.
Re-stamped (1 Dec 2026): seafood CO2e per kg moved to a shared fact (value unchanged). Mechanical: headline unchanged, against 0407cb88.

Re-stamped (2 Dec 2026): Merging PR 65 into the idea models: the seafood emission row's explainer is PR 65's wording, the figure read from facts/diet_effects.json as in both (values unchanged). Mechanical: headline unchanged, against 020039c5.
