# Audit: aspca-charityevals-farm-animals, round 6
Result: -1.87e-05 years of healthy life per 1,000 dollars (range -4.519 – 3.51e-09, as the page shows it). Verdict: pass.
Model-sha: f2dd659d285fea299b48362ef493b4bcd16299998f999451dd1bf59925995a23
Rules: 0.7.0
Scope: A scoped verification (round 6) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline -0.0003666 → -1.87e-05. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r5): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 5 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is -0.0003666, round 5's -0.0003666.
3. Applied as it says: the headline falls to 0.051 of what it was: its income part (or what it values like income) now counts 0.045 of what it did, its health and deaths as before.

No open high or medium.
