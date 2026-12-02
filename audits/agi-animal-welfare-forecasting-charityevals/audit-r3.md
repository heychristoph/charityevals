# Audit: agi-animal-welfare-forecasting-charityevals, round 3
Result: 2.871e-05 years of healthy life per 1,000 dollars (range 7.016e-13 – 6.877, as the page shows it). Verdict: pass.
Model-sha: 994f3c80492c19339bcb13a35f0c3c4404fb0cc1f7a42743076b56e1ea691508
Rules: 0.7.1
Scope: A scoped verification (round 3) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline 2.566e-05 → 2.871e-05. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r2): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 2 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is 2.566e-05, round 2's 2.566e-05.
3. Applied as it says: the headline rises 1.12×: costs or the money's other uses that the model values like income now count less next to the health and lives it counts.

No open high or medium.
