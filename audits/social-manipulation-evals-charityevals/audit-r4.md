# Audit: social-manipulation-evals-charityevals, round 4 (scoped verification)
Result: 4.096e-6 daly/$ = 0.004096 years of healthy life per 1,000 dollars (range 0.000–0.03312, 22% of draws at or below zero, as audit-model prints them: the page's); cause median not re-read this round. Verdict: fix needed.
Verdict: fix needed (1 medium, 0 high)
Model-sha: 6e4e600ed9b2bbd63ce15164fa1dcf99e82020e3e1b78ca9e1b35360dcd86b79
Rules: 0.10.1
Scope: unchanged (idea; `cost_total` now about $2.51M over five years, later-year budget about $526k).
Preflight: pass (low: stale generated/distributions.json).
Previous round: high 1 (engineer_fte): resolved (2, 1-3, own-plan reference class, no waiver). High 2 (credit shares): resolved (both are now formulas `later_year_budget / (later_year_budget + others' spend)` with ranged rows wb_others_yearly_spend 13M and ai_others_yearly_spend 3M carrying the old sources; live 3.9% and 14.9%; stale 1.18/(1.18+13) text gone). Medium 3 (competitors): resolved (ImpactBench, CompanionEval, CoMPASS named in both counterfactual explainers, source row for ImpactBench fetched 200; wb 0.30 (0.12-0.60)). Medium 4 (lean budget): resolved (ops 0.5, fundraising and insurance 8% (3-15%) in both budget rows, Palisade comparison rewritten: later-year budget about a third).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | presentation (stale typed numbers) | wellbeing route note (model line ~296); alumni route note and gap note (~329, ~181); write-up lines 56, 95, 108 | The fixes changed the live values but typed numbers of the old model remain. (a) The main route's note says "counterfactual 45% × credit 8%": now 30% and 3.9%. (b) Alumni: "about 2.6 people" and "$179k" a staff work-year (live `fb_staff_people` 3.42, `staff_work_year_cost` $173,938) and "uncapped +146% of the result without the route" (live 44.79 / 7.91 = +466%); the route share 23% is still right (2.37 / 10.28) and the cap binds. | evaluation of the rows; grep | Replace the typed 45%, 8%, 2.6, $179k and +146% in the route notes, the gap note and the write-up (table row, "Counting each change once", "Not modelled") with live tokens ({{row:wb_counterfactual_adj}}, {{row:wb_attribution_share_shared}}, {{row:fb_staff_people}}) or the current values (30%, 3.9%, 3.4 people, $174k, +466%). | none (words only) |
| 2 | low | normalization | alumni_adj | Route note now says mobiliser credit, leverage (1), missing data, success; matches formula. Resolved. | | | none |

## Checks of the fixes
- Credit share as formula: follows the live budget; the others' spend rows are judgments with sourced components (CHT $6.3M, Common Sense $43.6M Form 990, shares judged), ranges 7-25M and 1.5-8M. Fine.
- No new double count: substitutes in the counterfactual, non-substitutes in the credit share, stated in both explainers.
- Result fell from 0.01532 to 0.004096 (as the audit's own scratch run and the cost rise predicted); 22% zero draws as before.
- Staff-alumni rule intact (own mix, uplift 10%, cap 30%).

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| wb_counterfactual_adj | arxiv.org/abs/2610.20690 | verified | ImpactBench, fetched 200 |
| wb/ai_others_yearly_spend | ProPublica CHT, Common Sense | not re-fetched | figures as in the notes; judgments on the shares |

## Drivers
`mobiliser_share`, `wb_ls_loss_per_person_year`, `win_years_counted`, `missing_data_discount`, `wb_share_harm_cut` (all judgments or shared judgments).
