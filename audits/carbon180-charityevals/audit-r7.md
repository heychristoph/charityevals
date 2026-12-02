# Audit: carbon180-charityevals, round 7
Result: 1.278e-05 years of healthy life per 1,000 dollars (range -1.603e-07 – 21.05, as the page shows it). Verdict: pass.
Model-sha: 67f8340519ac701a375e75ad2cdfef913551d334846ce14c07fd34c169f7c4c3
Rules: 0.7.0
Scope: A scoped verification (round 7) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline -0.0007718 → 1.278e-05. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r6): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 6 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is -0.0007718, round 6's -0.0007718.
3. Applied as it says: the sign changes (-0.0007718 → 1.278e-05): costs or the money's other uses, valued like income, now count 0.04504× what they did next to the health and lives this model counts.

No open high or medium.
