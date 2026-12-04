# Audit: project-slingshot-charityevals, round 2
Result: 0.1892 ced/$ = 0.0005019 years of healthy life per 1,000 dollars (range 0.000–0.004423, 20% of draws at or below zero, as audit-model prints them: the page's); cause median 0.001173 (×0.43). Verdict: pass.
Model-sha: 5987a2ea02037f6a6aed699aa8ca487d96d3f796a41d5eae7381b1d0b07b1088
Rules: 0.8.0
Scope: unchanged from round 1. This is an idea-stage model (`theoretical`) of Slingshot's 2026–2030 plan: London drumbeats, then US cities from 2027. The charity has no full-year accounts or results yet. Round 2 is a scoped verification (skill "Rounds"): round 1's one medium, the changes made for all nine findings, and any new high or medium those changes introduced.
Preflight: pass. Its one low is the stale generated/distributions.json, the known regeneration note. audit-model reports 0 findings, and `scripts/check.ts` prints "all models valid".
Previous round: finding 1 (medium, the write-up's pig sentence) is resolved. The lows were changed as listed below. None of them reopens a round.

How each round-1 finding was checked (`git diff HEAD~1 -- models writeups facts`):

- **1 (medium): resolved.** The pigs' bullet now reads: "Even with every Your-values weight at its animal-side end, the ban's cost still outweighs the pigs' gain under Rethink Priorities' species weights; the pig branch stays a small part of the result either way." This is what round 1's scratch runs showed: with all three weights at their ends, −0.0000606 against +0.0000378. Rethink Priorities' weights are the default, so a reader trying the sliders sees what the text says. The "about ninety times" in the same bullet still holds: 0.00336 / 0.0000378 ≈ 89.
- **2: done.**
  - `side_benefits_share` is now 0.23 (0 to 0.63). Its explainer adds part (iv), sized as round 1 estimated it.
  - Three entries were added to `routes`: the switch to higher-welfare meat (catch-all, 0.026), switching to other meats (ruled out, Tonsor and Olynk) and other countries copying the ban (left out, 0.005). The first and third are also in `gaps`.
  - The write-up's route table and "What isn't modelled" carry all three.
  - The result moved from 0.0004927 to 0.0005019 (+1.9%), as round 1 predicted.
- **3: done.** The explainer now ends "the corporate campaigners are co-advocates, in the 35%". The write-up's "Other work, netted out" calls only the companies and government mobilised.
- **4: done.** The explainer defines the 3% as new-pledge equivalents, with a restatement worth about half a new pledge. The value is kept as the judgment. The write-up's ceiling paragraph says the same.
- **5: done.**
  - The quote is the page's sentence: "Most of the Project's money comes from the Karuna Foundation, and Coefficient Giving, both headquartered in the United States." I re-fetched the page and verified it.
  - "rich American vegans" and "ministers" are gone from the row, `routes`, `gaps` and the write-up.
  - The new wording, that industry and farm groups call its US foundation funding "dark money", is on the page in two places: fish farmers' fears about "dark money" being funnelled from abroad, and the industry statement's "overseas 'dark money' funding campaigns".
- **6: done.** The page is now "8".
- **7: done.**
  - The USDA NASS 2025 summary is in a note on `brl_us_pressed_broilers`, with the URL and the "9.40 billion" quote verified in round 1.
  - Defra's poultry statistics are a note on `brl_uk_broilers_per_year`.
- **8: done.**
  - The story reads "would help bring … chickens a year under welfare pledges".
  - The ceiling says "3% of the chicken sold by the companies pressed in the UK and the US cities, about half of them in each; the UK part is under 1%". That matches the rows: 2.75e8 UK + 2.8e8 US, × 0.03.
- **9: done.** `pig_counterfactual_adj` has `single_event: true`, with `domain: share`, as on `pig_p_ban`.

The write-up's "How this model was checked" records round 1 accurately. No stale wording was found: I searched the model and write-up for "rich American", "ministers", "raised under", "1.5%" and "mobilised". Neither the summary nor the write-up compares with peers or a median.

New with these changes: no high or medium.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | `routes[]` "Other countries copy the UK ban on CO2 stunning of pigs" | The route has `sign: "good"`, but its note, its `gaps` entry and the write-up all say it would add more cost than gain at the site's values. As counted, its sign is a harm. | Route note: "at the site's values it would add more cost than the pigs' gain, as the UK ban does"; round 1's pig-branch figures (−0.00336 cost against +0.0000378 gain). | Set the route's `sign` to `"harm"`, and keep the note's explanation that the pigs' side is a gain. | none (left out) |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| side_harms_share | https://www.fishfarmingexpert.com/ms-food-project-slingshot-salmon-scotland/the-us-money-behind-a-vegan-attack-on-scottish-salmon-farming/2192722 | verified | Re-fetched 2026-12-04. The new quote is word for word on the page; "dark money" appears twice (fish farmers; the industry statement). |
| brl_us_pressed_broilers (note) | https://esmis.nal.usda.gov/sites/default/release-files/795885/plva0426.txt | verified (round 1) | "The total number of broilers produced in 2025 was 9.40 billion". |
| @sad_factors.sads_per_pig_co2_stunning_replaced_2026 (page) | https://files.smartsurvey.io/3/0/K8FEN8OI/Consultation_on_phasing_out_carbon_dioxide_stunning_of_pigs.pdf | verified (round 1) | The passage is on page 8; the fact now says 8. |

No other source changed.

## Drivers
The drivers are unchanged from round 1.
1. `$missing_data_discount` (shared): 0.0001–0.0010.
2. `diet_changer_share` (judgment, anchored on Green, Smith and Mathur 2025): 0.00018–0.0016.
3. `diet_meals_per_changer` (judgment, same anchor): 0.00022–0.0012.
4. `@welfare_ranges.fish_vs_chicken` (shared).
5. `$daly_per_sad` (shared).

The round's only value change, `side_benefits_share` 0.20 → 0.23, is outside the top 12. What would most improve the model is unchanged: Slingshot's analysis of London supermarket sales against the rest of the UK, then a repeat of the awareness survey after the US launch. Once its 2026 Form 990 and those data exist, a build-cea model of its actual work should replace this idea model.

Re-stamped (4 Dec 2026): Round 2's low fixed: the route 'Other countries copy the UK ban' is marked harm (left out, no value change). Mechanical: headline unchanged, against daf8da4d.
