# Audit: unicef-charityevals-education, round 4
Result: 0.02292 years of healthy life per 1,000 dollars (range 2.96e-06 – 6.619, as the page shows it). Verdict: pass.
Model-sha: 415adc31ea61bb5d882193dcc3459dca259dadd9dfd4fdd2147ead667375963f
Rules: 0.7.1
Scope: A scoped verification (round 4) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline 0.5098 → 0.02292. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r3): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 3 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is 0.5098, round 3's 0.5098.
3. Applied as it says: the headline falls to 0.0449 of what it was: all of its value is income (or valued like income), which now counts 2.3 / 51.06 = 0.045 of what it did; health and deaths would not have moved.

No open high or medium.
