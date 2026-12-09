# Audit: the-humane-league-charityevals-owa-grants, round 8
Result: 1.084 ced/$ = 0.002875 years of healthy life per 1,000 dollars (range 9.442e-4 – 0.009775, 0% of draws at or below zero, as audit-model prints them); cause median 0.001176 (x2.4). Verdict: pass.
Model-sha: 4c9056cf7262ba55229615d66002c5828d82ae704f4a64b475e0564f1c26c24c
Rules: 0.9.1
Scope: Scoped verification (the model is the whole of the round-7 scope: the grants to other groups, same programmes and year). Two things are checked: (a) why the headline moved from round 7's 0.0001221 to 0.002887 before this branch, and (b) the branch's changes (commits since 4cabfddc) to the model.
Preflight: pass (no blocking line). One low: "the simulation is out of date: run npx tsx scripts/summaries.ts".
Previous round (r7): no open high or medium.

## (a) The gap between round 7's receipt and the model before this branch
The model file did not change between round 7 (2 Dec) and 4cabfddc: its last edit before this branch is 1be90087 (27 Nov). The headline moved through the rules and shared facts it reads: 0.8.0 (the chicken slider's default 1/10,000 restated as 0.0023237, every animal headline x23.2: 0.0001221 x 23.2 = 0.00283), 0.8.2 (discounts applied twice removed, one next-dollar figure), and 0.9.1 (broiler fulfilment 30% to 20%). Nothing in the model itself explains the gap, and no step was skipped in it. The direction and size match the rule log. The round-7 receipt is superseded by this one.

## (b) The branch's changes
1. Shared facts read instead of typed values (UK laying hens, UK cage-free share 2024 and 2025, England-ban share still caged, share covered, years until effect, chance of law, evidence adjustment, implementation adjustment): resolved as sound. Each row now has `formula: @fact` and the `domain`, `kind` and `source` live in the fact. Fact values equal the old typed values (45m; 0.7859777; 0.8270915; 0.4/0.6/0.9; 0.6/0.85/1; 5/7/10; 0.3/0.6/0.85; 0.7/0.9/1; 0.8/0.95/1), so no headline moved. `ukban_p_law` keeps `single_event`. The UK hens fact is read from the same source (egginfo.co.uk, quote kept in the fact).
2. Credit split: `ukban_coalition_share` = shared `england_cage_ban_year_share_all_groups` (0.2, 0.1 to 0.33) x `ukban_thl_share_of_year` (judged 0.15, 0.05 to 0.4). Best product 0.03 equals the old typed 0.03. The range widens from 0.01-0.08 to 0.01-0.13 (the best was a typed product before, now two judged rows as Convention 7 asks). Sound.
3. No double count with Compassion in World Farming's policy model (compassion-in-world-farming-charityevals-policy, 2025/26 work). Both read the same `ukban_year_share_all_groups` and each takes its own part of that one year: THL UK 0.15 here and CIWF 0.35 there, so the two parts add to 0.5 of the year (high ends 0.4 + 0.6 = 1.0, never above 1). The two models credit different organisations' resources (THL's grant share of THL UK's budget here, CIWF's own work there), not the same dollars. The "3% vs 7%" is 0.2 x 0.15 = 3% against 0.2 x 0.35 = 7%, as the owner expected. Resolved.
4. Compliance cost of the England ban moved from Defra's de minimis bound (under 5m GBP a year, about 0.8 GBP a hen) to hens moved x shared `compliance_costs.cage_free_cost_per_hen_year_eur` (about 8 EUR, 5.31 to 13.27). Justified: (i) same physical change as the EU ban, so one shared figure (one consistent way); (ii) the hens moved here (`uk_caged_hens x share_still_caged x share_covered`) are the same hens the gain counts, and the cost row takes the same chance, years, counterfactual, credit, delivered share and missing-data step and, as stated, not the evidence adjustment; (iii) Defra's figure counts egg businesses' direct cost after a long phase-out, with the rest passed on to shoppers, and the site counts everyone who bears a won rule's cost (normalization 2.21), so it is a lower bound on one part. Source re-fetched: Animal Policy International (Nov 2026) p. 4 says "production costs in barn or aviary systems are 15% higher than in enriched cages" (Van Horne and Bondt 2023) and tests 25%; Eurostat aact_eaa01 EU27 2025 eggs = 20,788.14 million EUR (the API returns exactly this); 20,788.14 / 391.6 = 53.09 per hen; x15% = 7.96. The unit chain (EUR 2025 to USD 2025 to 2024 prices, then the shared payer multiple and UK consumption per person) is the template's. Effect: the headline moves 0.002887 to 0.002875 (-0.44%); no finding. The ban branch is a small part of the result (the broiler and cage-free pledge branches carry it).
5. `gaps` list (5 entries): the three catch-alls are the existing side-effect rows `se_capacity`, `se_spillover` and `se_market` with their rows' values (+10%, +10%, -10% of the result); the two left-out entries name the recipients' other work and the years after those counted. Nothing known is left out of `gaps`. No formula or value changed.
6. Story block: whitespace only, same content and same live figures.

## Findings
| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | double-counting | se_market vs ukban_compliance_uov | `se_market` ("dearer eggs", -10%) and the ban's compliance cost (cost passed on to shoppers) both touch the egg price. They differ: se_market is about buyers moving to chicken or to other buyers after pledges; the ban's cost is money lost, not animals. Not a double count, but the explainers do not say so. | rows' explainers | Add one sentence to `se_market` saying it is the animal effect of dearer eggs, and that the money cost of the ban is in `ukban_compliance_uov`. | none |
| 2 | low | presentation | generated | The simulation is out of date after this branch's edits. | preflight | Run `npx tsx scripts/summaries.ts`. | none |

No open high or medium.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| cage_free_cost_per_hen_year_eur (shared fact, read by the ban's cost row) | https://www.animalpolicyinternational.org/_files/ugd/71ce25_663c9ebe1509429e8cfc42b91d2a5b24.pdf | verified | p. 4: "production costs in barn or aviary systems are 15% higher than in enriched cages"; "higher-cost scenario tests a 25% increase" |
| same | Eurostat aact_eaa01 (EU27, 2025, eggs, PRD_BP) | verified | 20,788.14 million EUR; 391.6 million hens gives 53.09 per hen |
| uk_hens (shared fact) | https://www.egginfo.co.uk/egg-facts-and-figures/industry-information/data | not re-fetched | value and quote unchanged from the model it came from, which round 7 passed |

## Drivers
mobiliser_share (judgment, the shared mobiliser credit), win_years_counted (judgment, shared), daly_per_sad (judgment, shared), missing_data_discount (judgment, shared), chicken_vs_person (judgment, shared). All five are shared sliders, read not owned by the model; the own-model rows with most pull are the UK space-commitment credit `ukbcc_coalition_share` (0.15 to 0.6) and the broiler next-dollar figure. The model's own ranges (shared figures at their best) are 2.7e-4 to 0.029.
