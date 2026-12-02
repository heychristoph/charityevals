# Audit: common-cause-education-fund-charityevals, round 4
Result: 0.000264 years of healthy life per 1,000 dollars (range 3.831e-10 – 9.423, as the page shows it). Verdict: pass.
Model-sha: efa8ec033fc8c8cef4a55ece7d3fe29780b21614f5e13a37949313191d65e0c4
Rules: 0.7.0
Scope: A scoped verification (round 4) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline 0.005883 → 0.000264. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r3): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 3 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is 0.005883, round 3's 0.005883.
3. Applied as it says: the headline falls to 0.0449 of what it was: all of its value is income (or valued like income), which now counts 2.3 / 51.06 = 0.045 of what it did; health and deaths would not have moved.

No open high or medium.
