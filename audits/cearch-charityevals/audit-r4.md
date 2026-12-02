# Audit: cearch-charityevals, round 4
Result: 2.343 years of healthy life per 1,000 dollars (range 0.005738 – 1389, as the page shows it). Verdict: pass.
Model-sha: c650b75c42d26b0fa298f2f74f0f768e3449557a1b8153ea931450487e9b8f0e
Rules: 0.7.1
Scope: A scoped verification (round 4) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline 2.839 → 2.343. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r3): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 3 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is 2.839, round 3's 2.839.
3. Applied as it says: the headline falls to 0.825 of what it was: its income part (or what it values like income) now counts 0.045 of what it did, its health and deaths as before.

No open high or medium.
