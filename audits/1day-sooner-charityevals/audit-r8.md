# Audit: 1day-sooner-charityevals, round 8
Result: 1.384 years of healthy life per 1,000 dollars (range 2.451e-06 – 8.909e+04, as the page shows it). Verdict: pass.
Model-sha: fb86bfdd60836d18a6abd0d8609f762c6338a2aa9a07dfafbc7734dc1c4793d8
Rules: 0.7.1
Scope: A scoped verification (round 8) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline 1.321 → 1.384. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r7): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 7 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is 1.321, round 7's 1.321.
3. Applied as it says: the headline rises 1.05×: costs or the money's other uses that the model values like income now count less next to the health and lives it counts.

No open high or medium.
