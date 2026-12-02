# Audit: care-charityevals, round 5
Result: 0.05353 years of healthy life per 1,000 dollars (range 0.0001857 – 5.241, as the page shows it). Verdict: pass.
Model-sha: a9783e10acbdca5f0d17878374931f4c948b2e4aca8c01d09fc7d2e9d71fe51c
Rules: 0.7.0
Scope: A scoped verification (round 5) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline 0.2911 → 0.05353. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r4): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 4 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is 0.2911, round 4's 0.2911.
3. Applied as it says: the headline falls to 0.184 of what it was: its income part (or what it values like income) now counts 0.045 of what it did, its health and deaths as before.

No open high or medium.
