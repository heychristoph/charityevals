# Audit: animal-equality-charityevals-policy, round 2
Result: -0.2192 ced/$ = -0.001297 years of healthy life per 1,000 dollars (range -0.003896–2.157e-4, 83% of draws at or below zero); cause median 0.001145 (the result is below zero, so a ratio does not apply). Verdict: pass.
Model-sha: d915aa55591b0ff9ec3abdf2b6c23b9868f4f632ff4b300ce3e21e1669d74abc
Rules: 0.15.3
Scope: unchanged from round 1. The cost is the policy share, 26% of $7,906,943, × overhead 1.216 = $2.50M. It matches the `policy` line ($2,055,805).
Preflight: passes (no blocking line). Low: simulation out of date.
Previous round:
- #1 medium (the catch-all scaled the in-ovo cost): **resolved**. `compliance_uov = ukban_compliance_uov * (1 + unmodelled_benefits_adj) + ovo_compliance_uov`, and the explainer says why. The catch-all still scales the in-ovo *gain*, so the other laws sized from it carry no cost. That gap is under 0.2% of the result. At England's ratio of cost to gain (5.3 uov of cost against about 46,000 SADs), 15% of the in-ovo gain (about 2,800 SADs) would cost about 0.3 uov, against a net of about −360 uov.
- #2 medium (Italy's cage-transition fund route): **resolved**. It is listed in `routes` and `gaps` as a catch-all with a share and a reason, and named in `unmodelled_benefits_adj`'s explainer. I checked the reason against the source: Humane World Italia's press release of 7 January 2026 says "all'Art. 1 co. 875, viene istituito il Fondo per la transizione verso sistemi di allevamento senza gabbie … 500.000 euro per il 2026 e 1 milione annuo a partire dal 2027", with Animal Equality Italia one of 22 coalition members. At €1M a year and tens of euros per hen place, AE's 1/22 share of a public-money-netted gain is well under 1% of the modelled gain. A catch-all is right.
- #3 medium (in-ovo cost €2.2, 2024 euros, no CPI step): **resolved, conversion checked**. The fact is now `judgment`, best 2.2 (1.2–3.5), labelled "(2024 euros)", anchored on Van Horne's series. €3.10 in 2024 falling about 6% a year gives 3.10 × 0.94^3.5–0.94^9 ≈ €2.5–1.8 over mid-2027 to 2033, an average of about €2.2. `ovo_compliance_uov` now reads `@in_ovo_sexing_cost_per_male_eur * @fx.usd_per_eur_2024` with no `@cpi` step. That is right: 2024 euros at the 2024 average rate (1.0823) are 2024 dollars, the year the rest of the cost step is in (`cage_free_cost_per_hen_year_eur * @fx.usd_per_eur_2025 * @cpi.usa_2024 / @cpi.usa_2025` reaches the same year from 2025 prices, and `eu_payer_consumption` reads `@united_kingdom.consumption_per_person_2024`). A CPI step would have counted the year twice. The cost per male is €2.2 × 1.0823 = $2.38 (2024), against $2.85 before.

Sign and size (asked). The result is still negative and about a fifth smaller: −0.001649 → −0.001297 (+21%). Round 1's two medium fixes predicted −0.001218. The lows add the rest: chicks 32M instead of 30M (−6.7%), England's side effects (−1.6%), cost +1.4%. At the defaults the Italian branch's cost is −379.5 uov against a gain of 18,442 SADs. England's branch nets 53,825 SADs × (1 − 0.14) against −5.3 uov. The in-ovo cost is still the largest term and decides the sign. Of the draws, 83% are at or below zero. With every shared figure at its best and the model's own ranges at their ends, the result runs from −0.005113 to +1.3e-5. In round 1 that top end was negative. It now just crosses zero, because the catch-all's top (0.4) no longer scales the in-ovo cost (finding 1). With the shared weights at their defaults the top is +5.2e-4. The negative result is right under the site's rules, and its size is roughly right.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | writeup "How this model was checked" | "Every combination of the model's own ranges stays below zero" was true in round 1. Now the top combination is +1.3e-5 (finding #1's fix). | audit-model: own joint low–high −0.005113 – 1.341e-5. | Say "almost every combination of the model's own ranges stays below zero". | none |
| 2 | low | presentation | `source.url` | The URL is https://charityevals.org/animal-equality, but this model's page is /animal-equality/animal-equality-charityevals-policy. `src/lib/own-source-url.test.ts` fails. This predates round 1. | vitest "a model's own source is its page". | Set `source.url` to "https://charityevals.org/animal-equality/animal-equality-charityevals-policy". | none |
| 3 | low | presentation | src/engine/mobiliser-share.test.ts `NET_HARM` | The model is below zero at every mobiliser share and shrinks toward zero with it (both gain and cost read the same credit). `mobiliser-share.test.ts` "a result that isn't net harm never rises as the share falls" lists it as failing. This predates round 1 (the model was negative then too). | vitest: received ["animal-equality-charityevals-policy"]. | Add "animal-equality-charityevals-policy" to `NET_HARM`, with a line in its comment: Italy's in-ovo sexing cost, paid by egg buyers, outweighs the chicks' gain at the defaults. | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| unmodelled_benefits_adj (Italy's fund) | https://www.humaneworld.org/it/news/animale-attivisti-benvenuto-cage-free-fondo | verified | Art. 1 co. 875; €500,000 for 2026, €1M a year from 2027; 22 coalition members, Animal Equality Italia among them. |
| @compliance_costs.in_ovo_sexing_cost_per_male_eur | https://www.thepoultrysite.com/articles/iec-2024-in-ovo-sexing-technology-economics-show-improvement | verified in round 1; the projection is checked above | €3.10 (2024), €3.50 (2022), €4.00+ (early). |
| @fx.usd_per_eur_2024 | facts/fx.json | checked | 1.0823, IRS yearly average. |
| ovo_chicks | Il Fatto Alimentare; AE 2025 report | verified | "30 milioni"; "sparing 34 million chicks every year". The range 28–35M (best 32M) spans both. |

## Drivers
1. `mobiliser_share`, `missing_data_discount`, `@reform_speedup.animal_laws`: shared. They scale the net negative.
2. `ovo_year_share` (0.2) and `ovo_campaign_share` (0.6): judgments with anchors.
3. `@compliance_costs.in_ovo_sexing_cost_per_male_eur` (€2.2): a judgment on a sourced trend.
4. `@next_dollar.animal_equality`: sourced.
5. `@public_funds.compliance_cost_payer_multiple`: shared.

Sanity check: a donor would find a negative result for a celebrated win odd. The write-up explains that the cost per male chick outweighs minutes of suffering at the site's weights. That remains the right explanation.

Re-stamped (10 Dec 2026): source.url set to the model's own page; no value change. Mechanical: headline unchanged, against b7e87ae6.
