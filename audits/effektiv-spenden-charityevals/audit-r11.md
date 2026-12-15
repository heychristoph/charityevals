# Audit: effektiv-spenden-charityevals, round 11
Result: 2.409 years of healthy life per 1,000 dollars (range 0.01113 – 563.4, as the page shows it). Verdict: pass.
Model-sha: 937eab66b2834f7cc0056962497c0b3fb8c0cf21b4a80bb48a6e7d0662408b02
Rules: 0.7.1
Scope: A scoped verification (round 11) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline 2.89 → 2.409. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r10): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 10 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is 2.89, round 10's 2.89.
3. Applied as it says: the headline falls to 0.833 of what it was: its income part (or what it values like income) now counts 0.045 of what it did, its health and deaths as before.

No open high or medium.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline 2.41 → 2.405 (−0.19%), 11 rows changed, against the tree before the rule.

Re-stamped (15 Dec 2026), rule lead-figure-refs: Every #owner:charity reference reads the charity's lead evaluator (INV-29); evaluators' own models keep their own figures. Mechanical: headline 2.423 → 2.422 (−0.048%), 11 rows changed, against the tree before the rule.

Re-stamped (15 Dec 2026): Text: The Humane League named at the figure its page leads with (rule lead-figure-refs). Mechanical: headline unchanged, against 911a6c10.
