# Audit: march-of-dimes-charityevals-research, round 3
Result: 7.741e-6 daly/$ = 0.007741 years of healthy life per 1,000 dollars (range 0.002265–0.02665, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.9356 (×0.00827). Verdict: pass (no open high or medium).
Model-sha: a5f94759d4d8390a5fd04cb538a8a53f70db9d6aaf3e08bb98653d41cc4409d3
Rules: 0.5.1
Scope: unchanged from rounds 1 and 2: the research share of research and medical support plus public and professional education, 2025, overhead 1.33.
Preflight: pass (preflight-research-r3.txt: two lows, generated/ out of date; run `npx tsx scripts/summaries.ts`). audit-model: one medium lint, far-below (×0.00827), traced in round 1 and unchanged in cause; the round 2 spread lint is gone (own ranges 0.000163–0.155, 953×). `scripts/story.ts march-of-dimes-charityevals-research --check`: the story holds. The write-up is live (`{{result}}`, row placeholders) and makes no comparison with peers.
Main model: `npx tsx scripts/audit-receipt.ts march-of-dimes-charityevals` prints 0f79de79c3f5ecac5e1edbc26c20e4da83c584b5e5e6b9778d2b3b40ee98a48f, the Model-sha in audits/march-of-dimes-charityevals/audit-r2.md. Its result (3.947e-4) is unchanged. The receipt still matches.
Previous round:
- Medium 1 (other funders' multiple anchored on "about half"): **resolved**.
  - `research_non_nih_ratio` is now 2.5 (1.25–4). It cites Viergever and Hendriks 2016, and the quote is verified: $37.1bn is 40% of the total, so about $92.8bn; the NIH's $26.1bn is 28.1% of it; other funders are 2.55× the NIH.
  - The explainer says why it does not move from health research as a whole: no field count exists, and the reasons point both ways. That is a best guess with its anchor.
  - `nih_field_spend_2025` puts the FY2020 figures into 2025 prices with `@cpi.usa_2025 / @cpi.usa_2020`. These are the shared CPI facts (147.642 / 118.691 = 1.244). $667m becomes $829.7m, and `research_field_spend` is $2.90bn.
  - `share_burden_averted_per_research_year` now says where the returns-to-research check sits, as round 2 asked. The chain gives 1.346e-4 healthy years per £, against 2.319e-4 for the reference class (0.58×, "about half"). The reason given for staying below the reference class is low uptake where the burden is, plus the perinatal record. That reason is stated and anchored, so it is not a finding. Moving the judgment to the reference class (about 0.26%) would raise the result about 24%.
  - The beneficiary split is now world 33% / USA 67%. I checked it from the branch rows at the defaults: research gives 8.14 illness DALYs + 106.6 units of value ÷ 2.30 = 54.5 of 167.1 DALYs before `unmodelled_benefits_adj`, which is 32.6%. The model, scripts/beneficiary-countries.ts and the write-up agree.
  - The write-up's round 2 entry is right: 0.0101 → 0.0077, and the research share went from about half to a third. The range the builder quotes (0.0023–0.027) matches the page.

New issues from the changes: none high or medium.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | `research_dalys_per_gbp_credited` | Its explainer still says the chain gives "about the reference class's figure". At the defaults it is 0.58× (1.346e-4 against 2.319e-4). This contradicts the updated explainer of `share_burden_averted_per_research_year`. | compute at defaults | Replace "about the reference class's figure" with "about half the reference class's figure". | none |
| 2 | low | presentation | write-up, Research bullet | "the NIH's $444m … and $223m … (2020, in 2025 prices)" reads as if $444m and $223m were in 2025 prices. They are FY2020 dollars, and the model's 2025-price total is $830m. | model rows | Write "the NIH's $444m on preterm and newborn research and $223m on maternal research in 2020 (about $830m in 2025 prices)". Or use `{{row:nih_field_spend_2025}}`. | none |
| 3 | low | source | `nih_field_spend_2025` | "The NIH's budget grew about as fast as prices over 2020-2025" overstates it. The NIH's program level went from about $41.7bn (FY2020) to about $47–48bn (FY2025), roughly +14%. CPI rose 24% (the shared facts). With nominal growth in place of CPI, the field spend would be about 8% lower and the result about 3% higher. | shared CPI facts; NIH budget history (from memory, not fetched) | Change the sentence to "the NIH's budget grew somewhat less than prices over 2020-2025 (about 14% against 24%), so this may overstate its real spending slightly". Keep the CPI scaling (Convention 8). | about +3% if the NIH's nominal growth were used |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| research_non_nih_ratio | ebi.ac.uk/europepmc … EXT_ID:26892771 (Viergever & Hendriks 2016, Health Res Policy Syst) | verified | "The 10 largest funding organizations together funded research for $37.1 billion, constituting 40% of all public and philanthropic health research spending globally. The largest funder was the United States National Institutes of Health ($26.1 billion)". The quote is exact. |
| @cpi.usa_2020, @cpi.usa_2025 | facts/cpi.json (World Bank FP.CPI.TOTL; BLS CPI-U chained) | shared facts, read | 118.691 and 147.642. Reading shared facts is never a finding. |
| nih_preterm_newborn_research, nih_maternal_research | PMC8616612; nichd.nih.gov | verified in rounds 1–2 | $444m and $223m, both FY2020. Unchanged. |

## Drivers
1. `$missing_data_discount` (29% of the spread), `$discount_rate` (22%) and `$mobiliser_share` (14%): shared sliders.
2. `@next_dollar.march_of_dimes` (estimate, sourced, 5%).
3. `share_burden_averted_per_research_year` (judgment, 5%), anchored on the returns-to-research check, at 0.58× the reference class with a stated reason.
4. `edu_coverage_gain` and `edu_attribution_share_shared` (judgments, 4% each).
5. `adv_share_burden_averted` (judgment, 2%).

What would most improve the model:
- a 2025 field total from NIH RCDC ("Preterm, Low Birth Weight and Health of the Newborn", "Maternal Health"), so the CPI scaling is no longer needed;
- a measured national trend in low-dose aspirin use among at-risk pregnancies.

Re-stamped (29 Nov 2026): years brought forward reads the shared @medical_research.years_brought_forward (same 2/5/15 judgment); no value changed. Mechanical: headline unchanged, against 2ea5b831.

Re-stamped (1 Dec 2026): Reads the world maternal and preterm-birth DALYs from shared facts (death_ages.*_dalys_world_2023) instead of typing the same values. Mechanical: headline unchanged, against 624161d9.

Re-stamped (4 Dec 2026), rule double-counting-2026-12: a discount applied twice is applied once (double-counting audit, 4 Dec 2026): evidence_adj is 1 where no study measures the effect (2.12), counterfactual_adj asks only about the years counted (Convention 5), one next-dollar figure per average (2.10), evaluator credit shares re-judged without the adopters (2.24). Mechanical: headline unchanged, against the tree before the rule.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline unchanged, against the tree before the rule.
