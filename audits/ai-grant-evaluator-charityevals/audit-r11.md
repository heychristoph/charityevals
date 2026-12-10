# Audit: ai-grant-evaluator-charityevals, round 11 (scoped verification of rule reform-speedup)

Result: 0.007205 years of healthy life per $1,000 (audit-model.ts, our view). Verdict: pass
Verdict: pass
Model-sha: 8c46e787353620dc10a2d69da0d894cd3facbd18117f2d536ca42b3ac551f453
Rules: 0.15.3
Scope: `git diff 61efceb0 HEAD` on the model and write-up: the move came only from reading @reform_speedup.<kind> in place of $win_years_counted, kind fit, stale typed years, old headline figures and the old slider name in the write-up and summary.

## Checks
- Diff: the only model change is the years row's formula and its explainer wording; nothing else changed.
- Kind: a grant evaluator tool run by its owner: other (5 years) fits; the old default was 5, so this row's value is unchanged. The -4.5% (0.007546 to 0.007205) comes from the value of the money it moves: vertical_gcr_gain_per_dollar fell 0.01933 to 0.01828, because the catastrophic-risk models it reads (the cause's value) now count 3 years for won policies instead of 5. Compared row by row against main's version: only value rows downstream of that moved. That is the rule's intended effect, not a defect.
- Text: write-up and summary carry no typed reform years, old headline figure or old slider name (the write-up reads {{result}}).
- Preflight: no blocking line from this rule (see findings).

No high or medium finding. Low (pre-existing, not from this rule): see preflight (gaps list missing where flagged).
