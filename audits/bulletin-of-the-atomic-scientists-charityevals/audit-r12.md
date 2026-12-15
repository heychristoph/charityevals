# Audit: bulletin-of-the-atomic-scientists-charityevals, round 12 (re-verification of coverage gap)

Result: 4.841 years of healthy life per $1,000 (was 4.153). Verdict: pass.
Model-sha: 1aa595529c88684e7ece0753559ca6caabbb61ef10b0acd4d50a615a90433557
Rules: 0.19.7
Scope: coverage re-audit Dec 2026: the share of spending whose work the model credits, and the cost cut to the modelled work. Change checked against /home/user/audit/fixes.md (`git diff 31c33716 -- models/catastrophic-risk/bulletin-of-the-atomic-scientists-charityevals.json writeups/bulletin-of-the-atomic-scientists-charityevals.md`): modelled work is one minus other_cost_share (coverage bearing on none of the four risks, 15%); the gap left out is 15% of spending (other_cost_share). No source or scope re-audit beyond that.
Previous round: round 11 (Verdict: pass); this round does not re-open its findings.

| Severity | Finding | Fix |
|---|---|---|
| low (fixed) | Write-up "Side effects add 10%" still listed the subjects outside the four risks, now left out. | Reworded to 9%. |
| none | Cost cut once and branch dollars kept: program_spend = program_expenses times modelled_work_share once; branch formulas (including the climate branch's climate_uov) divide by modelled_work_share so branch dollars are unchanged; speedup_base_dollars = cost_total * ai_cost_share / modelled_work_share is the AI branch's real dollars. Found and fixed one stale sentence: the write-up still said side effects add 10% including the subjects outside the four risks (now 9%, those subjects left out). | none needed |
| none | Gap entry: handling left-out, of spending, share equal to the cost cut at the defaults. Related side-effect share: unmodelled_benefits_adj best 10% to 9%; the left-out gap (0.15) equals the cost cut. | none needed |
| none | Prose: summary and write-up say the figure is for the modelled work and that the rest is left out of cost and value; no hard-coded old cost or result; `npx tsx scripts/check.ts bulletin-of-the-atomic-scientists-charityevals` passes (4.841 years per $1,000). | none needed |
