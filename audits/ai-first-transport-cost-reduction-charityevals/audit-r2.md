# Audit: ai-first-transport-cost-reduction-charityevals, round 2
Result: 6.971e-5 uov/$ = 0.0303 years of healthy life per 1,000 dollars (range 0.000–0.227, 20% of draws at or below zero, as audit-model prints them: the page's); cause median 1.128 (×0.027). Verdict: pass
Model-sha: 9c4bbc3fa5db4158973af95e6dd9e63934bdfbc3d0cea7b0875324ed3cd72c54
Rules: 0.5.11
Scope: unchanged from round 1. This is an idea model (Coefficient Giving's incubation RFP, "Abundance and growth (US / Europe)"), filled in as our AI-first rail transit cost-benchmarking group. The reach is now rail modes only: NTD 2025 guideway plus stations, $13,819,249,375 (round 1's L1). Family policy-research-meta.
Preflight: pass. Two lows only: generated/distributions.json and usage.json are out of date. scripts/summaries.ts was not run, as instructed.
Previous round: H1 resolved; M1 resolved; M2 resolved. (Round 1's lows were all addressed in the fix commit ae5fe2b3. Lows don't re-open a round.)

Scoped verification of fix commit ae5fe2b3 (`git show HEAD`), checked against the model as it now is:

- **H1 (adopter in the co-advocates' credit pool): resolved.** `attribution_share_shared` is now `1 / (1 + others_resources_vs_own)`. That is 2.24's pro-rata-by-resources split among co-advocates. The new judgment row `others_resources_vs_own` is 0.4 (0.1–1.2), which gives 0.714 (0.45–0.91), the re-judgment round 1 asked for. Its explainer and the write-up's Adjustments bullet name only outside groups (Transit Costs Project, IFP, Eno, Niskanen, TransitCenter, local advocates). Both say the agencies' staff and boards and the legislators are the adopters, under `mobiliser_share`. `attribution_share` stays `attribution_share_shared * mobiliser_share` with `"credit": "win"`. There's no double cut. The tornado ranks the row 11th (0.0193–0.0386).
- **M1 (budget reference class): resolved.** The `fixed_costs_at_scale` explainer cites two comparable US policy groups' early accounts. Both were verified in this audit (ProPublica API). The first is IFP: $1,201,769 (2022), $3,079,238 (2023) and $3,597,698 (2024). The second is the Center for Public Enterprise (Brooklyn NY, ruled exempt 2023-08): $585,053 total functional expenses in 2024, officers' pay $136,718, other salaries $286,623, payroll taxes $32,328. Every figure matches the model's quote. The full-size year (5 × $175k + $120k + $180k = $1.175M) sits inside the $0.585M–$3.6M bracket. The departure from `@new_charity.fixed_costs_at_scale` stays explicit. A related owner note from round 1 still stands: a shared US policy staff-cost fact would keep the US ideas consistent.
- **M2 (AI throughput without a reference class): resolved.** `packages_per_full_year` is now built in two parts:
  - (a) Technical reviews. FHWA VE puts a study at about $44k ($16,412,849 / 373, verified in round 1). Two analysts at about $175k would produce about 8 such reviews a year, so the explainer's 6–8 holds.
  - (b) Adoption work. Two to three relationship staff carry 2–3 packages a year.

  The conventional team of five therefore carries about 3, limited by (b). The AI uplift moves it to 4. That uplift is anchored on Noy and Zhang (2023, 40% less time on professional writing tasks) and Dell'Acqua et al. (2023, 12% more tasks, 25% faster). Both figures match the papers as published. The low end (2) is stated as "no AI uplift". The write-up's "Where it helps" carries the same arithmetic, and the share adopted is still not raised for AI.
- **Changes the fixes made, checked for new highs or mediums: none found.**
  - Rail-only reach: the mode-grouped quote sums correctly.
  - `directly_generated_share` 0.09 enters `payer_uov_per_dollar` at the state-local multiple without `@public_funds.mcpf`. The formula is right and the shares sum to 1.
  - `staff_cost_usd` is $175k (140k–235k) with 21% employer costs.
  - `years_until_effect` is 5 (3.5–7), discounted at `$discount_rate`.
  - The `unmodelled_benefits_adj` channels are each sized from their own anchor. The more-transit channel is +0.10, under a fifth of the value, so it rightly stays in the catch-all (common misses 8).
  - The story now reads "would help agencies save".
  - Net result: 0.0296 → 0.0303. Round 1 predicted the H1 fix alone at +27% and the lows at −11%, −6%, −4% and −2%, and the change is consistent with those combined.
  - The sign stays positive at every range end of the value chain. The draws at zero (20%) are the closing event, the direct success form (I4).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| L1 | low | presentation | spend_share_per_package | Stale figure after the rail-only change. The explainer says "3%, about $460 million a year", which is 3% of the old all-modes $15.47B. The reach is now the rail-only $13.82B, and 3% of that is about $415 million. | `us_transit_construction_usd` = 13,819,249,375 | Replace "about $460 million a year" with "about $415 million a year". Better, write it as a template expression so it can't go stale again. | none |
| L2 | low | source | counterfactual_adj (source); write-up Sources | There are two problems. The row's source note and the write-up's Sources entry still say "from search summaries … to check against the page(s)". This audit has now checked both pages. Also, the source title names two essays but gives only one URL. | Fetched https://ifp.org/use-ai-to-improve-transit-planning/ (Speed and Capozzi, 17 June 2026). The quote is verbatim: "develop a centralized data repository of past planning reports and an AI-backed platform to let transit agency staff access project insights". Fetched https://ifp.org/we-should-know-how-much-transit-components-cost/ (Alon Levy, 17 June 2026). It proposes that USDOT publish the expected cost of each transit component. | Drop both "to check" notes and add `retrieved` 2026-12-02. Add Levy's essay as a resource with its URL, and name him in the counterfactual explainer's description of the component-cost database proposal. | none |
| L3 | low | presentation | fixed_costs_at_scale | The explainer says the full-size year "and the first year's {{row:budget_year_1}} sit within" the comparators. The first year ($470k) is below CPE's $585k first full year, so it doesn't sit within them. | 2 × $175k + $120k = $470k; CPE 2024 $585,053 | Say that the full-size year sits within the two groups' early accounts, and that the first year, with two co-founders, is below the smaller group's first full year. | none |
| L4 | low | source | packages_per_full_year; write-up | Dell'Acqua et al. (2023) is cited with no URL in the write-up and isn't in `resources`, while Noy and Zhang has both. | Write-up "AI-first" and Sources | Link https://doi.org/10.2139/ssrn.4573321 (HBS working paper 24-013) in the write-up and add it to `resources`. | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| fixed_costs_at_scale | https://projects.propublica.org/nonprofits/organizations/882707214 (API) | verified | Center for Public Enterprise, Brooklyn NY, ruling 2023-08-01. 2024 totfuncexpns 585,053; officers 136,718; other salaries 286,623; payroll tax 32,328. |
| fixed_costs_at_scale, others_resources_vs_own | https://projects.propublica.org/nonprofits/organizations/872449729 | verified (round 1) | IFP: 2022 $1,201,769, 2023 $3,079,238, 2024 $3,597,698. |
| packages_per_full_year | https://www.fhwa.dot.gov/ve/2022/ | verified (round 1) | 373 studies, $16,412,849 study cost, so about $44k per study. |
| packages_per_full_year | https://doi.org/10.1126/science.adh2586 | verified (known paper) | Noy and Zhang, Science 2023: average time taken fell 40%. Dell'Acqua et al. 2023: 12.2% more tasks, 25.1% faster (L4: no URL). |
| cost_cut_share (anchor 3) | https://tobin.yale.edu/research/experienced-state-employees-can-deliver-big-savings-infrastructure | verified | "Engineers ranked in the 75th percentile of quality can deliver projects for 14% less than those ranked in the 25th percentile of quality" (Caltrans; Tobin policy brief, August 2025). |
| quality_loss_share, implementation_adj | https://www.wgbh.org/news/local/2016-05-09/state-lowers-cost-for-green-line-plan-but-questions-remain | verified | Both quoted sentences are verbatim. The unsourced $2.28B final cost is gone. |
| counterfactual_adj | https://ifp.org/use-ai-to-improve-transit-planning/ | verified | Quote verbatim; 17 June 2026 (L2). |
| counterfactual_adj | https://ifp.org/we-should-know-how-much-transit-components-cost/ | verified | Alon Levy, 17 June 2026. Itemized bids and a USDOT component-cost reference (L2: add as a resource). |
| transfer_share | https://dash.harvard.edu/handle/1/42740417 | verified (round 1, via search) | The URL now replaces consensus.app. |
| us_transit_construction_usd | https://data.transportation.gov/resource/fphd-jyyj.json | verified (round 1 mode-grouped query) | Rail modes $13,819,249,375. The quote's per-mode figures sum to it. |
| directly_generated_share | https://data.transportation.gov/resource/4tmr-gwuu.json | verified (round 1) | 9.0% fares and other directly generated, 2025. |

## Drivers
1–3. The shared settings: `$mobiliser_share`, `$win_years_counted` and `$missing_data_discount`.
4. `cost_cut_share` 5% (2–15%). A judgment whose five anchors are now all verified (FHWA VE, Green Line, Liscow et al. 14%, Currier 10%, Eno).
5. `spend_share_per_package` 3% (1–8%). A judgment anchored on verified NTD agency shares.
6. `p_success` 20% (7–40%). A judgment with a reference class (VE approval rates verified).
7. `packages_per_full_year` 4 (2–8). A judgment, now with a throughput reference class (M2 resolved).

The result sits in the band of the site's US domestic policy models, for the reasons round 1 traced: a dollar saved is valued at what it is worth to an average American, and the model carries the shared credit, success and missing-data steps. The most useful next step would be any measured adoption rate of outside cost reviews by US transit agencies, which would tighten `p_success`.
