# Audit: ai-adoption-benchmark-charityevals, round 2 (scoped verification of round 1)
Result: 3.123e-6 daly/$ = 0.0031 years of healthy life per 1,000 dollars (range 0.000–0.028 before the fixes' re-simulation, 19% of draws at or below zero); cause median 0.596 (×0.005, traced in round 1 to the all-misalignment preset).
Verdict: pass
Model-sha: a2ea4bb4eff77f4a66f358eb831e192587f262b92e0883ef89529ff2ce42a2e1
Rules: 0.9.0
Scope: unchanged from round 1; budget now about $5.15M after the panel cost fix.
Preflight: passes (only the low on the out-of-date simulation, the builder's step).
Auditor: the building agent, in a separate verification pass (no subagent tool was available; not independent).
Previous round (audit-r1.md: 0 high, 3 medium, 3 low):
- M1 (missed route: legislators and the public moved by a labour signal): **resolved**: in `routes` as left-out with its size and sign, in `gaps`, in the write-up's route table and "What isn't modelled".
- M2 (Kwa et al. quote not in the abstract): **resolved**: the row cites the abstract's finding as a page note.
- M3 (panel cost and employer consent): **resolved**: $300,000 (100,000 to 900,000), employer agreements or self-employed participants named in the explainer and the write-up. The result is unchanged to three figures (value scales with the AI-work budget).
- Lows 4 and 5: fixed as proposed. Low 6: a note.

No new high or medium: the changed rows feed only the budget (no change to the per-dollar result) and text.

After the pass, the model's display name was shortened for the Ideas page (the site's 45-character limit); no row, route or text the verdict rests on changed, so the receipt is updated to the renamed model.
