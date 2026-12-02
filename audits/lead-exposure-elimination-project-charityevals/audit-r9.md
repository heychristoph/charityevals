# Audit: lead-exposure-elimination-project-charityevals, round 9
Result: 0.6147 years of healthy life per 1,000 dollars (range 3.992e-08 – 2.065e+04, as the page shows it). Verdict: pass.
Model-sha: 45f553da5133bbe86609b0a7b8299d71dc7c30cad02dd32990d3c25eff353516
Rules: 0.7.1
Scope: A scoped verification (round 9) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline 4.712 → 0.6147. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r8): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 8 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is 4.712, round 8's 4.712.
3. Applied as it says: the headline falls to 0.13 of what it was: its income part (or what it values like income) now counts 0.045 of what it did, its health and deaths as before.

No open high or medium.
