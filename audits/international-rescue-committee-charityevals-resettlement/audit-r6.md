# Audit: international-rescue-committee-charityevals-resettlement, round 6
Result: 0.0004671 years of healthy life per 1,000 dollars (range 1.189e-06 – 0.06416, as the page shows it). Verdict: pass.
Model-sha: 77bf2d42df4e02c62e93790a634166e0a1029b5fcddfbaa08316212540b8db13
Rules: 0.7.1
Scope: A scoped verification (round 6) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline 0.007272 → 0.0004671. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r5): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 5 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is 0.007272, round 5's 0.007272.
3. Applied as it says: the headline falls to 0.0642 of what it was: its income part (or what it values like income) now counts 0.045 of what it did, its health and deaths as before.

No open high or medium.
