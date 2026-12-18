# Audit: jesuit-refugee-service-charityevals-advocacy, round 5
Result: 0.0002064 years of healthy life per 1,000 dollars (range 3.934e-09 – 1.134, as the page shows it). Verdict: pass.
Model-sha: 4f8bd06363685183c0052ea7cbe567c86c2a707b815d653ce7f2f88f4653e99d
Rules: 0.7.1
Scope: A scoped verification (round 5) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline 0.003525 → 0.0002064. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r4): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 4 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is 0.003525, round 4's 0.003525.
3. Applied as it says: the headline falls to 0.0585 of what it was: its income part (or what it values like income) now counts 0.045 of what it did, its health and deaths as before.

No open high or medium.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline unchanged, against the tree before the rule.

Re-stamped (18 Dec 2026), rule aid-budget-fixed-share: Shared figure for how fixed donors' aid budgets are (@aid_value.aid_budget_fixed_share, docs/normalization.md 2.20) replaces @humanitarian_response.funding_advocacy_displaced_share (the same 0.6, 0.3-0.9, now deleted), so every model valuing aid taken from or returned to donors' other aid reads one figure. Mechanical: headline unchanged, against HEAD.
