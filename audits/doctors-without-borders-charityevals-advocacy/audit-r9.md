# Audit: doctors-without-borders-charityevals-advocacy, round 9
Result: 0.01216 years of healthy life per 1,000 dollars (range 9.221e-07 – 10.4, as the page shows it). Verdict: pass.
Model-sha: c8a6f3bf64997d4a7d39e4ce45ad32957cd64e3323bf30f9db145b69947070b6
Rules: 0.7.1
Scope: A scoped verification (round 9) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline 0.01749 → 0.01216. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r8): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 8 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is 0.01749, round 8's 0.01749.
3. Applied as it says: the headline falls to 0.695 of what it was: its income part (or what it values like income) now counts 0.045 of what it did, its health and deaths as before.

No open high or medium.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline unchanged, against the tree before the rule.

Re-stamped (18 Dec 2026), rule aid-budget-fixed-share: Shared figure for how fixed donors' aid budgets are (@aid_value.aid_budget_fixed_share, docs/normalization.md 2.20) replaces this model's own typed share, so every model valuing aid taken from or returned to donors' other aid reads one figure. Mechanical: headline 0.01216 → 0.01221 (+0.41%), 10 rows changed, against HEAD.
