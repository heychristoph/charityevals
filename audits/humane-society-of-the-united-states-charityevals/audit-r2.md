# Audit: humane-society-of-the-united-states-charityevals, round 2
Result: 2.038 ced/$ = 2.326e-4 years of healthy life per 1,000 dollars (range 7.843e-5–8.266e-4, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 1.517e-4 (×1.53). Verdict: pass.
Model-sha: 1e517dd6146b83eec11f7c43b43a63eb2fac5ac358b5b87bfe78ef6e79cfec77
Rules: 0.5.1
Scope: unchanged from round 1 (2025 audited accounts; care, movement and 65% of the cruelest-practices line, less in-kind; cost_total $181.2m). Scoped verification of round 1's mediums and the changes made for them (`git diff 71a9eef8 6fe5404b`), no full re-audit.
Preflight: pass (no blocking line; the two generated/ lows of round 1 remain: run `npx tsx scripts/summaries.ts` before publishing).
Previous round: #1 resolved; #2 resolved; #3 resolved; #4 resolved; #5 resolved; #6 resolved.

Where the result comes from now (scratch evaluation at the defaults): owners' WELLBYs `ced_from_wellby` 1.488 of 2.038 ced/$ (73%), rabies `ced_from_uov` 0.538 (26%), all animals 0.0125 (0.6%).

| # | Previous | Status | Evidence |
|---|---|---|---|
| 1 | medium, `summary` said the campaign wins make the result | resolved | Summary now: "Most of the result is the owners helped, then the human rabies deaths ...; the animals' own days of pain are a small part." Matches the shares above. Story sentence names the rabies deaths (round-1 low #15 too). |
| 2 | medium, food path's WELLBYs not capped by days supplied | resolved | Food term is now `own_burden_gap_sd * @wellby_factors.wellbys_per_sd_year * min(own_years_burdened, food_days_per_household / days_per_year) * ...`; the vet and disaster terms keep `own_ls_gain` (= 0.33 × 2 × 0.1 = 0.066, so the cap is the same arithmetic). `food_days_per_household` has left the tornado's top 12. `food_owned_share` (0.8) added (round-1 low #8). The ASPCA food term got the same cap (its audit is another auditor's). |
| 3 | medium, grantees' owners counted nothing | resolved | `own_share_eased * grt_animals * grt_owned_share * grt_counterfactual_adj * grt_attribution_share * grt_implementation_adj` sits beside the vet term in `wellbys_people`; `grt_owned_share` 0.5 (0.3–0.8), judgment naming the $2.2m of access-to-care grants (AR p. 19). |
| 4 | medium, `owner_years_burdened` and `own_share_eased` without a reference class | resolved | Both explainers now name the Pets for Life data report as the anchor (88% unaltered when met, 69% never seen a vet: fetched, verified). `own_share_eased` 0.5 → 0.35 (0.2–0.6): most of the 178,000 services are spay/neuter, vaccination and wellness. `owner_years_burdened` keeps 0.1 (0.03–0.3) with the acute/chronic reasoning and the food cap. `us_neuter_share` 0.3 → 0.45 (0.25–0.65) on the report's 74% conversion rate (verified: "The conversion rate for the entire program to date is 74%"). No new high or medium: neutering is under 1% of the result. |
| 5 | medium, `fur_animals_per_year` unsupported | resolved | Re-sourced to Polskie Radio (PAP, citing Statistics Poland): "Exports slid from more than 10 million pelts in 2015 to about 1.8 million in 2024" and "fur farms fell from 810 in 2015 (mainly mink) to 209 in 2024" (both verified, so `fur_counterfactual_adj`'s farm count is sourced too). 2.2m (1.5–3m) adds breeders and home sales; the same article's "killing about 3 million animals annually" (Otwarte Klatki) supports the high end. |
| 6 | medium, Dogs Trust typed the shared unowned-adult pain days | resolved | dogs-trust-charityevals `neu_pain_days_adult_life` is now `@companion_animals.pain_days_unowned_adult_life` (15/50/150, positive, judgment: the same values and domain it typed). Truly unchanged: the 71a9eef8 file and the current file give the same headline 5.345e-5 and the same page range 1.737e-5–1.850e-4 (only the "model's own ranges" joint low–high moves, 4.957e-7 → 4.966e-7, because the judgment is now shared). audit-receipt matches the re-stamp in audits/dogs-trust-charityevals/audit-r5.md (f804676a…). |

Round-1 lows: #8–#16 done (food_owned_share, rabies delivery and discount, a `det_` deterrence branch with `credit: win` × `mobiliser_share`, a `never_started` row at 0, training 0.45 on the 2,500 first-timers, the in-kind explainer, `dis_animals_per_household` 3, story, charity name); #7 (next dollar on the win branches, awaiting the proposal) and #17 (generated/) left. None reopens the round.

New findings from the changes:

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | source | `own_share_eased`, `us_neuter_share`, `@companion_animals.owner_years_burdened` (source.page) | The Pets for Life quote is on printed p. 12 (PDF p. 8), not "p. 7", and the report's data run to 2016 (programme since 2012), not 2025. | Fetched humanepro.org/sites/default/files/documents/pfl-data-report.pdf. | Set `page` to "p. 12" (and "pp. 14-15" for the 74% conversion rate in `us_neuter_share`'s explainer), and add "data to 2016" to the three explainers. | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `own_share_eased`, `us_neuter_share`, `@companion_animals.owner_years_burdened` | https://humanepro.org/sites/default/files/documents/pfl-data-report.pdf | verified (page wrong, low #1) | "Of all the pets met, 88% were unaltered when met and 69% had never before seen a veterinarian"; "The conversion rate for the entire program to date is 74%" |
| `fur_animals_per_year`, `fur_counterfactual_adj` (farm count) | https://www.polskieradio.pl/395/7784/Artykul/3595152,poland-votes-to-ban-fur-farming-by-2033-with-payouts-for-early-closures | verified | 1.8 million pelts exported in 2024; 810 farms in 2015 to 209 in 2024 (Statistics Poland); about 3 million animals killed a year |
| `@companion_animals.pain_days_unowned_adult_life` (Dogs Trust) | facts/companion_animals.json | verified | 15/50/150, judgment, positive: as Dogs Trust typed it |

## Drivers
1. `$missing_data_discount` (shared slider): 4.65e-5–4.65e-4.
2. `$daly_per_wellby` (shared slider): 73% of the result is WELLBYs.
3. `@companion_animals.owner_years_burdened` (shared judgment, now anchored on Pets for Life's case mix): 1.17e-4–4.72e-4.
4. `@companion_animals.owner_burden_gap_sd` (shared judgment, Spitznagel et al. 2017): 1.14e-4–3.72e-4.
5. `rab_deaths_averted_per_dog` (judgment, Goa's programme as an upper anchor): 1.84e-4–4.17e-4.

What would most improve the model: a current Pets for Life / RAVS service mix (sick or injured against preventive visits) for `own_share_eased`, and ABC coverage and rabies incidence in the four Indian cities for `rab_deaths_averted_per_dog`. Peers: ×1.53 the cause median; nothing to fix.

Re-stamped (28 Nov 2026): Round-2 lows, wording and sources only: Pets for Life report page and data years; the US air-pollution weight's use for hens abroad explained; the cage-free emissions fact's domain set to positive; a typed 365-day row replaced by the literal. Mechanical: headline unchanged, 1 row changed, against 6fe5404b.

Re-stamped (29 Nov 2026): the model's source URL is its own page (which model is the charity's main one decides it). Mechanical: headline unchanged, against d3be6f5b.
