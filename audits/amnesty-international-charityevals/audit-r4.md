# Audit: amnesty-international-charityevals, round 4
Result: 0.003828 years of healthy life per 1,000 dollars (range 2.149e-06 – 245.8, as the page shows it). Verdict: pass.
Model-sha: ef6b84247b42599ac24ab0cb47b13ade7ca775db107237f9ef1ba55fc5a8c358
Rules: 0.7.1
Scope: A scoped verification (round 4) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline 0.006063 → 0.003828. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r3): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 3 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is 0.006063, round 3's 0.006063.
3. Applied as it says: the headline falls to 0.631 of what it was: its income part (or what it values like income) now counts 0.045 of what it did, its health and deaths as before.

No open high or medium.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline unchanged, against the tree before the rule.
