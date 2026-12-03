# Audit: amnesty-international-charityevals, round 3
Result: 6.063e-6 daly/$ = 0.006063 years of healthy life per 1,000 dollars (range 0.001403–0.03030, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.9521 (×0.0064). Verdict: pass.
Model-sha: e13fe1bcbde85bc0f23ffcad47e2fa0c909f1db6d7b9aecfbb0acb7f05c5ddda
Rules: 0.5.1
Scope: unchanged from rounds 1 and 2 (Amnesty International Limited, consolidated, all programmes: research, campaigning, movement support less fundraising grants; cost the 2021–2023 average real spending in 2023 prices, now × `spend_window_adj`). This round is a scoped verification (skill "Rounds"): round 2's high and mediums, the changes made for them (`git diff 7d6a1e32 2a5c8d8a`), and any new high or medium those changes introduced.
Preflight: pass (one low: generated/distributions.json out of date; run `npx tsx scripts/summaries.ts`).
Previous round:
- H1 `pol_people_per_change` filed as `estimate`: **resolved**. `kind: "judgment"`, `interval: 0.9`. The explainer names the anchor (the table of named changes, our order-of-magnitude judgments except Nepal, Cameroon TPS, Lithuania and the Afghan families, whose numbers the accounts give). The range is now the product bootstrap over the weighted effect (round 2 low 4).
- M2 table incomplete: **resolved**. All ten changes round 2 listed are in the table (Peru p. 9; Cameroon TPS, Austria, CAR, Morocco p. 21; Iceland, Belgium, Ghana, Malaysia, Karnataka p. 22). So are Belgium's withdrawn protest ban (p. 7), Australia's Afghan families (p. 21) and Mongolia's school human rights education (p. 26). Kenya and Canada's employment equity are moved to "left out as commitments". I re-read PDF pp. 7–9 and 21–27 against the table. The page numbers are the PDF's, and each row's text is there. Cameroon is "approximately 21,000", and the Afghan families "over 30 … with an average of six people per family" (180 used). The arithmetic reproduces exactly from the table: n 59; mean people 179,430, median 1,500; mean people × effect 8,400; people-weighted effect 0.0468; Nepal 80.7% of the product; mean without Nepal 0.196 of the full mean. Bootstrap (20,000 resamples): people 24,300–448,000, product 1,102–21,923, and product over weighted effect 23,500–468,000, the row's range. One minor change is still out (low 1).
- M3 `pol_named_vs_all` unanchored: **resolved**. 0.31 (0.2–0.7), anchored on the table: named share 59 / `pol_changes` 423 = 0.139; 0.139 + 0.861 × 0.196 = 0.308. The label now says it scales people × effect, which is what `people_affected_per_year` × `ls_gain_per_person_year` multiplies, so the label and formula agree.
- Round 2 lows (the builder's): 4 range taken from the product bootstrap, done; 5 relief set against 2023's cost (`rel_uov / average_spend_vs_year`), done and correct, since the cost row multiplies by the same `average_spend_vs_year`; 6 write-up driver order matches the tornado, and "threefold" is gone; 7 `spend_window_adj` 0.95–1.06 (two years reproduces at 1.0595); 8 page p. 15; 9 the explainer says Nepal carries 81% and is judged at the anchor, and the source is now the DACA study; 10 France 0.02, Lithuania 0.6, Canada 0.1.

New highs or mediums from the changes: none. The result fell 0.00877 → 0.00606 (×0.69), as round 2 emulated for findings 2 and 3 together (0.00603). The relief rescaling and the window adjustment are consistent with the cost formula.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | source | outcomes-2023.md | The table leaves out one concrete practice change and doesn't list it among the left-outs. PDF p. 8: Amnesty's work with Google's Threat Analysis Group "led to security updates that protected billions of users", against a spyware campaign aimed at civil society. By the table's own rule (the people the change is about, not everyone it covers), that is the people targeted, not billions. | Accounts 2023 PDF p. 8. | Add "Google: Android security updates against a spyware campaign targeting civil society" at 1,000 people × 0.1 (the targets), or list it under the left-outs with the reason. | <1% |
| 2 | low | source | `spend_window_adj` low (0.95) | The four-year end assumes 2020's real spending at about 0.9 of 2021's ("judged: 2020's total isn't in the accounts read"). It can be sourced: the 2021 accounts' comparative column gives 2020's total. | Explainer; recomputed: 2020 at 2021's real level gives 0.970, at 0.9 of it 0.948. | Read 2020's total expenditure from the 2021 accounts' comparative column, deflate it with `@cpi.gbr_2020` (or the nearest shared CPI), and set the low to the four-year average over the three-year one. | range only |
| 3 | low | presentation | writeup "Changes branch" | "four-fifths" and "1,500" are typed from the table. They are table facts, not results, but they go stale if the table changes. | Write-up. | Keep them in step with outcomes-2023.md whenever the table changes, or drop the median. | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| outcomes-2023.md rows added this round | amnesty.org …/2024/11/FIN4087232024ENGLISH.pdf | verified | PDF p. 7 Belgium protest-ban bill withdrawn; p. 9 "Peruvian authorities suspended the use of lethal force against protesters"; p. 21 "approximately 21,000 Cameroonians", "over 30 Afghan families (with an average of six people per family)", Austria daily rates, CAR first reparations judgment, Morocco bill approved; p. 22 Iceland, Belgium strip searches, Ghana two laws, Malaysia mandatory death penalty abolished with resentencing for all, Karnataka law withdrawn; pp. 24–27 UN bullets (0 people) and Mongolia HRE |
| pol_people_per_change (Nepal quote) | same | verified (round 2) | PDF p. 20; unchanged |
| pol_effect_vs_anchor, pol_k6_irr | discovery.ucl.ac.uk/10040450/1/1-s2.0-S2468266717300476-main.pdf | verified | p. 1 abstract: "DACA-eligible individuals experienced a reduction in K6 score compared with DACA- ineligible individuals (adjusted incident risk ratio 0·78, 95% CI 0·56–0·95, p=0·020)" |
| spend_window_adj / spend_avg_3yr | 2021–2023 totals (verified round 2), facts/cpi.json | reproduced | real 2021 79,091, 2022 87,473, 2023 102,762 (£k, 2023 prices); 3-yr / 2023 0.8736; 2-yr / 3-yr 1.0595 |
| pol_implementation_adj | discovery.ucl.ac.uk …/ComplianceInTime_20210920.pdf | verified (round 2) | page now p. 15 |

## Drivers
1. `$missing_data_discount`, `$mobiliser_share`, `$win_years_counted`, `@next_dollar.amnesty_international`, `@aid_value.humanitarian_vs_cash`: shared, read correctly.
2. `pol_people_per_change` (0.0032–0.0114): a judgment anchored on the 59-change table, with its range from the table's bootstrap.
3. `pol_effect_vs_anchor` (0.0040–0.0126): a judgment, people-weighted over the same table; 81% is Nepal at the DACA anchor.
4. `pol_k6_irr`: sourced (DACA study, 95% CI), verified.
5. `pol_movement_share`, `pol_named_vs_all`: judgments; the latter is anchored on the table.

What would most improve the model: as in round 2, a sourced count of the people who received citizenship certificates under Nepal's 2023 amendment (Ministry of Home Affairs or UNHCR). That one term is four-fifths of the changes branch's people × effect.

Peers: under a tenth of the cause's median. As in rounds 1 and 2, the gap comes from the rights-advocacy credit stack (`total_adj` 0.0062, within the family's range) and a small gain per person. It is supported, so it is not a finding.

Re-stamped (29 Nov 2026): story step: people per change written as people_affected_per_year / pol_changes so the chain includes pol_named_vs_all; no value changed. Mechanical: headline unchanged, against 2a5c8d8a.

Re-stamped (2 Dec 2026), rule value-mix: Multiples of cash split by what they buy, 1 at the defaults (docs/normalization.md 2.27). Mechanical: headline unchanged, against 6b6868f4.
