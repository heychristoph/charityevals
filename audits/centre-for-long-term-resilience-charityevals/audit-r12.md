# Audit: centre-for-long-term-resilience-charityevals, round 12 (re-verification of coverage gap)

Result: 1.701 years of healthy life per $1,000 (was 1.631). Verdict: pass.
Model-sha: 9ed59d5e95af3dd0a987329b506fc7ebb557a1dfdded6e77c49a0cfab6defe9e
Rules: 0.19.7
Scope: coverage re-audit Dec 2026: the share of spending whose work the model credits, and the cost cut to the modelled work. Change checked against /home/user/audit/fixes.md (`git diff 31c33716 -- models/catastrophic-risk/centre-for-long-term-resilience-charityevals.json writeups/centre-for-long-term-resilience-charityevals.md`): modelled work is one minus the AI unit's share of cost times the part of its work outside catastrophe chances (1 - ai_cost_share * (1 - ai_catastrophe_relevant_share), about 94%); the gap left out is about 6% of spending (the AI unit's chronic and societal risk work). No source or scope re-audit beyond that.
Previous round: round 11 (Verdict: pass); this round does not re-open its findings.

| Severity | Finding | Fix |
|---|---|---|
| none | Cost cut once and branch dollars kept: program_spend = program_expenses times modelled_work_share once; branch formulas (ai, bio, nuclear, rm and the animal-harm sum) divide by modelled_work_share so branch dollars are unchanged (the AI branch still carries its 85% in ai_evidence_adj); speedup_base_dollars = cost_total * ai_cost_share / modelled_work_share. The AI unit's cost is cut by 15% as fixes.md says. | none needed |
| none | Gap entry: handling left-out, of spending, share equal to the cost cut at the defaults. Related side-effect share: unmodelled_benefits_adj best 10% to 8% (the chronic-risk 2% removed); the left-out gap (0.06) equals the cost cut. | none needed |
| none | Prose: summary and write-up say the figure is for the modelled work and that the rest is left out of cost and value; no hard-coded old cost or result; `npx tsx scripts/check.ts centre-for-long-term-resilience-charityevals` passes (1.701 years per $1,000). | none needed |
