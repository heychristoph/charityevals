# Audit: opportunity-green-charityevals, round 7 (verification of rule reform-speedup)
Result: -0.01280 years of healthy life per 1,000 dollars (main -0.01569, 18% smaller negative; range -0.03921 - 7.659e-4, 62% of draws at or below zero).
Verdict: pass
Model-sha: c9a77928fba42910b9b64f7ccef630c7a2cc52f7077c3b69f2d30669160b5b7d
Rules: 0.15.1
Scope: `git diff 95314ddc..HEAD` on the model and write-up (rule reform-speedup, rules 0.15.0 and 0.15.1): `years_of_impact` -> `@reform_speedup.climate_policy`; one explainer reworded. The kind each row reads against what it credits, text quoting the years or the result composition, the result against the rule-change list; no import, so no evaluator view.
Previous round (r6): pass; no open high or medium.

Checks:
- Only the rule changed: rows reading `$win_years_counted` now read the fact; nothing else in the model differs from 95314ddc.
- Kind: the IMO Net-Zero Framework and the EU ETS extension are climate policies: right. Both branches read the same row, so the composition is unchanged (the write-up quotes none). Text still true: negative in expectation, sign uncertain. Preflight against main (95314ddc): identical (no blocking line main does not show; the same pre-existing lines, plus the low simulation out of date).

## Findings
No open high or medium.

## Sources checked
No sourced number changed. `facts/reform_speedup.json` rows read for the kind each model uses.

Re-stamped (10 Dec 2026): Source link now names the model's own page, since Giving Green headlines the charity; no number changed. Mechanical: headline unchanged, against 67589184.

Re-stamped (14 Dec 2026): source.url moved to the charity's page: this model now leads it (coverage rule, rules 0.19.6). Mechanical: headline unchanged, against origin/main.
