# Audit: rainforest-foundation-us-charityevals, round 7 (verification of rule reform-speedup)
Result: 0.01542 years of healthy life per 1,000 dollars (range 0.004083 - 0.06187, 0% at or below zero).
Verdict: pass
Model-sha: ba3d8163a5951f2dce8f541e745fa5181ace36f534a993686c42437cfde1d0ba
Rules: 0.15.1
Scope: `git diff 95314ddc..HEAD` on the model and write-up (rule reform-speedup, rules 0.15.0 and 0.15.1): `land_years_protected` -> `@reform_speedup.climate_policy`; nothing else. The kind each row reads against what it credits, text quoting the years or the result composition, the result against the rule-change list; no import, so no evaluator view.
Previous round (r6): pass; no open high or medium.

Checks:
- Only the rule changed: rows reading `$win_years_counted` now read the fact; nothing else in the model differs from 95314ddc.
- Kind: a title won (legal status for the forest) brought forward: climate_policy is acceptable (social_policy would be the alternative; a judgment either way, a low). Only the titles branch reads it (land tonnes -18%); Peru's monitoring branches do not. The summary's composition (thirds, "Peru about seven tenths") moves by under a point. Preflight against main (95314ddc): identical (no blocking line main does not show; the same pre-existing lines, plus the low simulation out of date).

## Findings
No open high or medium.

## Sources checked
No sourced number changed. `facts/reform_speedup.json` rows read for the kind each model uses.

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main (#130-#132) into the reform-speedup branch: both sides' changes combined. Mechanical: headline 0.01542 → 0.2692 (+1.6e+3%), 19 rows changed, against 7628e504.
