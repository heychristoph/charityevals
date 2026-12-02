# Audit: ai-first-regulatory-horizon-scanning-charityevals, round 4
Result: 0.003657 years of healthy life per 1,000 dollars (range -1.53e-10 – 682.2, as the page shows it). Verdict: pass.
Model-sha: 4038680b942d73cc03f7ff0c13de159100b85e159a549938b5dec52366b09dcb
Rules: 0.7.0
Scope: A scoped verification (round 4) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline -0.006247 → 0.003657. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r3): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 3 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is -0.006247, round 3's -0.006247.
3. Applied as it says: the sign changes (-0.006247 → 0.003657): costs or the money's other uses, valued like income, now count 0.04504× what they did next to the health and lives this model counts.

No open high or medium.
