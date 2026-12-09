# Audit: transparency-international-charityevals, round 7
Result: 0.0009087 years of healthy life per 1,000 dollars (range 3.361e-09 – 58.28, as the page shows it). Verdict: pass.
Model-sha: c4cfc5b6ba5a0314a567acd23493758c3d849ed74b960621eb82c28653b2340c
Rules: 0.7.1
Scope: A scoped verification (round 7) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline 0.02025 → 0.0009087. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r6): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 6 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is 0.02025, round 6's 0.02025.
3. Applied as it says: the headline falls to 0.0449 of what it was: all of its value is income (or valued like income), which now counts 2.3 / 51.06 = 0.045 of what it did; health and deaths would not have moved.

No open high or medium.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline unchanged, against the tree before the rule.
