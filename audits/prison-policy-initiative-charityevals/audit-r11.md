# Audit: prison-policy-initiative-charityevals, round 11
Result: 0.01003 years of healthy life per 1,000 dollars (range 4.071e-08 – 101.6, as the page shows it). Verdict: pass.
Model-sha: c4904519c9b269da99f5b5b3c5dffcb149364631e6400511917694e41e89f235
Rules: 0.7.1
Scope: A scoped verification (round 11) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline 0.01436 → 0.01003. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r10): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 10 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is 0.01436, round 10's 0.01436.
3. Applied as it says: the headline falls to 0.698 of what it was: its income part (or what it values like income) now counts 0.045 of what it did, its health and deaths as before.

No open high or medium.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline unchanged, against the tree before the rule.
