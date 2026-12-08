# Audit: mercy-for-animals-charityevals, round 3
Result: 2.673 ced/$ = 0.00709 years of healthy life per 1,000 dollars (range 0.00215–0.0269, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.00119 (×5.97). Verdict: pass.
Model-sha: a425b06a33f7af721e2d30c86dac0452790caebff740ea41154ca4f52678e178
Rules: 0.9.1
Scope: unchanged from rounds 1-2 (2024; corporate 60% of the public-engagement line, investigations, Transfarmation: $11.62M of $18.13M programme expenses).
Preflight: pass (one low: stored simulation out of date, run `npx tsx scripts/summaries.ts`). audit-model: lint 0 findings; `npm run check` passes.
Previous round:
- 1 (medium, `@next_dollar.mercy_for_animals` left at use 0.6 while the plant-based fact applies the Brazil adjustment): resolved. use = 0.6 × 0.91 / 0.76 = 0.72; best 0.75 × 0.72 × 0.95 = 0.51 (0.20–0.80); Brazil's share of the corporate spending a ranged judgment 24% (10–35%) anchored on Schedule F, one method with `mercy_for_animals_plant_based`. The range covers the judgment's ends (10% → about 0.43, 35% → about 0.60). Result 0.00598 → 0.00709 (+19%), as predicted (+20%).

Scope of this round: the round-2 medium and the changes for it and for the lows (`hen_implementation_adj` explainer, write-up). No new high or medium.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | `@next_dollar.mercy_for_animals` (note) | The note says "$4.70M of the $16.27M of grants and programme lines on Schedule F". Schedule F's total is $6.79M (South America $4.70M, North America $1.89M, South Asia $0.20M); $16.27M is the public-engagement line of the functional expenses, not a Schedule F figure. The 24% arithmetic ($4.70M × 0.6 ≈ $2.8M of $11.62M) is unaffected. | Form 990 2024 XML (IRS TEOS), Schedule F: RegionTotalExpendituresAmt SOUTH AMERICA 4700000, TotalSpentAmt 6785715 | Reword: "in 2024 Schedule F shows $4.70M of grants to South America (of $6.79M of foreign grants); taking 60% of it as corporate, as for the $16.27M public-engagement line, about $2.8M of the corporate model's $11.62M". | 0 |
| 2 | low | presentation | `hen_implementation_adj` | Round-2 low resolved: the explainer now names `hen_real_spend_2015_2021`. | model row | none | 0 |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `@next_dollar.mercy_for_animals` (South America $4.70M, 2024) | https://projects.propublica.org/nonprofits/organizations/542076145/202502259349301135/full (read via scripts/irs-990.py, 2025_TEOS_XML_08A) | verified | South America 4,700,000 of 6,785,715 on Schedule F; see finding 1 on the $16.27M label. |
| `@next_dollar.mercy_for_animals` (2025 grants, net assets) | https://projects.propublica.org/nonprofits/organizations/542076145/202642799349300724/full | verified (round 1-2) | Unchanged. |

## Drivers
1. `mobiliser_share`, `win_years_counted`, `daly_per_sad`, `missing_data_discount`, `chicken_vs_person` (site sliders/shared).
2. `@next_dollar.mercy_for_animals` (0.51; estimate on a judged Brazil spending share).
3. `hen_attribution_share_shared` (0.2; judgment anchored on the coalition's budgets).
4. `@sad_factors.sads_per_hen_year_cage_to_aviary` (shared).
5. `hen_counterfactual_adj` (0.55; judgment anchored on the US cage-free share and state laws).

Peers: ×6.0 the cause median, inside the cause's spread; the gap is the hen stock against 2015-2021 spending (round 1's fix), which the evidence supports. What would most improve the model: MFA's list of companies behind the 125 million hens (pledged versus delivered) and the affiliates' share of the corporate spending.
