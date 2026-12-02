# Audit: refugee-council-charityevals, round 3
Result: 0.0002742 years of healthy life per 1,000 dollars (range 4.59e-07 – 0.05494, as the page shows it). Verdict: pass.
Model-sha: da6bd0c0c4335e6a6fed73a600287c8bc3a05d690ac9a5b727e639ff3483c07c
Rules: 0.7.0
Scope: A scoped verification (round 3) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline 0.001618 → 0.0002742. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r2): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 2 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is 0.001618, round 2's 0.001618.
3. Applied as it says: the headline falls to 0.169 of what it was: its income part (or what it values like income) now counts 0.045 of what it did, its health and deaths as before.

No open high or medium.
