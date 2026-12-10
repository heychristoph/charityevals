# Audit: ai-fish-farmer-advisory-charityevals, round 9 (scoped verification after merging main)
Result: 0.003159 years of healthy life per 1,000 dollars at the defaults.
Verdict: pass
Model-sha: e73942565934088179d2f51ffedebc1d5ae392ce16f6c35fd57f0c0726b1a2f9
Rules: 0.12.1
Scope: the merge of main into the explore-then-pick branch (commit 911ea5f8 and the fixes after it): rules sads-v2 and broiler-breeders as they reach this model, the idea-story wording (owner decision 2026-12-09: 'counting the chance the new charity fails', figures with the success step), the short idea name, the 0/0 guard on pick-weighted averages, and any text that types a moved figure. Independent scoped verification (fresh subagent, Sonnet), checked against the pre-merge tree (911ea5f8^1) with the same tools.

Findings: none high or medium.

## Checks
- Value-preserving: the file differs from main only by this branch's earlier move of values into shared facts; main's own scoped verification of the two rules (the rounds before this one) covers the move.
- Story: success_adj counted once along the chain; wording per the owner's rule.
- Model diff: no value or formula change beyond the guard.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline unchanged, against the tree before the rule.

Re-stamped (10 Dec 2026): Two typed rows read the shared carp-farm facts now in facts/india.json (same values and ranges). Mechanical: headline unchanged, against f96fd279.
