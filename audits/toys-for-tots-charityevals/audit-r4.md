# Audit: toys-for-tots-charityevals, round 4
Result: 0.0004624 years of healthy life per 1,000 dollars (range 4.792e-06 – 0.005954, as the page shows it). Verdict: pass.
Model-sha: c0bc522bd0c38f0f97eaaead16754e45f7214ac5cc9bbe11355f8cb8e1f4a846
Rules: 0.7.0
Scope: A scoped verification (round 4) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline 0.01031 → 0.0004624. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r3): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 3 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is 0.01031, round 3's 0.01031.
3. Applied as it says: the headline falls to 0.0448 of what it was: all of its value is income (or valued like income), which now counts 2.3 / 51.06 = 0.045 of what it did; health and deaths would not have moved.

No open high or medium.
