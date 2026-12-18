# Audit: insect-farming-eu-feed-rules-charityevals, round 2
Result: 8.226 ced/$ = 0.04867 years of healthy life per 1,000 dollars (range 0.000–0.6947, 24% of draws at or below zero, as audit-model prints them: the page's); cause median 0.001792 (×27.2). Verdict: pass.
Model-sha: 66650973d6ec58d22c2ab975ca68753c94c5974ac77ec0968993d4e8875e667a
Rules: 0.19.12
Scope: unchanged from round 1. This is an idea model (theoretical, no accounts) with two asks, the EU feed ban kept and new insect farms kept out of the 2028–2034 national plans, as two branches over the shared five-year budget. This round is a scoped verification: round 1's three mediums, the changes made for them, and anything new those changes introduced.
Preflight: pass. Two lows, both waived as in round 1. (1) `simulation @welfare_ranges.black_soldier_fly_vs_chicken` is a shared fact spanning Rethink Priorities' percentiles, not a year, a remainder or a near-zero net. (2) `generated` is the repo-wide stale-distributions line.
Previous round:
- #1 (medium, `cap_public_eur_per_year`): **resolved**. Details under "Verification of round 1's mediums" below.
- #2 (medium, story count "a year"): **resolved**.
- #3 (medium, judgments with no reference class): **resolved**.
- Lows #4, #5, #7 and #9 were fixed, and #6 was partly fixed (best 70 kt → 60 kt, still unverified). #8 was not fixed: the register pages give no data. Lows don't re-open a round.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | `story.sentence`, `story.steps[1]` | The bold count now multiplies each branch's units by its chances and discounted years, the same products as `feed_downstream_value` and `cap_downstream_value`, so round 1's mix of a yearly flow and a plant-life total is gone. One wording problem is left. The money branch's term holds the larvae the unbuilt plants would farm over their whole working lives (`cap_plant_years_discounted`, about 10 years). Those lives run past "the years a win counts" (at most 7). So "kept from being farmed over the years a win counts" slightly misdescribes that term. | `cap_wet_tonnes_per_year` × `cap_plant_years_discounted`; `cap_discounted_years` = `min(years_of_impact, cap_budget_years)` | In the sentence, write "...from being farmed: those a cheaper feed would add over the years a win counts, and those the plants not built would farm over their lives...". Or keep the sentence and add "(the plants' whole lives for the money ask)". | 0 |
| 2 | low | source | `eu_wet_larvae_tonnes_per_year` | The AgFunder News page still returns HTTP 403 to this audit too, so the 70 kt end stays unverified. The new best guess of 60 kt sits between the verified 47 kt and the unverified 70 kt, as round 1 proposed when the page couldn't be read. That is enough. | `scripts/fetch.sh` → 403 | Quote the sentence from an archived copy (web.archive.org) when one can be fetched, or from Innovafeed's own press release on the round. | ±10% |

No new high or medium.

## Verification of round 1's mediums

**#1 `cap_public_eur_per_year`: resolved.** I fetched the report and checked each figure the explainer uses against it:
- Productive investment is €31.4M and "flows through two main channels: the recovery plans (€14.7 million) and the European Innovation Council (€14.5 million)" (p. 52, verbatim).
- The rest is 31.4 − 14.7 − 14.5 = €2.2M.
- The Just Transition Fund's €7.5M for Syklus near Emmen is on pp. 18 and 49–50. The report files it under bio-waste valorisation (it is "38% of bio-waste valorisation"), so adding it next to productive investment doesn't count it twice. That it may never have been paid out is on p. 54.
- The instrument totals on p. 6 are there (€18.1M recovery plans; €7.6M LIFE; €3.4M CAP).

The arithmetic holds: (2.2 + 7.5) ÷ 3.83 years ≈ €2.5M a year. Adding the recovery plans gives (2.2 + 7.5 + 14.7) ÷ 3.83 ≈ €6.4M a year. The best guess of €4M is the geometric middle of the two, and the low of €0.5M (≈ 2.2 ÷ 3.83) is the plan funds' productive investment alone. The European Innovation Council's and LIFE's money is now outside the ask, with its own `gaps` entry. "Not opened" is gone. Effect: €8M → €4M, about −17%, as round 1 estimated.

**#2 story: resolved.** The bold count is no longer "a year". It equals the products used in the result chain (see low #1 for the one wording problem left). The reading row `units_affected_per_year` now says plainly that it adds two different kinds of count, for reading only. The write-up has no per-year larvae count.

**#3 reference classes: resolved.** I checked each anchor:
- **The 2021 loss.** Eurogroup for Animals' statement of 20 August 2021 is there: "On 17 August 2021, the European Commission adopted the decision to amend the feed ban regulation, allowing insect-derived protein in pig and poultry feed", and it links to the group's earlier feedback against it.
- **Dür, Bernhagen and Marshall 2015.** The abstract on OpenAlex has the quote verbatim. The explainer reads it correctly: an implementing act is the "role of the European Parliament is restricted" exception, which favours business.
- **Facts the model reads.** The shared facts it names exist: `democracy.lobbied_issue_change_rate` (0.4) and `farm_animal_laws.us_preemption_opposition_risk_cut` (0.17).
- **`feed_p_success`.** It now sits below that sixth, at 0.10 (0.02–0.30). The explainer says the status-quo advantage is already in `feed_lift_chance_without` and isn't counted again.
- **`cap_p_success`.** It is derived openly (0.4 × ½ × ½ = 0.10).
- **`cap_extra_investment_per_grant_dollar`.** Two sources back it. The report's InsectERA figures are there: €43.0M of planned investment "including €28.7 million in incentives" (p. 46), about 1.5. The Criscuolo et al. 2019 abstract has the quote verbatim ("This effect exists solely for small firms…"). 1.5 × ⅔ = 1.0. A caveat that changes nothing: InsectERA's €43.0M covers a consortium that includes research centres, not plants alone. The range of 0.3–2.5 covers it.

**The changes for the lows introduced nothing new.**
- `cap_discounted_years` = `pv_annuity_due(1, r, min(years_of_impact, cap_budget_years))` keeps rule 2.9's shorter draws and only cuts years past 2034. `cap_budget_years` = 7 is a calendar span with no range, and its source quote is on the Commission's page ("…new financial framework for the 2028-2034 period").
- The new shared fact `insect_farming.dying_larva_share_of_rearing_lived` (0.5, 0.25–0.75, judgment) is read by both insect models. insect-farming-lmics-charityevals gives 0.03882 both at HEAD and now, so its result is unchanged.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `cap_public_eur_per_year`, `cap_extra_investment_per_grant_dollar`, `cap_p_success` | https://www.eurogroupforanimals.org/files/eurogroupforanimals/2026-11/2026_11_efa_ObSAF_62.6_million_insect_farming_report1.pdf | verified | pp. 6, 18, 46, 49–50, 52, 54 as quoted; Emmen money counted under bio-waste valorisation |
| `cap_extra_investment_per_grant_dollar` | https://www.aeaweb.org/articles?id=10.1257/aer.20160034 | verified | abstract quote verbatim |
| `feed_p_success`, `cap_p_success` | https://doi.org/10.1177/0010414014565890 (abstract via api.openalex.org) | verified | quote verbatim |
| `feed_p_success` | https://www.eurogroupforanimals.org/news/eurogroup-animals-condemns-authorisation-insect-protein-pig-and-poultry-feed | verified | 20 August 2021; decision of 17 August 2021 |
| `cap_budget_years`, `cap_p_success` | https://agriculture.ec.europa.eu/common-agricultural-policy/cap-post-2027-next-eu-budget_en | verified | "…2028-2034 period"; "EU countries will need to submit a draft national Plan…" |
| `feed_lift_chance_without`, `feed_p_success` (facts) | facts/democracy.json `lobbied_issue_change_rate`; facts/farm_animal_laws.json `us_preemption_opposition_risk_cut` | read | 0.4 and 0.17, as the explainers say |
| `eu_wet_larvae_tonnes_per_year` | https://agfundernews.com/innovafeed-raises-59m-scales-production-cuts-rd-headcount-as-insect-ag-hits-industrialization-phase | unreachable (403) | low #2 |

## Drivers
1. `@welfare_ranges.black_soldier_fly_vs_chicken`: a shared estimate (×0.03 to ×15).
2. `@sad_factors.sads_per_farmed_bsf_larva`: a shared judgment.
3. `mobiliser_share`, `daly_per_sad`, `missing_data_discount`: shared sliders.
4. `feed_share_production_added_if_lifted`: the model's largest own judgment, anchored on cost models (0.020–0.18 at its ends).
5. `feed_p_success`: a judgment, now with a reference class (the 2021 loss, Dür et al. 2015, the site's opposition-share fact); 0.022–0.12 at its ends.

The result is still ×27 the cause's median. Round 1 traced that to reach (about 10¹¹ larvae a year in the EU), each step sourced or a ranged judgment; it stays out of the summary and the write-up. The model would gain most from a verified EU production figure. After that, the open questions are the shared insect figures.

Re-stamped (18 Dec 2026): The story sentence now says the money ask counts the larvae the plants not built would farm over their working lives (round 2, low 1); wording only. Mechanical: headline unchanged, against the round-2 version (uncommitted, Model-sha 533fb07c).
