# Audit: electoral-reform-society-charityevals, round 6
Result: 0.0009347 years of healthy life per 1,000 dollars (range 2.195e-09 – 22.48, as the page shows it). Verdict: pass.
Model-sha: a8b79d65aa654362ac4c62b5fb008ba5d4be7e35c2be2e3a8898b5f928b87e1f
Rules: 0.7.1
Scope: A scoped verification (round 6) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline 0.02083 → 0.0009347. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r5): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 5 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is 0.02083, round 5's 0.02083.
3. Applied as it says: the headline falls to 0.0449 of what it was: all of its value is income (or valued like income), which now counts 2.3 / 51.06 = 0.045 of what it did; health and deaths would not have moved.

No open high or medium.
