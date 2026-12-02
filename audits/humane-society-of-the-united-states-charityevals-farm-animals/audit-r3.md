# Audit: humane-society-of-the-united-states-charityevals-farm-animals, round 3
Result: -3.002e-05 years of healthy life per 1,000 dollars (range -3.076 – 8.396e-07, as the page shows it). Verdict: pass.
Model-sha: 525c9134da4c79b70a4d56e921912a3dd2f5cce94b2c906ca401d7bf7ac24f44
Rules: 0.7.1
Scope: A scoped verification (round 3) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline -0.0005521 → -3.002e-05. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r2): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 2 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is -0.0005521, round 2's -0.0005521.
3. Applied as it says: the headline falls to 0.0544 of what it was: its income part (or what it values like income) now counts 0.045 of what it did, its health and deaths as before.

No open high or medium.
