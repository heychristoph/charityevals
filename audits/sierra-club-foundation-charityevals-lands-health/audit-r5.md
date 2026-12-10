# Audit: sierra-club-foundation-charityevals-lands-health, round 5 (verification of rule reform-speedup)
Result: 3.853e-4 years of healthy life per 1,000 dollars (main 2.865e-4, +34%; range 5.207e-5 - 0.002393, 0% at or below zero).
Verdict: pass
Model-sha: e86c94f4eb1858ff9db7df1c319ce11f2e01e8ae442be713e110c8b6f8ccc8ea
Rules: 0.15.1
Scope: `git diff 95314ddc..HEAD` on the model and write-up (rule reform-speedup, rules 0.15.0 and 0.15.1): `years_protected` -> `@reform_speedup.health_laws`; nothing else. The kind each row reads against what it credits, text quoting the years or the result composition, the result against the rule-change list; no import, so no evaluator view.
Previous round (r4): pass; no open high or medium.

Checks:
- Only the rule changed: rows reading `$win_years_counted` now read the fact; nothing else in the model differs from 95314ddc.
- Kind: EPA's soot standard is a health regulation: health_laws (7, an estimate): right. The outdoors-trips branch does not read it; "nearly all from the soot standard" still holds (soot x1.348). The summary uses placeholders. Preflight against main (95314ddc): identical (no blocking line main does not show; the same pre-existing lines, plus the low simulation out of date).

## Findings
No open high or medium.

## Sources checked
No sourced number changed. `facts/reform_speedup.json` rows read for the kind each model uses.
