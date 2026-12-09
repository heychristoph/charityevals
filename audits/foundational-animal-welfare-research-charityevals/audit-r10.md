# Audit: foundational-animal-welfare-research-charityevals, round 10 (scoped verification after merging main)
Result: 0.0006106 years of healthy life per 1,000 dollars at the defaults.
Verdict: pass
Model-sha: ebaeaf085e67fb81488981dfa48386d97c89b2c850c44bd02489b6ba3570b0bf
Rules: 0.11.4
Scope: the merge of main into the explore-then-pick branch (commit 911ea5f8 and the fixes after it): rules sads-v2 and broiler-breeders as they reach this model, the idea-story wording (owner decision 2026-12-09: 'counting the chance the new charity fails', figures with the success step), the short idea name, the 0/0 guard on pick-weighted averages, and any text that types a moved figure. Independent scoped verification (fresh subagent, Sonnet), checked against the pre-merge tree (911ea5f8^1) with the same tools.

Findings: none high or medium.

## Checks
- Default +4%, preset ×0.47, from main's cause value; chickens first, as the text says.
- Story: success_adj counted once along the chain; wording per the owner's rule.
- Model diff: no value or formula change beyond the guard.
