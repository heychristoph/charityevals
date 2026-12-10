# Audit: rethink-priorities-charityevals-global-health, round 10
Result: 0.8158 years of healthy life per 1,000 dollars (range 5.734e-05 – 804.6, as the page shows it). Verdict: pass.
Model-sha: 1742c855a421d22f66b3b75d45ffc66e695970ac6ea743246a51435cdaa2d052
Rules: 0.7.1
Scope: A scoped verification (round 10) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline 0.9685 → 0.8158. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r9): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 9 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is 0.9685, round 9's 0.9685.
3. Applied as it says: the headline falls to 0.842 of what it was: its income part (or what it values like income) now counts 0.045 of what it did, its health and deaths as before.

No open high or medium.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline unchanged, against the tree before the rule.
