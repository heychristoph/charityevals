# Audit: american-red-cross-charityevals-international, round 3
Result: 0.003605 years of healthy life per 1,000 dollars (range 1.507e-05 – 1.144, as the page shows it). Verdict: pass.
Model-sha: f154370589d5cdd7bb8a589f5b30b8b51211439d7664ab0ee2c659ff71e891e8
Rules: 0.7.1
Scope: A scoped verification (round 3) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline 0.05967 → 0.003605. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r2): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 2 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is 0.05967, round 2's 0.05967.
3. Applied as it says: the headline falls to 0.0604 of what it was: its income part (or what it values like income) now counts 0.045 of what it did, its health and deaths as before.

No open high or medium.
