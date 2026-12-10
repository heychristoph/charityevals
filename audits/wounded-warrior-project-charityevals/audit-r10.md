# Audit: wounded-warrior-project-charityevals, round 10
Result: 0.0002815 years of healthy life per 1,000 dollars (range 2.271e-06 – 0.06315, as the page shows it). Verdict: pass.
Model-sha: 7cbf1175e66a019fc530576f10b44c6ddf27d32ebb1e8800f63076fad52231c9
Rules: 0.7.1
Scope: A scoped verification (round 10) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline 0.004441 → 0.0002815. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r9): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 9 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is 0.004441, round 9's 0.004441.
3. Applied as it says: the headline falls to 0.0634 of what it was: its income part (or what it values like income) now counts 0.045 of what it did, its health and deaths as before.

No open high or medium.

Re-stamped (4 Dec 2026), rule double-counting-2026-12: a discount applied twice is applied once (double-counting audit, 4 Dec 2026): evidence_adj is 1 where no study measures the effect (2.12), counterfactual_adj asks only about the years counted (Convention 5), one next-dollar figure per average (2.10), evaluator credit shares re-judged without the adopters (2.24). Mechanical: headline 0.0002634 → 0.0002651 (+0.66%), 16 rows changed, against the tree before the rule.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline unchanged, against the tree before the rule.
