# Audit: catholic-charities-charityevals, round 3
Result: 0.0001699 years of healthy life per 1,000 dollars (range 1.955e-06 – 0.002751, as the page shows it). Verdict: pass.
Model-sha: 904f456b4c80bc0b131d0b45f525bb787d7b8ab477dcd7f86e9ee207e72085c3
Rules: 0.7.1
Scope: A scoped verification (round 3) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline 0.003786 → 0.0001699. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r2): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 2 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is 0.003786, round 2's 0.003786.
3. Applied as it says: the headline falls to 0.0449 of what it was: all of its value is income (or valued like income), which now counts 2.3 / 51.06 = 0.045 of what it did; health and deaths would not have moved.

No open high or medium.
