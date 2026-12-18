# Audit: oxfam-charityevals-campaigns, round 3
Result: 0.001073 years of healthy life per 1,000 dollars (range 1.817e-08 – 6.106, as the page shows it). Verdict: pass.
Model-sha: 7b30a5eefac3ba5c5eff52202742d86dae90f033608090368ec24d634d931cd3
Rules: 0.7.1
Scope: A scoped verification (round 3) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline 0.00672 → 0.001073. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r2): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 2 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is 0.00672, round 2's 0.00672.
3. Applied as it says: the headline falls to 0.16 of what it was: its income part (or what it values like income) now counts 0.045 of what it did, its health and deaths as before.

No open high or medium.

Re-stamped (4 Dec 2026), rule double-counting-2026-12: a discount applied twice is applied once (double-counting audit, 4 Dec 2026): evidence_adj is 1 where no study measures the effect (2.12), counterfactual_adj asks only about the years counted (Convention 5), one next-dollar figure per average (2.10), evaluator credit shares re-judged without the adopters (2.24). Mechanical: headline unchanged, against the tree before the rule.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline unchanged, against the tree before the rule.

Re-stamped (18 Dec 2026), rule aid-budget-fixed-share: Shared figure for how fixed donors' aid budgets are (@aid_value.aid_budget_fixed_share, docs/normalization.md 2.20) replaces @humanitarian_response.funding_advocacy_displaced_share (the same 0.6, 0.3-0.9, now deleted), so every model valuing aid taken from or returned to donors' other aid reads one figure. Mechanical: headline unchanged, against HEAD.
