# Audit: wetlands-international-charityevals, round 3
Result: 9.384e-6 daly/$ = 0.009384 years of healthy life per 1,000 dollars (range 0.001832–0.04709, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.002902 (×3.2). Verdict: pass.
Model-sha: 4424467b5c0335e84c4d92609b18212f159452a03e3a7327434d5689c6703caf
Rules: 0.16.2
Scope: a scoped verification of commit 9f89478ca (fixes for round 2) against e6cdc6dc4. It covers facts/nature.json (`richness_mangrove_vs_average`), the model (the richness explainer, the summary, and `eu_ha_years`, `eu_credit` and `eu_dalys_raw`), the write-up, and WWF's two explainers and write-up, which quote the same fact (receipt: audits/wwf-charityevals/audit-r10.md). Programme scope is unchanged from round 1.
Preflight: one blocking line, `{{range}}: no plausible range`. It is the same false positive as in round 2, and I checked it: builders don't commit generated/distributions.json (scripts/merge-branch.py regenerates it), and audit-model simulated this draft's range (0.001832–0.04709). It clears when `scripts/summaries.ts` runs at merge. There are also two lows: distributions and usage are out of date. audit-model: 0 lint findings, no invariant violations.
Previous round: High 1 (the mangrove richness fact sat on a different land base) is resolved as prescribed. The fact is now 2.0 (0.8–3.5) on the 13.0 billion ha base that the tropical and temperate figures use: 147,359 km² ÷ 13.0 billion ha = 0.113%, and 69 ÷ ~30,000 = 0.23%, which gives 2.03. The note, the explainer and both models' explainers quote the new value, and the write-ups restate the shares. Medium 2 (the EU share was misstated as about 2%) is resolved. The write-up now says about 6%, as large as the freshwater areas, which matches the rows. The fixer also moved the EU branch's one-off spreading from `eu_credit` and `eu_dalys_raw` into `eu_ha_years`, so the division by `period_years` now happens once, upstream. Low 3 (the quote) is fixed: the quote is now the abstract's wording.

Checks of the fixes:
- The result went from 0.006215 to 0.009384 (+51%), with a range of 0.001832–0.04709. Both match round 2's prediction. WWF went from 0.001487 to 0.001538 (+3.4%), reproduced.
- The EU refactor leaves the result unchanged. I evaluated the round-2 model file against the current facts and got 0.009384307878 for both. `eu_intact_ha × eu_credit`, `eu_tco2e × eu_credit` and `eu_dalys_raw` are identical before and after. `eu_dalys_raw × eu_credit` (10.36 of the 160.9 total) is now the branch's real share, 6.4%, which matches the 6.4% you get by zeroing `eu_credit`.
- No other row reads `eu_ha_years`, `eu_tco2e` or `eu_intact_ha` except `tco2e_per_hectare_year`, which is for reading only. That row's EU term had been a one-off total over yearly hectares. It falls from 44.8 to 8.36 t/ha-year, now on the same yearly basis as the other branches and inside the template's 0–50 bound. This is an improvement, not a new error.
- Shares at the defaults, by zeroing each branch's credit: own restoration 43.9%, others' mangroves and the Breakthrough 38.4%, EU target 6.4%, freshwater 6.1%, mangrove protection 4.8%, peatland sites 0.2%, livelihoods 0.2%. By kind: species 95.2% (by zeroing `existence_dalys`) and carbon 4.4% (by zeroing `dalys_from_tco2e`). The summary and write-up say "about 95%", "about 4%", "two fifths" each, "about 6% each" and "about 5%". All match.
- Mangrove richness at its top end (3.5): 0.01533, which is +63%. The write-up says "about 60%". Correct.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | resources note on the Mangrove Breakthrough / others' restoration (model line 271) | The note says "About 37% of the result". At the defaults the branch is now 38.4%. | Zeroing `mbk_credit`: 0.009384 → 0.005781. | Write "About 38% of the result", or "about two fifths", as the write-up does. | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `@nature.richness_mangrove_vs_average` (Luther & Greenberg 2009) | https://academic.oup.com/bioscience/article/59/7/602/2306881 | verified (round 2) | The new quote, "48 bird, 14 reptile, 1 amphibian, and 6 mammal species endemic to mangroves", is the abstract's wording that round 2 read. |
| same (Bunting et al. 2022) | https://api.semanticscholar.org/graph/v1/paper/DOI:10.3390/rs14153657 | verified (round 2) | 147,359 km² in 2020. 14.74 Mha ÷ 13,000 Mha = 0.113%. |
| same, low-end note (Kew, State of the World's Plants 2016) | none given in the note | not fetched | About 390,000 vascular plants. This is context for the low end only, not on the result's path. |

## Drivers
- The top five are unchanged and shared: `$species_existence_value` (the reader's slider), `$missing_data_discount`, `@nature.species_share_lost_per_ha`, `$discount_rate` and `$mobiliser_share`. After them come `@nature.richness_mangrove_vs_average` (0.8–3.5 gives 0.004630–0.01533), which is now on the shared land base, and `@next_dollar.wetlands_international` (an estimate, verified in round 1).
- What would most improve the model is the same as in round 1: a matched comparison for the ecological-restoration sites (own restoration is 44% of the result), and a measured share of others' restoration that follows Wetlands International's methods.

Re-stamped (11 Dec 2026): Reads the shared EU Nature Restoration Law credit split (facts/coalition_credit.json); value unchanged. Mechanical: headline unchanged, against fc52daf2.
