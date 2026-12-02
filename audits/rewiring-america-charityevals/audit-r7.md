# Audit: rewiring-america-charityevals, round 7
Result: 0.0003032 years of healthy life per 1,000 dollars (range -3.036e-08 – 43.2, as the page shows it). Verdict: pass.
Model-sha: 62f33ba16df597b812311de54633bf9e357d289e3d4d328720c6af4a9f246530
Rules: 0.7.1
Scope: A scoped verification (round 7) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline 0.003225 → 0.0003032. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r6): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 6 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is 0.003225, round 6's 0.003225.
3. Applied as it says: the headline falls to 0.094 of what it was: its income part (or what it values like income) now counts 0.045 of what it did, its health and deaths as before.

No open high or medium.
