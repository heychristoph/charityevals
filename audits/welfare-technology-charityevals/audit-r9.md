# Audit: welfare-technology-charityevals, round 9 (scoped verification after merging main)
Result: 0.00048 years of healthy life per 1,000 dollars at the defaults.
Verdict: pass
Model-sha: ea7c2f673c15eb2d72f0b0eac032ce9565946457dbb890b5276dfd24ef6148ba
Rules: 0.11.3
Scope: the merge of main into the explore-then-pick branch (commit 911ea5f8 and the fixes after it): rules sads-v2 and broiler-breeders as they reach this model, the idea-story wording (owner decision 2026-12-09: 'counting the chance the new charity fails', figures with the success step), the short idea name, the 0/0 guard on pick-weighted averages, and any text that types a moved figure. Independent scoped verification (fresh subagent, Sonnet), checked against the pre-merge tree (911ea5f8^1) with the same tools.

Findings: none high or medium.

## Checks
- Headline ×2.2 (0.000215 → 0.00048), the sads-v2 re-anchored chicken conversion alone; the four candidates' values and pick weights (shrimp stunning 0.7, pond water quality 0.3) unchanged; no text types a moved figure.
- Story: success_adj counted once along the chain; wording per the owner's rule.
- Model diff: no value or formula change beyond the guard.
