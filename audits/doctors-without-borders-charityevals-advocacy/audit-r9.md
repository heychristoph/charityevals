# Audit: doctors-without-borders-charityevals-advocacy, round 9
Result: 0.01216 years of healthy life per 1,000 dollars (range 9.221e-07 – 10.4, as the page shows it). Verdict: pass.
Model-sha: cadf9ebcc255c65f5099d6b8c4d16883ee5aa2d5cfe7211c1f1d03138ee701a6
Rules: 0.7.1
Scope: A scoped verification (round 9) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline 0.01749 → 0.01216. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r8): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 8 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is 0.01749, round 8's 0.01749.
3. Applied as it says: the headline falls to 0.695 of what it was: its income part (or what it values like income) now counts 0.045 of what it did, its health and deaths as before.

No open high or medium.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline unchanged, against the tree before the rule.
