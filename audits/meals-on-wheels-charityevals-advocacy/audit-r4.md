# Audit: meals-on-wheels-charityevals-advocacy, round 4
Result: -0.00354 years of healthy life per 1,000 dollars (range -1.934 – 0.001343, as the page shows it). Verdict: pass.
Model-sha: 8cce89508dc146275d25a55f1cd932925a9172c16f35732680f39e85e366270c
Rules: 0.7.1
Scope: A scoped verification (round 4) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline -0.02144 → -0.00354. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r3): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 3 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is -0.02144, round 3's -0.02144.
3. Applied as it says: the headline falls to 0.165 of what it was: its income part (or what it values like income) now counts 0.045 of what it did, its health and deaths as before.

No open high or medium.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline unchanged, against the tree before the rule.
