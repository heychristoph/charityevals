# Audit: giving-what-we-can-charityevals, round 8
Result: 6.833 years of healthy life per 1,000 dollars (range 0.01856 – 2076, as the page shows it). Verdict: pass.
Model-sha: 22550698e52009ac614c4465f75f58ff7f1a07a1f8dbf22863a4840003bead1e
Rules: 0.7.1
Scope: A scoped verification (round 8) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline 8.617 → 6.833. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r7): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 7 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is 8.617, round 7's 8.617.
3. Applied as it says: the headline falls to 0.793 of what it was: its income part (or what it values like income) now counts 0.045 of what it did, its health and deaths as before.

No open high or medium.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline 6.837 → 6.825 (−0.17%), 9 rows changed, against the tree before the rule.

Re-stamped (15 Dec 2026), rule lead-figure-refs: Every #owner:charity reference reads the charity's lead evaluator (INV-29); evaluators' own models keep their own figures. Mechanical: headline 6.872 → 6.868 (−0.057%), 9 rows changed, against the tree before the rule.

Re-stamped (15 Dec 2026): Text: The Humane League named at the figure its page leads with (rule lead-figure-refs). Mechanical: headline unchanged, against 911a6c10.
