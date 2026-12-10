# Audit: refugee-council-charityevals-advocacy, round 3
Result: 0.0002909 years of healthy life per 1,000 dollars (range 3.65e-09 – 2.92, as the page shows it). Verdict: pass.
Model-sha: c81f4e83a64c9db078e127c7d58a720b284be4c9d08dc9a348a157094f2754b8
Rules: 0.7.1
Scope: A scoped verification (round 3) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline 0.0008021 → 0.0002909. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r2): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 2 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is 0.0008021, round 2's 0.0008021.
3. Applied as it says: the headline falls to 0.363 of what it was: its income part (or what it values like income) now counts 0.045 of what it did, its health and deaths as before.

No open high or medium.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline unchanged, against the tree before the rule.
