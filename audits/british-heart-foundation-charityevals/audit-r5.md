# Audit: british-heart-foundation-charityevals, round 5
Result: 0.003057 years of healthy life per 1,000 dollars (range 2.005e-07 – 9.796, as the page shows it). Verdict: pass.
Model-sha: 68f99672d59844a8675703dd3b74b312f4a93a135633b973f4ade9541135e89c
Rules: 0.7.1
Scope: A scoped verification (round 5) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline 0.002924 → 0.003057. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r4): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 4 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is 0.002924, round 4's 0.002924.
3. Applied as it says: the headline rises 1.05×: costs or the money's other uses that the model values like income now count less next to the health and lives it counts.

No open high or medium.
