# Audit: insect-farming-lmics-charityevals, round 15 (scoped verification after merging main)
Result: 0.02879 years of healthy life per 1,000 dollars at the defaults.
Verdict: pass
Model-sha: bed002d359ce31c623996a8c0a0a70245ae8bc31e6a68c364685054c2507c3b8
Rules: 0.11.3
Scope: the merge of main into the explore-then-pick branch (commit 911ea5f8 and the fixes after it): rules sads-v2 and broiler-breeders as they reach this model, the idea-story wording (owner decision 2026-12-09: 'counting the chance the new charity fails', figures with the success step), the short idea name, the 0/0 guard on pick-weighted averages, and any text that types a moved figure. Independent scoped verification (fresh subagent, Sonnet), checked against the pre-merge tree (911ea5f8^1) with the same tools.

Findings: none high or medium.

## Checks
- Headline ×2.2 (0.0129 → 0.0288), the sads-v2 conversion alone; candidates and pick weights (China 0.7, Vietnam 0.3) unchanged. Low, left: the story keeps main's 'if the charity keeps going' for a reach figure, as main's own version and other reach-count ideas do.
- Story: success_adj counted once along the chain; wording per the owner's rule.
- Model diff: no value or formula change beyond the guard.
