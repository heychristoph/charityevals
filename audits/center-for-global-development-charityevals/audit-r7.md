# Audit: center-for-global-development-charityevals, round 7
Result: 0.8214 years of healthy life per 1,000 dollars (range 1.757e-05 – 1367, as the page shows it). Verdict: pass.
Model-sha: 76648062db3cb4675fa7a7dfa905d3266d4811bf70c37bf298daf7331e551437
Rules: 0.7.1
Scope: A scoped verification (round 7) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline 1.117 → 0.8214. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r6): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 6 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is 1.117, round 6's 1.117.
3. Applied as it says: the headline falls to 0.735 of what it was: its income part (or what it values like income) now counts 0.045 of what it did, its health and deaths as before.

No open high or medium.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline unchanged, against the tree before the rule.
