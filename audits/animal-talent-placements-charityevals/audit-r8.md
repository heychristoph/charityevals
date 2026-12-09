# Audit: animal-talent-placements-charityevals, round 8 (scoped verification after merging main)
Result: 0.0008848 years of healthy life per 1,000 dollars at the defaults.
Verdict: pass
Model-sha: 215c617442d71e817f79aad7d53bc1885b72ce23e1e73e89dcaa1bb39692905b
Rules: 0.11.4
Scope: the merge of main into the explore-then-pick branch (commit 911ea5f8 and the fixes after it): rules sads-v2 and broiler-breeders as they reach this model, the idea-story wording (owner decision 2026-12-09: 'counting the chance the new charity fails', figures with the success step), the short idea name, the 0/0 guard on pick-weighted averages, and any text that types a moved figure. Independent scoped verification (fresh subagent, Sonnet), checked against the pre-merge tree (911ea5f8^1) with the same tools.

Findings: none high or medium.

## Checks
- Default +4%, preset ×0.47, from main's cause value; UK and EU first as the text says.
- Story: success_adj counted once along the chain; wording per the owner's rule.
- Model diff: no value or formula change beyond the guard.
