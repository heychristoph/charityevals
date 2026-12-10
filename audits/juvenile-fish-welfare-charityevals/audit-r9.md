# Audit: juvenile-fish-welfare-charityevals, round 9 (scoped verification after merging main)
Result: 0.01066 years of healthy life per 1,000 dollars at the defaults.
Verdict: pass
Model-sha: b4715800a8dc8b7c395624101c87755ff3b51a367bd222af60733afb6dd4b2f3
Rules: 0.12.1
Scope: the merge of main into the explore-then-pick branch (commit 911ea5f8 and the fixes after it): rules sads-v2 and broiler-breeders as they reach this model, the idea-story wording (owner decision 2026-12-09: 'counting the chance the new charity fails', figures with the success step), the short idea name, the 0/0 guard on pick-weighted averages, and any text that types a moved figure. Independent scoped verification (fresh subagent, Sonnet), checked against the pre-merge tree (911ea5f8^1) with the same tools.

Findings: none high or medium.

## Checks
- Headline ×2.2 (0.0048 → 0.0107), the sads-v2 conversion alone; candidates and pick weights (India 0.7, Vietnam 0.3) unchanged; rankings and the 1.4× spread in the text hold.
- Story: success_adj counted once along the chain; wording per the owner's rule.
- Model diff: no value or formula change beyond the guard.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline unchanged, against the tree before the rule.
