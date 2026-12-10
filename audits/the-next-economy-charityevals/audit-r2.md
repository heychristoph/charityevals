# Audit: the-next-economy-charityevals, round 2
Result: 0.002526 tco2e/$ = 0.001699 years of healthy life per 1,000 dollars (range 0.000283–0.00913, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.002902 (×0.59). Verdict: pass.
Model-sha: eb9992e8fe0711c546e7c75f7c54a0cac5d5883a3946e51c360f46777df3475d
Rules: 0.16.2
Scope: unchanged from round 1. One programme, July 2019 to June 2024 (A$3,445,484), in 2024 prices. The fixes changed no cost or reach row. The only scope change is Callide C, now counted at the state's half (finding 11), which cuts Queensland's coal from 27,066,423 to 26,728,524 t.
Preflight: pass. Two low lines say generated files are out of date (run `npx tsx scripts/summaries.ts`).
Previous round: 1 resolved; 2 resolved; 3 resolved; 4 resolved. All lows were also addressed (5 to 12).

Scoped verification (round 2). The fixes touched top-5 drivers (`gld_attribution_share_shared`, `gld_p_success`, the Gladstone years), so the whole round ran on the strongest model.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| r1-1 | resolved | source | gld_attribution_share_shared | Set to 5% (1% to 15%). The explainer credits only the 2021 summit and the 2020–2022 engagement, and gives both dates: the RFP on 9 June 2022 and the roadmap on 15 November 2022. It quotes Giving Green for the hydrogen and ammonia hub, which is ruled out. pv magazine is the row's source and is in `resources`. The write-up's "What drives the result" and "Biggest uncertainties" match. | pv magazine (fetched, datePublished 2022-06-09): "Rio Tinto has issued a formal market Request for Proposals (RFP)", "an estimated 4GW of large-scale wind and solar farms", "our group climate change target of halving our emissions by the end of the decade". | none | −36% as estimated in round 1 (together with r1-2 and r1-4: 0.00239 → 0.00170) |
| r1-2 | resolved | normalization | gld_years_of_impact, gld_years_pv, gld_discounted_years | New `gld_years_of_impact = @reform_speedup.other` and `gld_years_pv = pv_annuity_due(1, $discount_rate, gld_years_of_impact)`, the same form as `years_pv`. `gld_discounted_years` now reads `gld_years_pv`. The two policy branches still read `years_pv` (climate_policy). The labels and explainers name each kind. `@reform_speedup.other` (1 to 12) is now in the tornado. | Model rows 602–704. Tornado: @reform_speedup.other 1 → 12 gives 0.000875 to 0.00287. | none | +15%, as estimated |
| r1-3 | resolved | sensitivity | gld_p_success | Kept at 15% (5% to 35%), now anchored on Dimson, Karakaş and Li (2015): 18% overall and 13% on environmental and social themes. The explainer gives reasons on both sides for 15%, between the two figures, which is within the round's fix (15% to 18% with a stated reason). | Harvard Law School Forum summary (fetched): "The success rate for engagements in our sample is 18%"; "the chance of achieving success for ES themes is lower (13% vs. 24%)"; "2,152 engagement sequences (1,252 ES-, and 900 CG-based sequences) for 613 U.S. public firms". | none | 0 |
| r1-4 | resolved | presentation | unmodelled_benefits_adj, gaps, routes | Best guess set to 0.09, and the explainer shows 3% + 4% + 3% − 1% = 9%. Gaps and routes give 0.064, 0.028 and −0.009 of the result (7/109, 3/109, 1/109). In scratch runs, with each branch's credit set to 0, the shares of the result are Gladstone 61.9%, Queensland 29.3% and the Authority 8.8%; divided by 1.09, that is 56.8%, 26.9% and 8.0% of the result. That matches the routes' 0.57, 0.27 and 0.08, and all the shares sum to 1.003. The write-up's table ("more than half", "about a quarter", "about 8%", "about 6%", "about 3%", "about −1%") matches. | Scratch copies in /tmp/tne-scratch: results 0.000647 without Gladstone, 0.001201 without Queensland, 0.001550 without the Authority. | none | −0.8%, as estimated |
| 1 | low | presentation | gld_p_success explainer; write-up | The explainer and write-up say "2,152 engagements by an investor". The study counts 2,152 engagement sequences, and its 18% is the success rate per sequence. | The summary as quoted above. | Say "2,152 engagement sequences (of 2 to 3 contacts each)". | 0 |
| 2 | low | source | gaps (public money), write-up Sources | The Authority's budget link (netzero.gov.au, which redirects to nzea.gov.au) gave an empty reply from this sandbox, and round 1 also relied on a search summary. The figure itself agrees with round 1. | `scripts/fetch.sh` gave curl error 52 for both hosts. | Add an archived copy (web.archive.org) or the Budget Paper No. 2 2024-25 page as a second link. | 0 |
| 3 | low | presentation | (charity) | `npm run check` reports that the charity has no logo in generated/logos.json. This is outside the model and not caused by the fixes. | check output: "✗ the-next-economy: no logo in generated/logos.json". | Run `npx tsx scripts/fetch-logos.ts --only the-next-economy`, and `npx tsx scripts/summaries.ts` for the preflight's two low lines. | 0 |

The fixes introduced no new high or medium. Lows 5–12 were checked. The next-dollar note now gives only forward-looking reasons. The Authority's budget is sized in the gap note and in `nze_implementation_adj`. The overlap note is reworded in the routes and in `gld_tonnes_per_year`. The smoke factor is filed as `judgment`, anchored on 0.039. Callide C is counted at half, and the fact's note shows the sum. The federal green-industry route is added as left-out, in both `routes` and `gaps`. The community-deals gap note was fixed, and the "ten days" arithmetic is shown. The write-up's "How this model was checked" section now describes round 1 correctly (no high, four mediums).

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| gld_attribution_share_shared | https://www.pv-magazine-australia.com/2022/06/09/rio-tinto-targets-large-scale-solar-as-part-of-shift-to-renewables/ | verified | RFP, 4 GW wind and solar, the group target of halving emissions, dated 9 June 2022 |
| gld_p_success | https://corpgov.law.harvard.edu/2015/10/06/active-ownership/ | verified | 18% overall; ES 13% against CG 24%; 2,152 sequences across 613 firms, 1999–2009 |
| gaps (Authority budget) | https://www.netzero.gov.au/2024-25-net-zero-economy-authority-budget-measures | unreachable | low 2 |

## Drivers
Among the model's own inputs, these drive the result (shared settings aside):
1. `gld_attribution_share_shared`, a judgment at 5% (1% to 15%): the result runs from 0.00086 to 0.00380. It is now anchored on the timeline.
2. `@next_dollar.the_next_economy`, an estimate at 51%: 0.00083 to 0.00283.
3. `@reform_speedup.other` on the Gladstone branch, a shared judgment: 0.00087 to 0.00287.
4. `gld_p_success`, a judgment at 15%: 0.00100 to 0.00310. Its reference class is Dimson, Karakaş and Li (2015).
5. `qld_attribution_share_shared`, a judgment: 0.00137 to 0.00286.

The Gladstone branch is still 62% of the result, and its credit rests on judgment. What would most improve the model is still a dated record of The Next Economy's part in Rio Tinto's decision. The result is ×0.59 of the cause's median, so no peer gap needs explaining.
