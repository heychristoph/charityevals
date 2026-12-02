# Audit: hias-charityevals-international, round 5
Result: 0.00624 years of healthy life per 1,000 dollars (range 1.819e-05 – 1.115, as the page shows it). Verdict: pass.
Model-sha: cd0b335ee434ffd57e482f03e2d36df2bd8cd05919e4263cdd494823ba1e879d
Rules: 0.7.1
Scope: A scoped verification (round 5) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline 0.0389 → 0.00624. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r4): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 4 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is 0.0389, round 4's 0.0389.
3. Applied as it says: the headline falls to 0.16 of what it was: its income part (or what it values like income) now counts 0.045 of what it did, its health and deaths as before.

No open high or medium.
