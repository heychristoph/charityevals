# Audit: terrapraxis-charityevals, round 8
Result: 0.001345 years of healthy life per 1,000 dollars (range -5.758e-09 – 594.1, as the page shows it). Verdict: pass.
Model-sha: 2f320f4ce9ca0ab9029ee61e61d1ced0673b9f8ec5c5fc8abc592c9469c71ae4
Rules: 0.7.0
Scope: A scoped verification (round 8) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline 0.003895 → 0.001345. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r7): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 7 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is 0.003895, round 7's 0.003895.
3. Applied as it says: the headline falls to 0.345 of what it was: its income part (or what it values like income) now counts 0.045 of what it did, its health and deaths as before.

No open high or medium.
