# Audit: mercy-for-animals-charityevals, round 2
Result: 2.254 ced/$ = 0.00598 years of healthy life per 1,000 dollars (range 0.00176–0.0228, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.00119 (×5.04). Verdict: fix needed.
Model-sha: 6373d945ea4c7a6491484bf8f1138fc5c445c911b3f31c8225b268156e4a0b21
Rules: 0.9.1
Scope: unchanged from round 1 (2024; corporate 60% of the public-engagement line, investigations, Transfarmation: $11.62M of $18.13M programme expenses).
Preflight: pass (one low: stored simulation out of date). audit-model: lint 0 findings; `npm run check` passes.
Previous round:
- 1 (high, hens' cost window): resolved. `hen_real_spend_2015_2021` (CPI to 2024) and `hen_switches_per_year = hen_spared_2024 * expenses_2024 / hen_real_spend_2015_2021`, the window's end tied to `hen_years_until_effect` in the explainer; broilers keep 2015-2024 as commitments with the shared fulfilment rate. Equivalent to the round-1 fix (the year count cancels). +69%, as predicted.
- 2 (high, `hen_evidence_adj` double cut): resolved. 0.9 (0.75–1), explainer limited to buyer/supplier overlap and rounding and names the rows that hold the rest. Total 0.00280 → 0.00598, as predicted.

Scope of this round: the two highs and the changes made for them and for the lows (`campaign_years`, the next-dollar note and explainer, the prices gap and route, write-up).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | normalization | `marginal_vs_past_average` (`@next_dollar.mercy_for_animals`) | New in this round's changes: the explainer and the fact's note now argue that the end of the South American grants makes a dollar here do *better* than the past average (Brazil about a tenth of the result, about a quarter of the spending) but keep the factor at 1, while the plant-based model's new fact applies the same reasoning (use × result share ÷ spending share) in the other direction. One consistent way: the same 2025 Schedule F change and the same recipe should move both, and leaving the corporate side at 1 when the model's own judgments give about 1.2 is not a best guess. (Round 1's ×0.91 was wrong in direction; the builder was right to reject it.) | facts/next_dollar.json, both MFA entries; model `beneficiaries` BRA 0.09; Form 990 2024 Schedule F South America $4.70M of the $16.27M line, 60% to corporate ≈ $2.8M of $11.62M (24%) | In `@next_dollar.mercy_for_animals`, set use = 0.6 × (non-Brazil share of the result 0.91 ÷ judged non-Brazil share of the corporate spending 0.76) ≈ 0.72, best ≈ 0.51 (keep the low end at 0.20 for the case that Brazil's share of the spending was small; high 0.8), stating the 24% as a ranged judgment (10–35%) with the Schedule F anchor, exactly as `mercy_for_animals_plant_based` does. | +20% (scratch run: 0.00598 → 0.00716) |
| 2 | low | presentation | `hen_implementation_adj` | Explainer names `hen_window_years`, a row that doesn't exist. | model row text | Name `hen_real_spend_2015_2021`. | 0 |
| 3 | low | normalization | `campaign_years` | Now a ranged judgment (9–10) to satisfy the lint; normalization.md 2.18 says no range on a year count. It cancels, so harmless. | 2.18 | Keep as is, or replace the 10-year average with a total as for the hens (`br_real_spend_2015_2024`) and drop the row. | 0 |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| expenses_2015 … expenses_2024 (now read by `hen_real_spend_2015_2021`) | https://projects.propublica.org/nonprofits/organizations/542076145 | verified (round 1) | Values unchanged since round 1; match the plant-based model's rows. |
| `@next_dollar.mercy_for_animals` note (2025 net assets $24.2M, $18.0M unrestricted; affiliate grants $6.79M → $2.73M, none to South America) | https://projects.propublica.org/nonprofits/organizations/542076145/202642799349300724/full | verified (round 1 figures) | $24.2M ÷ $18.6M ≈ 16 months: the builder's correction of round 1's "13 months" is right. |
| hen_spared_2024 | 2024 Annual Report p. 22 | verified (round 1) | "spared cage confinement in 2024" supports counting a delivered stock. |

## Drivers
1. `mobiliser_share`, `win_years_counted`, `daly_per_sad`, `missing_data_discount`, `chicken_vs_person` (site sliders/shared).
2. `@next_dollar.mercy_for_animals` (0.43; estimate; finding 1).
3. `hen_attribution_share_shared` (0.2; judgment anchored on the coalition's budgets).
4. `@sad_factors.sads_per_hen_year_cage_to_aviary` (shared).
5. `hen_counterfactual_adj` (0.55; judgment anchored on the US cage-free share and state laws).

Peers: ×5.0 the cause median, inside the cause's spread; the gap is the hen stock against 2015-2021 spending (round 1's fix), which the evidence supports. Hens are now about 95% of the result. What would most improve the model is still MFA's list of companies behind the 125 million, pledged versus delivered, and the affiliates' share of the corporate spending (which finding 1 needs).
