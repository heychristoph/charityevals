# Audit: protect-democracy-charityevals, round 11
Result: 0.0002103 years of healthy life per 1,000 dollars (range 1.863e-10 – 9.448, as the page shows it). Verdict: pass.
Model-sha: 6aae1e93dcc6d80421b6e939fbfac49884ea902e102c8d42a18708ab201adbda
Rules: 0.7.0
Scope: A scoped verification (round 11) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline 0.004688 → 0.0002103. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r10): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 10 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is 0.004688, round 10's 0.004688.
3. Applied as it says: the headline falls to 0.0449 of what it was: all of its value is income (or valued like income), which now counts 2.3 / 51.06 = 0.045 of what it did; health and deaths would not have moved.

No open high or medium.
