# Audit: habitat-for-humanity-charityevals-awareness, round 9
Result: 0.0002949 years of healthy life per 1,000 dollars (range -0.0001128 – 16.84, as the page shows it). Verdict: pass.
Model-sha: 8f75f093bf490f570b9214569b1e893f6a81ed127e1c9e3c509b76ca6832e8ef
Rules: 0.7.0
Scope: A scoped verification (round 9) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline 0.0008438 → 0.0002949. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r8): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 8 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is 0.0008438, round 8's 0.0008438.
3. Applied as it says: the headline falls to 0.349 of what it was: its income part (or what it values like income) now counts 0.045 of what it did, its health and deaths as before.

No open high or medium.
