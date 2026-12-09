# Audit: juvenile-fish-welfare-charityevals, round 9 (scoped verification after merging main)
Result: 0.01066 years of healthy life per 1,000 dollars at the defaults.
Verdict: pass
Model-sha: b4fe8341f3f9af5f0b4b3f26d4ff9e1c26890f5048df47d4ebbc220ca8ff6cfc
Rules: 0.12.1
Scope: the merge of main into the explore-then-pick branch (commit 911ea5f8 and the fixes after it): rules sads-v2 and broiler-breeders as they reach this model, the idea-story wording (owner decision 2026-12-09: 'counting the chance the new charity fails', figures with the success step), the short idea name, the 0/0 guard on pick-weighted averages, and any text that types a moved figure. Independent scoped verification (fresh subagent, Sonnet), checked against the pre-merge tree (911ea5f8^1) with the same tools.

Findings: none high or medium.

## Checks
- Headline ×2.2 (0.0048 → 0.0107), the sads-v2 conversion alone; candidates and pick weights (India 0.7, Vietnam 0.3) unchanged; rankings and the 1.4× spread in the text hold.
- Story: success_adj counted once along the chain; wording per the owner's rule.
- Model diff: no value or formula change beyond the guard.
