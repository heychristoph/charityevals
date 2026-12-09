# Audit: china-animal-welfare-charityevals, round 9 (verification of round 8's fixes)
Result: 0.0005898 years of healthy life per 1,000 dollars at the defaults.
Verdict: pass
Model-sha: 80ee4b6aa6a8cf00a783fb3a099d0c092774e0735f8df70d722ad14d71dedce8
Rules: 0.11.3
Scope: the merge of main into the explore-then-pick branch (commit 911ea5f8 and the fixes after it): rules sads-v2 and broiler-breeders as they reach this model, the idea-story wording (owner decision 2026-12-09: 'counting the chance the new charity fails', figures with the success step), the short idea name, the 0/0 guard on pick-weighted averages, and any text that types a moved figure. Independent scoped verification (fresh subagent, Sonnet), checked against the pre-merge tree (911ea5f8^1) with the same tools.

Previous round's findings all fixed and checked (fresh subagent): preflight passes with no blocking line; the bridge string equals the unit definitions exactly (1,597 characters); the headline moved 0.03% (0.000590 → 0.0005898); waivers and write-up type the current figures (0.105, 0.088, 0.053, 0.070). Model diff since the last round: the bridge row only.

Findings: none.
