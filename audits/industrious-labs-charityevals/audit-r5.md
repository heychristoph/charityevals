# Audit: industrious-labs-charityevals, round 5
Result: 0.001338 years of healthy life per 1,000 dollars (range -1.552e-08 – 32.82, as the page shows it). Verdict: pass.
Model-sha: 892fa2366eef522c857dcbf58c8dbe06db39fb05d1077c9c660635198384344e
Rules: 0.7.1
Scope: A scoped verification (round 5) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline -0.0004787 → 0.001338. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r4): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 4 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is -0.0004787, round 4's -0.0004787.
3. Applied as it says: the sign changes (-0.0004787 → 0.001338): costs or the money's other uses, valued like income, now count 0.04504× what they did next to the health and lives this model counts.

No open high or medium.
