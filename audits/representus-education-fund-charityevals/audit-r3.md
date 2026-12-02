# Audit: representus-education-fund-charityevals, round 3
Result: 0.0002999 years of healthy life per 1,000 dollars (range 4.323e-10 – 3.956, as the page shows it). Verdict: pass.
Model-sha: f6e8523be9dd7f07f7558c9bcc8a985b1d3c6b3fce6cc1042542dfcce29497a1
Rules: 0.7.0
Scope: A scoped verification (round 3) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline 0.006684 → 0.0002999. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r2): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 2 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is 0.006684, round 2's 0.006684.
3. Applied as it says: the headline falls to 0.0449 of what it was: all of its value is income (or valued like income), which now counts 2.3 / 51.06 = 0.045 of what it did; health and deaths would not have moved.

No open high or medium.
