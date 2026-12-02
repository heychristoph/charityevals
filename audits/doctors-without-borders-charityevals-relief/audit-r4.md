# Audit: doctors-without-borders-charityevals-relief, round 4
Result: 0.3781 years of healthy life per 1,000 dollars (range 0.0002004 – 152.8, as the page shows it). Verdict: pass.
Model-sha: 2ca97b5f0c39506596702c3c10de9b069b5d900f1af6fd976c137837f22b9cd2
Rules: 0.7.0
Scope: A scoped verification (round 4) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline 0.6096 → 0.3781. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r3): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 3 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is 0.6096, round 3's 0.6096.
3. Applied as it says: the headline falls to 0.62 of what it was: its income part (or what it values like income) now counts 0.045 of what it did, its health and deaths as before.

No open high or medium.
