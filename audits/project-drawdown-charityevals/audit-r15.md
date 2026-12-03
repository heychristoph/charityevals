# Audit: project-drawdown-charityevals, round 15
Result: 0.00169 years of healthy life per 1,000 dollars (range 5.197e-10 – 592.7, as the page shows it). Verdict: pass.
Model-sha: a8c8926305fb34021ba749bf60241ad618922b57e0f822a76de5181b764162e0
Rules: 0.7.1
Scope: A scoped verification (round 15) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline -0.0002094 → 0.00169. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r14): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 14 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is -0.0002094, round 14's -0.0002094.
3. Applied as it says: the sign changes (-0.0002094 → 0.00169): costs or the money's other uses, valued like income, now count 0.04504× what they did next to the health and lives this model counts.

No open high or medium.
