# Audit: animal-clauses-ai-policy-charityevals, round 5
Result: -7.471e-05 years of healthy life per 1,000 dollars (range -1.559 – 2.12e-10, as the page shows it). Verdict: pass.
Model-sha: 5c24ee24bda8560fe127e80b0551cede04bb35780a2c910e4dc8665d8cad06f0
Rules: 0.7.0
Scope: A scoped verification (round 5) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline -0.0006775 → -7.471e-05. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r4): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 4 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is -0.0006775, round 4's -0.0006775.
3. Applied as it says: the headline falls to 0.11 of what it was: its income part (or what it values like income) now counts 0.045 of what it did, its health and deaths as before.

No open high or medium.
