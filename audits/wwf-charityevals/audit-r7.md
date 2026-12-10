# Audit: wwf-charityevals, round 7 (verification of rule reform-speedup)
Result: 1.371e-4 years of healthy life per 1,000 dollars (main 1.529e-4, -10%; range 3.356e-5 - 5.777e-4, 0% at or below zero).
Verdict: fail
Model-sha: 593c0cd76d400e050fa903850772b533dcfba0a7ba09dbf95410070bdfd82f25
Rules: 0.15.1
Scope: `git diff 95314ddc..HEAD` on the model and write-up (rule reform-speedup, rules 0.15.0 and 0.15.1): `years_protected` -> `@reform_speedup.climate_policy`; one explainer reworded. The kind each row reads against what it credits, text quoting the years or the result composition, the result against the rule-change list; no import, so no evaluator view.
Previous round (r6): pass; no open high or medium.

Checks:
- Only the rule changed: rows reading `$win_years_counted` now read the fact; nothing else in the model differs from 95314ddc.
- Kind: permanence deals, protection policy, clean energy: climate_policy right. The grasslands (own commitment years) and companies' forests do not read it, so the shares the write-up quotes moved (scaling the write-up's shares by the rule: deals about 30% -> 27%, grasslands nearly a quarter -> about 26%, policy about a sixth -> about 15%, companies' forests about a seventh -> about 16%, mangroves about a tenth -> about 9%). Preflight against main (95314ddc): identical (no blocking line main does not show; the same pre-existing lines, plus the low simulation out of date).

## Findings
| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | stale | write-up ("The permanence deals give about three tenths ...", twice) | The branch shares are those before the rule: grasslands are now the largest or equal with the deals, and companies' forests exceed the protection policy. | tco2e rows: pfp 4.907e6 -> 4.001e6, pol 6.541e6 -> 5.333e6, ranch 3.599e5 and mkt 4.232e5 unchanged; result -10% | Recompute the five shares from the rows (about 27% deals, 26% grasslands, 15% protection policy, 16% companies' forests, 9% mangroves) and restate both sentences. | none |

## Sources checked
No sourced number changed. `facts/reform_speedup.json` rows read for the kind each model uses.
