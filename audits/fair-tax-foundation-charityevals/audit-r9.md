# Audit: fair-tax-foundation-charityevals, round 9
Result: 0.001131 years of healthy life per 1,000 dollars (range -1.007e-09 – 25.49, as the page shows it). Verdict: pass.
Model-sha: 7df56d4039a794f26f0d3e7e0de8aceb0df7b55e17d6c997e24c9c5ff77a555f
Rules: 0.7.1
Scope: A scoped verification (round 9) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline 0.02523 → 0.001131. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r8): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 8 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is 0.02523, round 8's 0.02523.
3. Applied as it says: the headline falls to 0.0448 of what it was: all of its value is income (or valued like income), which now counts 2.3 / 51.06 = 0.045 of what it did; health and deaths would not have moved.

No open high or medium.
