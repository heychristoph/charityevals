# Audit: effektiv-spenden-charityevals, round 11
Result: 2.409 years of healthy life per 1,000 dollars (range 0.01113 – 563.4, as the page shows it). Verdict: pass.
Model-sha: 9a23053da32787813ba964ef80ef07e4d58cbb6585144b55f8ab669f6bd38d30
Rules: 0.7.0
Scope: A scoped verification (round 11) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline 2.89 → 2.409. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r10): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 10 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is 2.89, round 10's 2.89.
3. Applied as it says: the headline falls to 0.833 of what it was: its income part (or what it values like income) now counts 0.045 of what it did, its health and deaths as before.

No open high or medium.
