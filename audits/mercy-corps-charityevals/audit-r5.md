# Audit: mercy-corps-charityevals, round 5
Result: 0.03268 years of healthy life per 1,000 dollars (range 3.614e-05 – 10.21, as the page shows it). Verdict: pass.
Model-sha: bc4bc57d27dfaf00313a0f5a9a93f03d10c8768c52502e7ad883be525753cca3
Rules: 0.7.1
Scope: A scoped verification (round 5) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline 0.1506 → 0.03268. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r4): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 4 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is 0.1506, round 4's 0.1506.
3. Applied as it says: the headline falls to 0.217 of what it was: its income part (or what it values like income) now counts 0.045 of what it did, its health and deaths as before.

No open high or medium.
