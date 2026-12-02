# Audit: wild-animal-welfare-technology-charityevals, round 3
Result: 3.635e-06 years of healthy life per 1,000 dollars (range 7.809e-14 – 1.078, as the page shows it). Verdict: pass.
Model-sha: 1b6af4d19e584227f2e16a2db1de63df8a82e754bad35cc708b086dfcd64e7b5
Rules: 0.7.0
Scope: A scoped verification (round 3) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline 3.25e-06 → 3.635e-06. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r2): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 2 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is 3.25e-06, round 2's 3.25e-06.
3. Applied as it says: the headline rises 1.12×: costs or the money's other uses that the model values like income now count less next to the health and lives it counts.

No open high or medium.
