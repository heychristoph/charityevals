# Audit: ambitious-impact-charityevals, round 19
Result: 3.676 years of healthy life per 1,000 dollars (range 0.01691 – 352.8, as the page shows it). Verdict: pass.
Model-sha: 19bfa2d71e345b0f9915f58fcdd9f42b425e4bc806828624963f5ec002373baf
Rules: 0.7.1
Scope: A scoped verification (round 19) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline 5.678 → 3.676. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r18): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 18 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is 5.678, round 18's 5.678.
3. Applied as it says: the headline falls to 0.647 of what it was: its income part (or what it values like income) now counts 0.045 of what it did, its health and deaths as before.

No open high or medium.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline 3.678 → 3.681 (+0.095%), 13 rows changed, against the tree before the rule.
