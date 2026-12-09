# Audit: protect-democracy-charityevals, round 11
Result: 0.0002103 years of healthy life per 1,000 dollars (range 1.863e-10 – 9.448, as the page shows it). Verdict: pass.
Model-sha: 3c0f4aee60f367fc7e793781230f6fe8ee7c5dbe5c6389cef8a4f5db3de9796c
Rules: 0.7.1
Scope: A scoped verification (round 11) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline 0.004688 → 0.0002103. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r10): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 10 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is 0.004688, round 10's 0.004688.
3. Applied as it says: the headline falls to 0.0449 of what it was: all of its value is income (or valued like income), which now counts 2.3 / 51.06 = 0.045 of what it did; health and deaths would not have moved.

No open high or medium.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline unchanged, against the tree before the rule.
