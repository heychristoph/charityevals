# Audit: evergreen-collaborative-charityevals, round 4
Result: 0.0007514 years of healthy life per 1,000 dollars (range -3.903e-08 – 59.53, as the page shows it). Verdict: pass.
Model-sha: 2bfea39f602b65167d4f452eddd459fcecc210682b685e29043591e4d1a7c2cc
Rules: 0.7.0
Scope: A scoped verification (round 4) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline -0.001667 → 0.0007514. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r3): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 3 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is -0.001667, round 3's -0.001667.
3. Applied as it says: the sign changes (-0.001667 → 0.0007514): costs or the money's other uses, valued like income, now count 0.04504× what they did next to the health and lives this model counts.

No open high or medium.
