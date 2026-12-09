# Audit: opportunity-green-charityevals, round 6
Result: -0.01617 years of healthy life per 1,000 dollars (range -651.5 – 1.169e-05, as the page shows it). Verdict: pass.
Model-sha: a8ddf06a94fc8813796517b0f8d7f52cafc6971869aea0dea76ad8ba39dce80c
Rules: 0.7.1
Scope: A scoped verification (round 6) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline -0.1141 → -0.01617. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r5): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 5 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is -0.1141, round 5's -0.1141.
3. Applied as it says: the headline falls to 0.142 of what it was: its income part (or what it values like income) now counts 0.045 of what it did, its health and deaths as before.

No open high or medium.

Re-stamped (8 Dec 2026), rule ecosystem-earth-systems: ecosystem breakdown per intact hectare, Earth-systems tipping and species for their own sake (normalization 2.28, issue 37); the model reads the shared rows. Mechanical: headline -0.0154 → -0.01535 (+0.30%), 4 rows changed, against 844622f8.

Re-stamped (9 Dec 2026), rule climate-growth-damages: Summary/write-up figures restated for the climate-growth-damages rule (shared fact 0.6 -> 2.05); rows unchanged; audited under that rule change's round 1. Mechanical: headline -0.01527 → -0.01569 (−2.8%), 8 rows changed, against 2f0e9a56.
