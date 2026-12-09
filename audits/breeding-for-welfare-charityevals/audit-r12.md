# Audit: breeding-for-welfare-charityevals, round 12 (verification of round 11's fixes)
Result: 0.03985 years of healthy life per 1,000 dollars at the defaults.
Verdict: pass
Model-sha: f46305946109d3cf5215c74fc2df9f3deb51337a5bc195497f588d86ca05a244
Rules: 0.11.4
Scope: the merge of main into the explore-then-pick branch (commit 911ea5f8 and the fixes after it): rules sads-v2 and broiler-breeders as they reach this model, the idea-story wording (owner decision 2026-12-09: 'counting the chance the new charity fails', figures with the success step), the short idea name, the 0/0 guard on pick-weighted averages, and any text that types a moved figure. Independent scoped verification (fresh subagent, Sonnet), checked against the pre-merge tree (911ea5f8^1) with the same tools.

Previous round's finding fixed and checked (fresh subagent): 0.014 / 0.02814 = 0.50 (about half the broilers' own gain), 0.014 / 0.04214 = 0.33 (a third of the branch); range 0.0032 to 0.053 matches the fact; the old chain survives only as history in the fact's note. Preflight passes. Model diff since the last round: three text edits, no value or formula.

Findings: none.
