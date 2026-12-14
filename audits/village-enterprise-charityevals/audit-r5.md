# Audit: village-enterprise-charityevals, round 5
Result: 0.1496 years of healthy life per 1,000 dollars (range 0.005717 – 4.358, as the page shows it). Verdict: pass.
Model-sha: 939c55f3d9bf3c2cbde4a2b3a273cb3ecbf5107be5681813ef139297bf968a25
Rules: 0.7.1
Scope: A scoped verification (round 5) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline 3.327 → 0.1496. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r4): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 4 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is 3.327, round 4's 3.327.
3. Applied as it says: the headline falls to 0.045 of what it was: all of its value is income (or valued like income), which now counts 2.3 / 51.06 = 0.045 of what it did; health and deaths would not have moved.

No open high or medium.

Re-stamped (14 Dec 2026): source.url moved to the charity's page: this model now leads it (coverage rule, rules 0.19.6). Mechanical: headline unchanged, against origin/main.
