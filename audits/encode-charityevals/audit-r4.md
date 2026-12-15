# Audit: encode-charityevals, round 4 (re-verification of coverage gap)

Result: 2.576 years of healthy life per $1,000 (was 2.133). Verdict: pass.
Model-sha: db63f1f2ed4344e415b53bf721f350f8a9b8c65270ce805c283f3dcd04a6387f
Rules: 0.19.7
Scope: coverage re-audit Dec 2026: the share of spending whose work the model credits, and the cost cut to the modelled work. Change checked against /home/user/audit/fixes.md (`git diff 31c33716 -- models/catastrophic-risk/encode-charityevals.json writeups/encode-charityevals.md`): modelled work is one minus the field work outside youth organising and outside catastrophic risk (1 - ai_cost_share * (1 - youth_share) * (1 - catastrophe_relevant_share), about 80%); the gap left out is about a fifth of spending (the everyday-harm advocacy). No source or scope re-audit beyond that.
Previous round: round 3 (Verdict: pass); this round does not re-open its findings.

| Severity | Finding | Fix |
|---|---|---|
| none | Cost cut once and branch dollars kept: The existing catch-all gap became left-out; the cost is programme_expenses times modelled_work_share once; branch formulas divide by modelled_work_share, the two laws' value is independent of spending, and speedup_base_dollars = cost_total / modelled_work_share. | none needed |
| none | Gap entry: handling left-out, of spending, share equal to the cost cut at the defaults. Related side-effect share: unmodelled_benefits_adj best 6% to 2.5% (the everyday-harm 3.5% removed); the left-out gap (0.2) equals the cost cut. | none needed |
| none | Prose: summary and write-up say the figure is for the modelled work and that the rest is left out of cost and value; no hard-coded old cost or result; `npx tsx scripts/check.ts encode-charityevals` passes (2.576 years per $1,000). | none needed |
