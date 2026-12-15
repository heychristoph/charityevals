# Audit: ai-futures-project-charityevals, round 4 (re-verification of coverage gap)

Result: 0.02231 years of healthy life per $1,000 (was 0.02075). Verdict: pass.
Model-sha: a0352b10aa5581266762a57a0fcc731d4068f337695e8fab614277c5ba89b27b
Rules: 0.19.7
Scope: coverage re-audit Dec 2026: the share of spending whose work the model credits, and the cost cut to the modelled work. Change checked against /home/user/audit/fixes.md (`git diff 31c33716 -- models/catastrophic-risk/ai-futures-project-charityevals.json writeups/ai-futures-project-charityevals.md`): modelled work is the catastrophe-relevant share (modelled_work_share = catastrophe_relevant_share, 90%); the gap left out is about 10% of spending (the work not bearing on catastrophic risk). No source or scope re-audit beyond that.
Previous round: round 3 (Verdict: pass); this round does not re-open its findings.

| Severity | Finding | Fix |
|---|---|---|
| none | Cost cut once and branch dollars kept: The cost (program_spend) is programme spending times modelled_work_share, once; the four branch formulas divide by modelled_work_share so the branch dollars stay the real programme dollars (ai_evidence_adj still carries catastrophe_relevant_share). speedup_base_dollars = cost_total / modelled_work_share, so the speed-up harm is charged on all the spending, as the goods are. | none needed |
| none | Gap entry: handling left-out, of spending, share equal to the cost cut at the defaults. Related side-effect share: unmodelled_benefits_adj best 8% to 6% and the catch-all gaps (3% to 2%) lose the left-out work's 2%; the new left-out gap (0.1, of spending) equals the cost cut at the defaults. | none needed |
| none | Prose: summary and write-up say the figure is for the modelled work and that the rest is left out of cost and value; no hard-coded old cost or result; `npx tsx scripts/check.ts ai-futures-project-charityevals` passes (0.02231 years per $1,000). | none needed |
