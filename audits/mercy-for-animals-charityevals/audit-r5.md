# Audit: mercy-for-animals-charityevals, round 5 (verification of rules coalition-credit and pledge-cost)
Result: 0.5491 ced/$ = 0.003249 years of healthy life per 1,000 dollars (range 6.633e-4 – 0.01694, 1% of draws at or below zero, as audit-model prints them: the page's); ranked animal-welfare median about 0.0015 (x2.2). Composition of the SADs before costs: hens 73%, broilers 13%, shrimp 14%, Transfarmation 0.2%. Headline on main 9fde95c3 0.003183 -> 0.004317 (coalition-credit, +36%, with the commit 5ea0f40a flow cap) -> 0.003249 (pledge-cost, -25%).
Verdict: fail
Model-sha: 1e164c4f5602902db49c71dd1127e11955afc4a0db7c43a229e5be4313996f91
Rules: 0.14.0
Scope: `git diff 9fde95c3..HEAD` on the model and write-up. Coalition-credit: `hen_attribution_share_shared` reads the US pledge pool (20%), `shr_attribution_share_shared` the Tesco pool (40%), `hen_counterfactual_adj` = `hen_us_share` x 0.77 + (1 - `hen_us_share`) = 0.839 (formula applied, unlike in the other THL model). Pledge-cost: `se_leakage_share` (-9%), `se_substitution_share` (-5%) on the hens' branch only (`hen_unmodelled_benefits_adj` = -4%); `br_se_more_birds_share` kept for broilers; `hen_compliance_uov` and `br_compliance_uov` use the credited flows (`hen_switches_per_year`, `br_wins_per_year x br_share_not_yet_compliant`) over the evidence step with `br_total_adj` carrying the delivered rate; the broiler row takes no side effects (the rule's brief); the cost is -0.158 of 0.708 ced/$ gross (-22%, in the proposal's 15-20% band). The flow cap (5ea0f40a) is a made decision, not reopened: 15 million x 0.7 = 10.5 million binds, `hen_evidence_adj` 1. Invariants pass; coalition-credit test passes.
Preflight: passes (no blocking line). New medium (absent on main): `peer-mention` on `hen_switches_cap`. Low: `prose` types `hen_attribution_share_shared` as 20%.
Previous round: round 4 passed (no open high or medium).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | presentation | `hen_switches_cap` explainer | Names Humane World for Animals' model ("the Humane World for Animals farm-animal model's accountability rows: 11 million x 0.65"); preflight `peer-mention`, absent on main. | preflight | Replace the parenthesis by "(11 million cage-free switches a year, about 0.65 of them driven by pressed pledges, our judgment)" and drop the model reference. | none |
| 2 | medium | presentation | `beneficiaries_note` and `beneficiaries` | "Hens out of cages (about 89%) ... broilers (about 9%) ... shrimp (about 2%)" no longer match: the flow cap and the cost move the composition to hens about 73%, broilers 13%, shrimp 14% of the SADs, and the cost nets the hens' part. | audit-model rows | Recompute the shares from the rows with scripts/beneficiary-countries.ts (USA, BRA, MEX, CAN, IND, world weights follow) and put them in the note. | none |
| 3 | medium | presentation | write-up "How the model works", summary field | (a) "{{row:hen_counterfactual_adj}} of the switches weren't caused by state laws or by demand that would have come anyway": the row now cuts for state laws only (demand and timing are the years counted); (b) the side-effect list lacks dearer cage-free eggs moving buyers to chicken; (c) nothing says the model now counts the compliance cost of the pledges, the hens' and the broilers' (-22% of the gain), which the page's story and "What drives the result" should name. | write-up lines under Hens and Side effects | (a) "... of the switches weren't brought by a state law instead of the pledge"; (b) add "- dearer cage-free eggs move a few buyers to chicken"; (c) add a bullet "Compliance cost: the hen-years and broilers credited, at the shared cost of a cage-free hen-year or a Better Chicken Commitment bird, valued as money lost by the shoppers who pay (docs/normalization.md 2.21)" and the cost to "What drives the result". | none |
| 4 | low | presentation | prose | `prose` low line: `hen_attribution_share_shared` typed as 20%. | preflight | Render it with `{{row:hen_attribution_share_shared}}` where typed. | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| shared pools | facts/coalition_credit.json (us_cage_free_pledges 25/25/20/10/10/10, tesco 40/20/40) | read | sums 100% |

## Drivers
`daly_per_sad`, `mobiliser_share`, `win_years_counted`, `missing_data_discount`, `chicken_vs_person`; `hen_switches_cap` and `hen_touch_share` (the cap binds); `hen_us_share`.

Sanity check: 0.0032, 2.2x the ranked animal-welfare median, 1% of draws at or below zero; plausible.
