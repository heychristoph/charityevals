# Audit: feeding-america-charityevals-advocacy, round 7
Result: 0.000354 years of healthy life per 1,000 dollars (range -0.0002587 – 1.417, as the page shows it). Verdict: pass.
Model-sha: 94110ea0a35e01b84a0acb51a9be56c9f5f4c1c3026c816dbb558d87eb19ce55
Rules: 0.7.1
Scope: A scoped verification (round 7) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline 0.01887 → 0.000354. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r6): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 6 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is 0.01887, round 6's 0.01887.
3. Applied as it says: the headline falls to 0.0188 of what it was: all of its value is income (or valued like income), which now counts 2.3 / 51.06 = 0.045 of what it did; health and deaths would not have moved.

No open high or medium.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline unchanged, against the tree before the rule.
