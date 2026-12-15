# Audit: arms-control-association-charityevals, round 10 (re-verification of coverage gap)

Result: 11.3 years of healthy life per $1,000 (was 10.58). Verdict: pass.
Model-sha: 7193c0254d38aafa91963e881d31011dccdf6c203bfca581aedffa1d7f19c44d
Rules: 0.19.7
Scope: coverage re-audit Dec 2026: the share of spending whose work the model credits, and the cost cut to the modelled work. Change checked against /home/user/audit/fixes.md (`git diff 31c33716 -- models/catastrophic-risk/arms-control-association-charityevals.json writeups/arms-control-association-charityevals.md`): modelled work is one minus other_cost_share (conventional and chemical arms control, 7%); the gap left out is 7% of spending (other_cost_share, no effect branch). No source or scope re-audit beyond that.
Previous round: round 9 (Verdict: pass); this round does not re-open its findings.

| Severity | Finding | Fix |
|---|---|---|
| none | Cost cut once and branch dollars kept: program_spend = program_expenses (observed $1,589,959 kept, with source) times modelled_work_share, once; branch formulas divide by modelled_work_share so branch dollars are unchanged. No speed-up harm row. | none needed |
| none | Gap entry: handling left-out, of spending, share equal to the cost cut at the defaults. Related side-effect share: unmodelled_benefits_adj best 10% to 9% (the 1% for the conventional work removed); the left-out gap (0.07) equals the cost cut. | none needed |
| none | Prose: summary and write-up say the figure is for the modelled work and that the rest is left out of cost and value; no hard-coded old cost or result; `npx tsx scripts/check.ts arms-control-association-charityevals` passes (11.3 years per $1,000). | none needed |
