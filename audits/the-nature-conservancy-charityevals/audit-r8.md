# Audit: the-nature-conservancy-charityevals, round 8 (verification of rule reform-speedup)
Result: 2.693e-4 years of healthy life per 1,000 dollars (main 3.072e-4, -12%; range 7.949e-5 - 0.001073).
Verdict: fail
Model-sha: 7c9f5b2432da39a27cfebb5dd8ffc128a9ca8cee297e9370227c96d2265c182a
Rules: 0.15.1
Scope: `git diff 95314ddc..HEAD` on the model and write-up (rule reform-speedup, rules 0.15.0 and 0.15.1): `years_protected` -> `@reform_speedup.climate_policy`; one explainer reworded. The kind each row reads against what it credits, text quoting the years or the result composition, the result against the rule-change list; no import, so no evaluator view.
Previous round (r7): pass; no open high or medium.

Checks:
- Only the rule changed: rows reading `$win_years_counted` now read the fact; nothing else in the model differs from 95314ddc.
- Kind: debt-for-nature deal, protection policy, cattle and soy rules, siting maps: climate_policy right. PRANA, restoration and foodscapes do not read it, so the composition moved: Para cattle rule 38.8% -> 36.1% of the result, PRANA 30.6% -> 34.9%, Chaco soy 14.3% -> 13.3%, Ecuador deal 6.7% -> 6.3%, species 27.5% -> 25.6%. Preflight against main (95314ddc): identical (no blocking line main does not show; the same pre-existing lines, plus the low simulation out of date).

## Findings
| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | stale | `summary` and write-up ("Nearly two fifths ... about three tenths", twice) | Para is now about 36% ("over a third") and PRANA about 35% ("about a third"), nearly level; Chaco soy about an eighth, Ecuador about a sixteenth. Species stay over a quarter. | zdc_dalys 164.6, prana_dalys 159.2, outcome_total 456.0 | Summary and the write-up's two statements: Para "over a third", PRANA "about a third", Chaco "about an eighth", Ecuador "about a sixteenth". | none |

## Sources checked
No sourced number changed. `facts/reform_speedup.json` rows read for the kind each model uses.
