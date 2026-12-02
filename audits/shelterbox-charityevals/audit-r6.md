# Audit: shelterbox-charityevals, round 6
Result: 0.01308 years of healthy life per 1,000 dollars (range 0.0001014 – 0.9897, as the page shows it). Verdict: pass.
Model-sha: 246bc7d7c123f06faba5baeea1199eaac6f23fef5424fe2c3ea72617b7fc2a4c
Rules: 0.7.1
Scope: A scoped verification (round 6) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline 0.177 → 0.01308. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r5): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 5 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is 0.177, round 5's 0.177.
3. Applied as it says: the headline falls to 0.0739 of what it was: its income part (or what it values like income) now counts 0.045 of what it did, its health and deaths as before.

No open high or medium.
