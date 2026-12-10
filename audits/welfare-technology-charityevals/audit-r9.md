# Audit: welfare-technology-charityevals, round 9 (scoped verification after merging main)
Result: 0.00048 years of healthy life per 1,000 dollars at the defaults.
Verdict: pass
Model-sha: 84a9f0a5b52fc310cca745f7af71cb86aa69d384185d4374301c6009f6af930d
Rules: 0.12.1
Scope: the merge of main into the explore-then-pick branch (commit 911ea5f8 and the fixes after it): rules sads-v2 and broiler-breeders as they reach this model, the idea-story wording (owner decision 2026-12-09: 'counting the chance the new charity fails', figures with the success step), the short idea name, the 0/0 guard on pick-weighted averages, and any text that types a moved figure. Independent scoped verification (fresh subagent, Sonnet), checked against the pre-merge tree (911ea5f8^1) with the same tools.

Findings: none high or medium.

## Checks
- Headline ×2.2 (0.000215 → 0.00048), the sads-v2 re-anchored chicken conversion alone; the four candidates' values and pick weights (shrimp stunning 0.7, pond water quality 0.3) unchanged; no text types a moved figure.
- Story: success_adj counted once along the chain; wording per the owner's rule.
- Model diff: no value or formula change beyond the guard.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline unchanged, against the tree before the rule.
