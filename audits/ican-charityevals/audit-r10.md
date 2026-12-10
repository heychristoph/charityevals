# Audit: ican-charityevals, round 10 (scoped verification of rule reform-speedup)

Result: 1.793 years of healthy life per $1,000 (audit-model.ts, our view). Verdict: pass
Verdict: pass
Model-sha: a9fd6d6eef1ab16685aa3a6a35b3055f402209d2ee029490d051ed0447ac33ca
Rules: 0.15.3
Scope: `git diff 61efceb0 HEAD` on the model and write-up: the move came only from reading @reform_speedup.<kind> in place of $win_years_counted, kind fit, stale typed years, old headline figures and the old slider name in the write-up and summary.

## Checks
- Diff: the only model change is the years row's formula and its explainer wording; nothing else changed.
- Kind: a won treaty and campaign for it: catastrophic_policy fits.
- Text: fixed in the write-up (raw replacement): the 'shared slider runs from 1 to 20 years' line (now the kind's range, 1 to 10 years), the three typed uncertainty ranges scaled by the move (0.51-27 to 0.32-17, 1.9-12 to 1.2-7.6, 1.3-7.1 to 0.84-4.5, from the tornado) and the long-run figure (about 11 to about 6.7, recomputed with a 0.1% discount rate and never-started weight 1).
- Preflight: no blocking line from this rule (see findings).

No high or medium finding. Low (pre-existing, not from this rule): see preflight (gaps list missing where flagged).
