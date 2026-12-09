# Audit: ai-grant-evaluator-charityevals, round 2 (scoped verification of round 1)
Result: 5.457e-3 uov/$ = 0.107 years of healthy life per 1,000 dollars (range 0.007–0.89, 0% of draws at or below zero, as audit-model prints them after the re-simulation).
Verdict: pass
Model-sha: bbab4cca3103eac8cbe8a848f19fefe3d8a4739aa3334e947585660963bca0ad
Rules: 0.9.0
Scope: unchanged from round 1.
Preflight: passes apart from the simulation, the builder's step.
Auditor: the building agent, in a separate verification pass (no subagent tool was available; not independent).
Previous round (audit-r1.md: 0 high, 2 medium, 2 low):
- M1 (confidentiality harm): **resolved**: confidentiality_harm_side_effect (−1.5%, −8% to 0) on every route's value and moved_value, in `routes`, `gaps`, the write-up's route table and "How the model works".
- M2 (application cost): **resolved**: 8% (3% to 15%), explainer reasons from the short forms. Route shares now about 71% decisions, 25% applicants, 4% reviewers; `routes` and the write-up table updated to match.
- Lows 3 and 4: fixed as proposed; the write-up's figures and links follow.

No new high or medium. The result fell about 17%, as round 1 predicted. The conflict of interest is named in the summary, the write-up and the charity record.

After the pass, the model's display name was shortened for the Ideas page (the site's 45-character limit); no row, route or text the verdict rests on changed, so the receipt is updated to the renamed model.
