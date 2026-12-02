# Audit: ai-first-transport-cost-reduction-charityevals, round 3
Result: 0.00136 years of healthy life per 1,000 dollars (range -6.301e-11 – 13.7, as the page shows it). Verdict: pass.
Model-sha: 9c4bbc3fa5db4158973af95e6dd9e63934bdfbc3d0cea7b0875324ed3cd72c54
Rules: 0.7.0
Scope: A scoped verification (round 3) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline 0.03031 → 0.00136. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r2): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 2 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is 0.03031, round 2's 0.03031.
3. Applied as it says: the headline falls to 0.0449 of what it was: all of its value is income (or valued like income), which now counts 2.3 / 51.06 = 0.045 of what it did; health and deaths would not have moved.

No open high or medium.
