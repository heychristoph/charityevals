# Audit: durrell-charityevals, round 2
Result: 4.935e-6 daly/$ = 0.00494 years of healthy life per 1,000 dollars (range 0.00126–0.0220, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.00203 (×2.43). Verdict: pass.
Model-sha: 814eb9e7c2672f384ed51adf47799d1b73884e14ba1026cc2c7c5b1320ac3389
Rules: 0.19.2
Scope: unchanged from round 1 (all four charitable activities, 2021–2025 average in 2025 pounds), with the zoo now net of what visitors pay (`zoo_visit_paid_share` 15.9% of the year's cost, in `cost_total`; netting fees in `cost_total` has precedents: `netted_fees`, `clinic_fees`).
Preflight: pass (one low "generated" line: the simulation summary isn't regenerated). audit-model: no finding; `npm run check` shows no failure for this model.
Previous round: 1 resolved; 2 resolved; 3 resolved; 4 resolved; 5 resolved; 6 resolved; 7 resolved.

Scoped verification (round-1 highs and mediums and the changes made for them; the fixes touched the top drivers, so this round ran on the strongest model):

1. **Baseline (high): resolved.** The six reptiles (Bojer's skink stays at CR, its own category), the three birds and the pygmy hog are read at `sp_chance_cr`. Each downlisted species' share is capped at `max(0, min(r, 1 − sp_chance_<now>/sp_chance_cr))` in `mau_reptile_species_raw`, `mau_bird_species_raw` and `ind_species_raw`. The counterfactual is verified on Durrell's summary of Young et al. (below). The proposal's owner question 2 says the model uses it.
2. **Years (high): resolved.** `sp_programme_years` is replaced by five per-programme rows at the values round 1 proposed, each naming the age and the upkeep. `mau_reptile_dependent_share` (0.8, 0.5–1, anchored on Young et al. and the MWF's 43 invasion events) takes the horizon factor off that part (`mau_species_lasting`). `sp_later_share` is algebraically the old `sp_later_credit` when nothing is dependent (species × H × [1 + (1−c)/c × y/(100H)] = species × [H + (1−c)/c × y/100]), and it counts the 100-year change for the dependent part. The explainers say the years pay for the whole gain the numerator counts. The species kept moved 0.0443 → 0.0446 a year, consistent with round 1's combined estimate.
3. **Funging (high): resolved.** `leverage_funging_adj` = 1 (formula). Its source is the reserves quote, verified in round 1.
4. **Zoo visits (medium): resolved.** `zoo_visit_income_gbp` is observed at 2,263,000, verified in round 1 (Note 5). It is netted in `cost_total` rather than in `total_expenses`, so `overhead_ratio` stays inside the lint bound. The effect matches round 1's fix: cost $16.8M → $14.2M.
5. **Double cut (medium): resolved.** `mau_reptile_risk_removed` and `mad_pochard_risk_removed` are 0.75 (0.45–0.9), each naming its one cause. Catastrophes and site loss are now only in `mau_success` and `mad_success`, whose explainers say so.
6. **Palm variety (medium): resolved.** `mau_plant_taxon_share` is 0.25 (0.1–0.5) × the palm term, and the label names the variety.
7. **Credit share (medium): resolved.** The share is now built up by programme on staff and roles (Mauritius 30%, Madagascar 45%, Caribbean 35%, India 35%), weighted by species-equivalents to 0.358 ≈ 35%. Its range is kept. The MWF report's "around 110 … staff" is verified. The budgets round 1 named turn out to be unpublished: the MWF 2025 report has no accounts (checked: no expenditure or income figures), so a role-based anchor is the best guess available. The explainer now says the zoo's breeding of the named species is in Durrell's resources.

New in the changes: no high or medium. The birds' and tamarin's terms divide by `attribution_share_shared` to carry Durrell's own share once. In every draw this cancels exactly against the adjustments' credit step, so it is correct and the credit applies once.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | sensitivity | `ind_hog_risk_removed` (0.6, 0.35–0.85) | The best guess sits above its own cap (1 − sp_chance_en/sp_chance_cr, 0.5 at best guesses), so `ind_species_raw` reads 0.5 in most draws. The row's range above 0.5 does nothing, and the stated 0.6 is not what the model uses. | `ind_species_raw` formula; the explainer says "mostly at that bound". | Judge the share at or below the cap: 0.5 (0.3–0.5 + the cap's own spread), or state in the label that the cap binds. | about 0 |
| 2 | low | normalization | `zoo_visit_paid_share` | The 2025 ratio (visit income over the 2025 cost) is applied to the 2021–2025 average. The zoo's paying visits in 2021 (after COVID closures) were likely a smaller share. | AR 2021 Note 5 (not read this round). | Either average the five years' visit income over the five years' cost (Notes 5 of the 2021, 2023 and 2025 reports), or say in the explainer that 2025's share stands for the average. | a few % at most |
| 3 | low | presentation | write-up, "How this model was checked" | "A second, scoped audit round checks these fixes" is stale after this round. | writeups/durrell-charityevals.md line 114. | Say the round-2 scoped audit found every round-1 high and medium resolved, and that no new high or medium was found. | 0 |
| 4 | low | presentation | generated/ | The simulation summary isn't regenerated (preflight low line). | Preflight. | Regenerated on merge (`npx tsx scripts/summaries.ts`). | 0 |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| mau_reptile_risk_removed, mau_bird_risk_removed (the CR baseline for nine Mauritian species) | durrell.org/news/nine-mauritian-species-likely-extinct-without-conservation-intervention/ | verified | "Without conservation intervention, nine of the species assessed would likely have gone extinct by now. The exception, Bojer’s skink, is expected to have survived in only a single, tiny, and very isolated population." |
| mau_reptile_dependent_share | same; MWF Annual Report 2025 | verified | "In as little as a decade, the Round Island boa and orange-tailed skink could disappear completely."; MWF: "detected 43 animal invasion events on 11 islets by 16 non-native species" |
| attribution_share_shared, mau_bird_credit | mauritian-wildlife.org …/MWF_Annual Report_2025_Full_vF.pdf | verified | "MWF employs around 110 Mauritian and Rodriguan staff"; "2,609 reptiles from seven species released"; "repatriated to Mauritius from Jersey Zoo (Durrell)"; "technical assistance from the Durrell Wildlife Conservation Trust - Jersey Zoo". No accounts in the report. |
| zoo_visit_income_gbp, leverage_funging_adj (source) | durrell.org …/dwct-annual-report-2025.pdf | verified in round 1 | Note 5 p. 46; p. 21 reserves quote |

## Drivers
1. `$species_existence_value`: the reader's slider, one for one.
2. `$missing_data_discount`: shared slider; thin is right.
3. `@nature.extinction_chance_100y_cr`: a shared estimate. It now drives more, because ten species are read at CR (counterfactual verified).
4. `@next_dollar.durrell`: an estimate, sourced (0.765).
5. `attribution_share_shared`: a judgment anchored by programme on roles and staff; no budgets are published.

Next come `counterfactual_adj` (judgment, anchored on programmes Durrell began alone) and the lasting factor. `mau_programme_years` has dropped to 10th (0.0042–0.0057). The model's own joint low–high is 0.00023–0.039. The most useful improvement would be a published budget split by programme for the credit share, if Durrell's field spending by country is ever disclosed.

Peers: ×2.43 the cause median, well inside the band. Sanity check: 0.0049 healthy years per $1,000 (0.0013–0.022), no draws at or below zero. The +40% since round 1 is traced to its parts: funging +11%, zoo netting +19%, the unmodelled-effects share 1.12 → 1.17 (+4.5%), and the species count about level. Nothing on the page is untraced.

Re-stamped (12 Dec 2026): Codex review on PR 142: Durrell's extinction chances capped at 1 ÷ the lasting factor (rule 2.28; best guess unchanged). Mechanical: headline unchanged, 4 rows changed, against 6230526a.
