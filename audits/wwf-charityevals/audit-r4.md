# Audit: wwf-charityevals, round 4
Result: 6.979e-05 years of healthy life per 1,000 dollars (range -5.608e-09 – 7.725, as the page shows it). Verdict: pass.
Model-sha: cca298f116669ba1b941ad7996b9aeb8ce32ddc11ba3c72d50059c32a8660c9b
Rules: 0.7.0
Scope: A scoped verification (round 4) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline 0.0001063 → 6.979e-05. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r3): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 3 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is 0.0001063, round 3's 0.0001063.
3. Applied as it says: the headline falls to 0.657 of what it was: its income part (or what it values like income) now counts 0.045 of what it did, its health and deaths as before.

No open high or medium.
