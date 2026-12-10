# Audit: govai-charityevals, round 15 (scoped verification of rule reform-speedup)

Result: 1.528 years of healthy life per $1,000 (audit-model.ts, our view). Verdict: pass
Verdict: pass
Model-sha: aaed7d3268cc9d202541451acdf967214af067caa368fb326b422f4942a2d8a5
Rules: 0.15.3
Scope: `git diff 61efceb0 HEAD` on the model and write-up: the move came only from reading @reform_speedup.<kind> in place of $win_years_counted, kind fit, stale typed years, old headline figures and the old slider name in the write-up and summary.

## Checks
- Diff: the only model change is the years row's formula and its explainer wording; nothing else changed.
- Kind: a won AI governance policy: catastrophic_policy (3 years) fits.
- Text: write-up and summary carry no typed years, old headline figure or the old slider name (its "slider" mentions are the AI chance and missing-data sliders).
- Preflight: no blocking line from this rule (see findings).

No high or medium finding. Low (pre-existing, not from this rule): see preflight (gaps list missing where flagged).
