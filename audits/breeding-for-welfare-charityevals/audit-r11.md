# Audit: breeding-for-welfare-charityevals, round 11 (scoped verification after merging main)
Result: 0.0398 years of healthy life per 1,000 dollars at the defaults.
Verdict: fail
Model-sha: 1d1fd48eb8d38f8f2e06194154e98587307ca4992686f5d49cd7121a3d16ac2d
Rules: 0.12.1
Scope: the merge of main into the explore-then-pick branch (commit 911ea5f8 and the fixes after it): rules sads-v2 and broiler-breeders as they reach this model, the idea-story wording (owner decision 2026-12-09: 'counting the chance the new charity fails', figures with the success step), the short idea name, the 0/0 guard on pick-weighted averages, and any text that types a moved figure. Independent scoped verification (fresh subagent, Sonnet), checked against the pre-merge tree (911ea5f8^1) with the same tools.

Headline 0.0204 → 0.0398 (×1.95; animal-focused 344 → 301): the sads-v2 conversion (×2.2) times 0.874, from the broiler's own gain restated ×0.76 (0.0037 → 0.002814 a generation, anchored on the broiler's own 0.4867 of the BCC figure) and the breeder-hunger fact restated ×1.054 (0.013 → 0.014; 0.05 × 0.274 = 0.0137 checks). Broilers stay first (7.44 against 5.08 for hens); route shares 0.74 and 0.26 and 'about three quarters broilers' match. Breeder commitment rate kept at 30% with its reason in the note.

Findings:
1. Medium: 'about a third of the broilers' own gain' and '0.013, from 0.003 to 0.05' were stale (now 0.014 against 0.028, half; range 0.0032 to 0.053) in the row explainer, the route note and the fact's explainer. Fix: reworded on the restated figure.
