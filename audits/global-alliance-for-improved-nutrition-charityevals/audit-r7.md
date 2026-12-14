# Audit: global-alliance-for-improved-nutrition-charityevals, round 7
Result: 0.2246 years of healthy life per 1,000 dollars (range 0.0004472 – 76.96, as the page shows it). Verdict: pass.
Model-sha: cdb29f2ae1c6f1900a4218d003e60c82d82b32f9ab1e8d9f7fc0880997a53c75
Rules: 0.7.1
Scope: A scoped verification (round 7) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline 0.4507 → 0.2246. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r6): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 6 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is 0.4507, round 6's 0.4507.
3. Applied as it says: the headline falls to 0.498 of what it was: its income part (or what it values like income) now counts 0.045 of what it did, its health and deaths as before.

No open high or medium.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline unchanged, against the tree before the rule.

Re-stamped (14 Dec 2026): source.url moved to the charity's page: this model now leads it (coverage rule, rules 0.19.6). Mechanical: headline unchanged, against origin/main.
