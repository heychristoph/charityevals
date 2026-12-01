# Audit: march-of-dimes-charityevals-research, round 2
Result: 1.010e-5 daly/$ = 0.01010 years of healthy life per 1,000 dollars (range 0.002915–0.03535, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.9356 (×0.0108). Verdict: fix needed (no open high; one open medium: a round passes only with no open high or medium).
Model-sha: 4c27454410f968b01a0953ce46cc2f4b22ff49844b3a32ebad4cb41787496741
Rules: 0.5.1
Scope: unchanged from round 1 (the research share of research and medical support plus public and professional education, 2025, overhead 1.33).
Preflight: pass (preflight-research-r2.txt: two lows, generated/ out of date). audit-model: two medium lints, far-below (×0.0108) and spread (1037× on own ranges), both traced in round 1 and unchanged in cause. `scripts/story.ts --check`: the story holds. The write-up `writeups/march-of-dimes-charityevals-research.md` is new and live (`{{result}}` and row placeholders). It makes no comparison with peers.
Previous round:
- High 1 (preterm lifelong illness undiscounted): **resolved**. `preterm_yld_pv_world` and `preterm_yld_pv_usa` discount the preterm part of `research_yld_share` and `usa_yld_share` by WHO GHE 2023 age shares (new facts in facts/death_ages.json, verified for the US against the API) at `$discount_rate` to band midpoints (0.449 world, 0.371 US). The proposal is at .claude/skills/build-cea/templates/proposals/2026-11-28-lifelong-sequelae-discount.md. The sister model reads the same rows.
- Medium 2 (research judgment anchored on another model): **resolved**. The cancer-research comparison is gone. The anchor is the Glover et al. returns-to-research check the chain computes.
- Medium 3 (field funding denominator): **partly resolved**. NIH maternal research ($223m, NICHD, verified) is added to the $444m, and other funders are a ranged multiple. But the multiple's stated anchor is contradicted by the published count: finding 1.
- Medium 4 (aspirin stillbirths): **resolved**. `edu_stillbirths` uses `@united_states.stillbirths_2023` (UN IGME, verified) × `@united_states.aspirin_perinatal_death_rrr` (RR 0.79, shared), valued at `@givewell_shared.uov_per_stillbirth` × `$life_value_multiplier`. Research stillbirths stay in `unmodelled_benefits_adj` with one line on why (the fix allowed either).
- Medium 5 (aspirin yearly rise without a reference class): **resolved**. 3 points (1–6) is anchored on the implied rise from the 2014 recommendation to Singh's 39% (about 6 a year, the upper end, slowing). The explainer also cites Mogos et al. 2026, J Womens Health 35(3):290–298 (PMID 41457654, found: national inpatient sample 2016–2021, "LDA use increased across all groups … but remained lower among moderate-risk women"), whose abstract matches the explainer. It has no link in the row (a low for the builder).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | source | `research_non_nih_ratio` (sets `research_field_spend`, the denominator of `research_attribution_share_shared`) | The 1.25 best guess rests on "the NIH is … about half of all public and philanthropic health research money worldwide by most counts". The main published count says about 28%: Viergever & Hendriks 2016 put the NIH at $26.1bn, with the 10 largest funders at $37.1bn = 40% of all public and philanthropic health research spending (so about $93bn in all). That implies about 2.5× the NIH from others overall, double the best guess. The field may lean more on the NIH than health research as a whole, but the explainer gives no field-specific reason for 1.25. Also, both NIH figures are FY2020 against March of Dimes' 2025 spending. | Viergever RF, Hendriks TC (2016), Health Research Policy and Systems, "The 10 largest public and philanthropic funders of health research in the world" (Europe PMC 26892771, abstract fetched). Bremer et al. 2021 and NICHD both give FY2020. | Replace the anchor with Viergever & Hendriks (NIH ≈ 28% of the world's public and philanthropic health research, so others ≈ 2.5× the NIH) and set the best guess from it, adjusted only for a stated field-specific reason (for example 2, 1–3.5, if pregnancy research is judged more NIH-heavy than health research overall). Bring the NIH figures to 2025: RCDC FY2024 or FY2025 categories "Preterm, Low Birth Weight and Health of the Newborn" and "Maternal Health" from report.nih.gov (reachable from this session, but the table loads by script), or scale FY2020 by `@cpi`. Say in `share_burden_averted_per_research_year` whether the returns-to-research check still sits at the reference class after the change. | ratio 2.55: 0.0101 → 0.00831 (−18%); ratio 2: −12% (scratch variants, other inputs held) |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| nih_maternal_research | nichd.nih.gov/health/topics/maternal-mortality/accelerating-research | verified | "In the past year, with base funding of $223 million, NIH has worked …"; the footnote says "FY 2020 funding amounts are estimates" |
| nih_preterm_newborn_research | PMC8616612 (Bremer et al. 2021) | verified in round 1 | $444m, FY2020 |
| research_non_nih_ratio (anchor) | Europe PMC 26892771 (Viergever & Hendriks 2016) | mismatch | Finding 1 |
| @united_states.stillbirths_2023 | sdmx.data.unicef.org CME USA | verified | 9,830 (9,122–10,583), 2023 |
| @death_ages.preterm_yld_share_*_usa | WHO GHE API, cause 500, USA, 2023 | verified | Bands sum the right WHO age groups; total YLD 464,573. The world shares were not re-fetched; they sum to 1 and give PV 0.449, near round 1's 0.466. |
| edu_coverage_gain (Mogos et al. 2026) | Europe PMC 41457654 | verified (no URL in the row) | The abstract supports "rising in every risk group 2016–2021, still low among moderate-risk" |
| @united_states.aspirin_covered_burden_share, aspirin_preterm_maternal_rrr, aspirin_perinatal_death_rrr | Wheeler 2022; USPSTF 2021 | verified (round 1 quotes, same text) | 85.7% eligible; RR 0.80; RR 0.79 |

## Drivers
1. `$missing_data_discount` and `$mobiliser_share` (shared sliders).
2. `share_burden_averted_per_research_year` (judgment, 0.15%), anchored on the returns-to-research check.
3. `$discount_rate` (shared). It now drives the result because the preterm illness is discounted over survivors' lives, as it should.
4. `@next_dollar.march_of_dimes` (estimate, sourced).
5. `years_brought_forward` (judgment). Then `edu_coverage_gain` and `edu_attribution_share_shared`.

What would most improve the model: a 2025 field total from NIH RCDC plus a sourced non-NIH share (finding 1), and a measured national trend in low-dose aspirin use among at-risk pregnancies.
