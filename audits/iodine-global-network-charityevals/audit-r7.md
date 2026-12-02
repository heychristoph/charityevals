# Audit: iodine-global-network-charityevals, round 7
Result: 0.09403 years of healthy life per 1,000 dollars (range -5.908e-09 – 720.6, as the page shows it). Verdict: pass.
Model-sha: b823a05203a68466489ed1115d0d34d39e055fef19030298fb97cc12c83caa56
Rules: 0.7.1
Scope: A scoped verification (round 7) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline 0.835 → 0.09403. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r6): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 6 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is 0.835, round 6's 0.835.
3. Applied as it says: the headline falls to 0.113 of what it was: its income part (or what it values like income) now counts 0.045 of what it did, its health and deaths as before.

No open high or medium.
