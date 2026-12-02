# Audit: american-red-cross-charityevals, round 4
Result: 0.0002937 years of healthy life per 1,000 dollars (range 1.986e-05 – 0.02121, as the page shows it). Verdict: pass.
Model-sha: 57878e73bade7d8690685b375ac2ecf668c8be5a292588de7b0188555a104c3b
Rules: 0.7.0
Scope: A scoped verification (round 4) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline 0.003743 → 0.0002937. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r3): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 3 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is 0.003743, round 3's 0.003743.
3. Applied as it says: the headline falls to 0.0785 of what it was: its income part (or what it values like income) now counts 0.045 of what it did, its health and deaths as before.

No open high or medium.
