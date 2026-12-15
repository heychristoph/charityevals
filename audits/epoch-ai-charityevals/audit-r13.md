# Audit: epoch-ai-charityevals, round 13 (re-verification of coverage gap)

Result: -0.03679 years of healthy life per $1,000 (was -0.01834). Verdict: pass.
Model-sha: e4f4758e367fd3e24eded96f8f698f361ed633c0288b3bcd81325fda09a6fb4f
Rules: 0.19.7
Scope: coverage re-audit Dec 2026: the share of spending whose work the model credits, and the cost cut to the modelled work. Change checked against /home/user/audit/fixes.md (`git diff 31c33716 -- models/catastrophic-risk/epoch-ai-charityevals.json writeups/epoch-ai-charityevals.md`): modelled work is the catastrophe-relevant share (modelled_work_share = catastrophe_relevant_share, 60%); the gap left out is 40% of spending (economics, adoption, power report, investor consultations). No source or scope re-audit beyond that.
Previous round: round 12 (Verdict: pass); this round does not re-open its findings.

| Severity | Finding | Fix |
|---|---|---|
| none | Cost cut once and branch dollars kept: program_spend = spending_2025 (the ranged 2025 spend, row renamed) times modelled_work_share once; branch formulas divide by modelled_work_share; speedup_base_dollars = cost_total / modelled_work_share (the harm is charged on all the spending, benchmarks and paid work included). The result is negative, so the harm is not shrunk with the cost. | none needed |
| none | Gap entry: handling left-out, of spending, share equal to the cost cut at the defaults. Related side-effect share: unmodelled_benefits_adj best 10% to 0 (high 30% to 10%): the economics work's good is no longer counted; the left-out gap (0.4) equals the cost cut. | none needed |
| none | Prose: summary and write-up say the figure is for the modelled work and that the rest is left out of cost and value; no hard-coded old cost or result; `npx tsx scripts/check.ts epoch-ai-charityevals` passes (-0.03679 years per $1,000). | none needed |
