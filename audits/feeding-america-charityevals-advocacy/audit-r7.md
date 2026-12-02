# Audit: feeding-america-charityevals-advocacy, round 7
Result: 0.000354 years of healthy life per 1,000 dollars (range -0.0002587 – 1.417, as the page shows it). Verdict: pass.
Model-sha: 9c5c39efb40074b931d7dda407372b671831dac02f7c5a749b4e4ba8aaa8ea11
Rules: 0.7.0
Scope: A scoped verification (round 7) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline 0.01887 → 0.000354. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r6): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 6 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is 0.01887, round 6's 0.01887.
3. Applied as it says: the headline falls to 0.0188 of what it was: all of its value is income (or valued like income), which now counts 2.3 / 51.06 = 0.045 of what it did; health and deaths would not have moved.

No open high or medium.
