# Audit: allfed-charityevals, round 13 (re-verification of coverage gap)

Result: 7.634 years of healthy life per $1,000 (was 7.102). Verdict: pass.
Model-sha: e1071dce93d3ee24937b74208643e474ccab5e120832a0aafbe3fbed87988969
Rules: 0.19.7
Scope: coverage re-audit Dec 2026: the share of spending whose work the model credits, and the cost cut to the modelled work. Change checked against /home/user/audit/fixes.md (`git diff 31c33716 -- models/catastrophic-risk/allfed-charityevals.json writeups/allfed-charityevals.md`): modelled work is one minus other_cost_share (food after a loss of electricity and industry, 10%); the gap left out is 10% of spending (other_cost_share, no effect branch). No source or scope re-audit beyond that.
Previous round: round 12 (Verdict: pass); this round does not re-open its findings.

| Severity | Finding | Fix |
|---|---|---|
| none | Cost cut once and branch dollars kept: program_spend is programme_expenses times modelled_work_share once (program_expenses keeps the observed $773,535 and its Form 990 source); branch formulas divide by modelled_work_share so each branch's dollars are unchanged (the cost shares still sum to 1 of all programme spending). ALLFED has no AI-speed-up harm row. | none needed |
| none | Gap entry: handling left-out, of spending, share equal to the cost cut at the defaults. Related side-effect share: unmodelled_benefits_adj best 25% to 21% (the loss-of-industry 4% removed); the left-out gap (0.1, of spending) equals the cost cut. | none needed |
| none | Prose: summary and write-up say the figure is for the modelled work and that the rest is left out of cost and value; no hard-coded old cost or result; `npx tsx scripts/check.ts allfed-charityevals` passes (7.634 years per $1,000). | none needed |
