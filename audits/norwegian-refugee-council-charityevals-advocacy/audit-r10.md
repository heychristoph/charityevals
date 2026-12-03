# Audit: norwegian-refugee-council-charityevals-advocacy, round 10
Result: 0.0008065 years of healthy life per 1,000 dollars (range 1.624e-08 – 5.97, as the page shows it). Verdict: pass.
Model-sha: f8e47cff9566d6f7fda7560b8b533c8593dfc1717ebe83bda1162b6243131f85
Rules: 0.7.1
Scope: A scoped verification (round 10) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline 0.004283 → 0.0008065. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r9): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 9 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is 0.004283, round 9's 0.004283.
3. Applied as it says: the headline falls to 0.188 of what it was: its income part (or what it values like income) now counts 0.045 of what it did, its health and deaths as before.

No open high or medium.
