# Audit: broiler-breeder-hunger-charityevals, round 2
Result: 11.78 ced/$ = 0.06972 years of healthy life per 1,000 dollars (range 0.000–2.130, 74% of draws at or below zero, as audit-model prints them: the page's); cause median 0.001792 (×38.91). Verdict: pass.
Model-sha: d08526d2359e7a2fa11a5d1950bbf015032a47ec897be1d7b33a556dae575287
Rules: 0.19.12
Scope: Scoped verification of round 1's 4 highs and 4 mediums, the changes made for them, and any new high or medium those changes introduced. The rows added or rebuilt are checked as closely as in a first audit:
- offspring rows: offspring_suffering_change, offspring_welfare_side_effect, broiler_life_sads_2026;
- fewer-hens rows: chicks_per_hen_change, hens_not_placed_share, fewer_hens_side_effect, breeder_hen_life_days;
- cheaper-chicken rows: hatching_egg_cost_share, extra_feed_cost_share, offspring_performance_gain, broiler_cost_change, farm_cost_share_of_price, chicken_demand_elasticity, extra_broilers_per_hen, cheaper_chicken_side_effect, chicken_never_started_good.

Also checked: the four new or changed sad_factors facts and the two new lives facts; the write-up; the idea-list row; and breeding-for-welfare-charityevals' switch to the two shared facts. The programme is unchanged from round 1: an idea model with three routes (producers' own targets, a guide revision, an EU rule), and the dollar is one of the new charity's first five years (cost_total ≈ $1.79M).
Preflight: pass, with no blocking lines. One low: the simulation is out of date (L6).
Previous round: #1 resolved; #2 resolved; #3 resolved; #4 resolved; #5 resolved; #6 resolved; #7 resolved as far as the evidence allows (now low); #8 resolved.

## Round 1's highs and mediums

**#1 (high, credit cut twice): resolved.**
- attribution_share_shared is 0.8 (0.5–0.95). Its label says "the producers themselves apart", and its explainer names the producer and its own staff as the mobiliser's share.
- guide_attribution_share_shared is 0.45 (0.2–0.75). It counts only researchers, public funders, EFSA and the charity: "The breeding company's own research and decision are not in this share". "Going there anyway" is gone from its range and sent to @reform_speedup.pledges.
- eu_attribution_share_shared is 0.5 (0.25–0.75). It counts EFSA, the animal groups and the charity, with "the Commission, the members of Parliament and the governments" moved to the mobiliser's share.
- EFSA is an advisory agency, not the adopter, so counting it in the share is consistent with normalization.md 2.24.
- These are the values round 1 proposed.

**#2 (high, offspring route missing): resolved.**
- `offspring_welfare_side_effect = -offspring_suffering_change × broilers_per_breeder_hen × broiler_life_sads_2026 / sads_per_animal_year`. It is entered in the (1 + …) factor of all three outcome rows.
- Units: a share of a broiler's lifetime SADs × broilers per hen × SADs per broiler, over SADs per hen. That is dimensionless, and every term is in 2026 SADs.
- Sign: more suffering gives a negative share. At the best value, −0.001 × 130 × 5.2 / 8.75 = −7.7%. The tornado gives 0.0968–0.0211, matching the row's own text ("a third more to three quarters less").
- The best guess of +0.1% (−0.4% to +1%) departs from round 1's suggested 0 (±0.5%), with reasons the sources support (checked; see Sources):
  - Heijmans 2021: eggs ∆ 2.3 g on a curve 15% higher.
  - Afrouziyeh 2023, Table 6: offspring of 1,880, 1,822 and 2,010 g at 35 days, from 35-week-old hens.
  - Bowling 2018: slower growth and a weaker IBV antibody response in offspring of the lightest hens.
- The harm-side lean rests on faster growth causing broilers' leg and heart problems, partly offset by a shorter life and better immunity. The range spans both signs and is wider on the side the evidence leans to, so it is a defensible best guess, not a steelman in either direction.
- The route, the gap (stand-in), the story question and the write-up paragraph are all present. Its figures (≈75× the hunger spared, −8%, +⅓ / −¾) match the rows.

**#3 (high, fewer hens mis-sized): resolved.**
- `fewer_hens_side_effect = hens_not_placed_share × (hunger_sads_per_hen − sads_per_animal_year) / sads_per_animal_year`, with `hens_not_placed_share = c/(1+c)`.
- Checked from first principles. N hens on the old targets suffer N × 125. N/(1+c) hens on the new targets suffer N/(1+c) × 116.25. At c = 1% the saving is 9.90 per original hen. The model gives 8.75 × (1 + 0.1315) = 9.90. The formula is exact.
- chicks_per_hen_change, at +1% (−2% to +4%), is sourced:
  - Noetzold 2025: "4.4 chicks for every week of earlier I2".
  - Afrouziyeh 2023, Table 3: 89.3 against 84.9 and 95.2 chicks.
  - Heijmans 2021: "No differences … on settable egg production".
- The 1% is out of unmodelled_benefits_adj. The new best of +5% is males +3%, companion practices +3%, grandparents +1% and the slower-growing-breed harm −2%, and the parts add up.
- The never-started row subtracts the lives of hens not placed with the right sign. The gap "partial" (her non-hunger suffering is uncounted) is stated.

**#4 (high, cheaper-chicken side effect): resolved.**
- Rebuilt from rows. extra_broilers_per_hen = −broiler_cost_change × farm share × ε_d × @sad_factors.production_response × 130. Because production_response (0.76, Norwood and Lusk's elasticity factor ε_s/(ε_s+ε_d)) equals the pass-through of a supply-cost shift, the formula is the right equilibrium quantity change for a cost shift, not only for a change in demand.
- At the best values: broiler_cost_change = 0.1 × (0.025 − 0.0099) − 0.003 = −0.15%, so 0.047 extra broilers a hen and a side effect of −2.8%. This matches the explainer ("about 3%").
- The Table 7 reading is correct (checked against the saved full text). Revenue in Table 7's "35-week" rows for scenarios 6 to 10 equals the 42-week body weights of Table 6 × 2.22 (scenario 10: 2.061 kg × 2.22 = 4.58). So the labels are swapped, as the builder says. The same-age gains are therefore 0.1053 − 0.0728 = 0.0325 at 42 weeks and 0.0381 at 35 weeks; for the +10% profile alone, −0.0003 and 0.0019.
- The elasticity DOI is fixed and both quotes were fetched fresh.
- Two new lows remain on these rows (L1, L2).

**#5 (medium, hunger evidence understated): resolved.**
- The fact's note quotes the abstract's Exp 1 results (H/L −0.05 a week of earlier I2; CORT −149.6 pg/mL at 16 weeks) and "in both experiments".
- The lay passages are quoted with their tables and found verbatim:
  - Table 2: "daily visits were 1.2 less and percentage of successful visits was 9.9% greater in the EG0 compared to EG20 treatment".
  - Table 6: "+0.08/d".
  - Table 1: 30.1 visits a day and 24.3% successful.
- The conclusion's "rearing phase and the pullet to hen transition phase" is quoted. Bowling 2018 and de los Mozos' "19 more min eating" are added.
- The arithmetic holds: rearing share 12% and lay share 3% give 0.44 × 0.12 + 0.55 × 0.03 = 6.9%, so 7%.
- One nuance, a new low (L7): in the full text, Exp 1's CORT result is a by-age sub-analysis. The main analysis found "CORT levels were not affected by EG nor I2 factors using either ANCOVA or ANOVA".

**#6 (medium, fast-growing share unsupported): resolved.**
- The share now rests on counted parts. The China figures were checked in the saved Zootecnica article: "total broiler output reached a record high of 14.8 billion chickens in 2024. White-feather broilers accounted for 9.0 billion … Yellow-feather broilers totaled 3.3 billion … small white-feather broilers rose to 2.5 billion"; "Shengze 901, Guangming 2, and Wode 188 – account for only 28% of the market".
- 3.3 + 2.5 + 0.28 × 9.0 = 8.3 billion. With spent hens ≈5.5 billion, village birds ≈5 billion (a judgment) and slower-growing birds under 1 billion, the total is ≈19.5 billion of 78.5 billion, so 75%.
- The ministry-versus-FAO mismatch for China is stated. Scaling China's parts by FAO's ≈11.9/14.8 would give about 77%, inside the range.
- Hartcher and Lum is demoted and marked as not re-fetched.
- The left-out gap for China's own breeds (about 19 million hens) is in the model and the write-up.

**#7 (medium, guide_breeder_share split unsourced): resolved as far as the evidence allows; now low.**
- The fix round 1 offered as its alternative is done: the value is anchored on a stated split ("two groups … nearly all; the unverified figures put each near half"). The two conflicting trade figures (Aviagen 44% in 2022; Cobb 500 at 46% to 50%) are named and marked unverified, and the 403 on Goga and Roberts and its repository copy is recorded.
- My own search (18 Dec 2026) also found no sourced split.
- The range 0.2–0.9 runs from one product to both groups. It is 10th in the tornado (0.0414–0.1207), about ±0.7× of the result, a spread its range already carries.
- What would settle it: a competition authority's decision on broiler breeding stock, or segment data in Tyson's 10-K. This is the builder's low.

**#8 (medium, summary): resolved.**
- The summary and write-up say "in about three in four of the simulation's draws no one changes their targets or the charity closes … the result is mostly uncertainty".
- Check: P(nothing) = 0.2 + 0.8 × (0.75 × 0.9 × 0.96) = 0.72. audit-model gives 74% at or below zero, so about 2% of draws are net harm, which "come to nothing" slightly blurs (wording, not reopened).

## breeding-for-welfare-charityevals and double counting

**The edit is sound.**
- broiler_fast_growing_share and broiler_life_sads_2026 now read the shared facts at exactly the values typed before: 0.75 (0.6–0.85) and 5.2, with the same source cell.
- In that model, broiler_life_sads_2026 enters only a ratio (pain-free days over days of pain in broiler_never_started_good, 0 at the defaults), so its 2025-SAD branch is unaffected. The explainer says so.
- Headline unchanged (0.03985 in the receipt). The round-12 re-stamp line says what moved.

**Neither model counts anything twice.**
- Both read the same facts for the same quantities.
- The two ideas spare the same hens' hunger by different changes: genetics (sads_per_broiler_breeder_hunger_selection) and feeding. They are separate, unranked idea models whose results are never summed.
- This model excludes slower-growing lines' parents, whose hunger the Better Chicken Commitment figure carries.
- Within this model, the fewer-hens and cheaper-chicken routes read one chicks-per-hen row with distinct consequences (hens not placed; broilers added), and the three branches exclude each other's hens.

## Findings

No high or medium is open. The changes introduced no new high or medium; the largest new defect (L1) moves the result by about 3%. Lows are the builder's.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| L1 | low | double-counting | offspring_performance_gain, broiler_cost_change | **The parent-flock cost is counted twice in broiler_cost_change.** Table 7's differential margin is "over feed, chick, and differential chick cost", so the 1.5% to 1.7% the row is built on is already net of the parent-flock cost per chick. broiler_cost_change then adds the parent-flock cost again (hatching_egg_cost_share × (extra feed − hens saved)). | Saved PMC10542631, Table 7 header and note 2; step 3: "Inclusion of differential chick cost in calculating margin over feed and chick cost". Scenario 10: differential chick cost 0.0143 $/chick ≈ 0.007 $/kg. | Base offspring_performance_gain on the gross offspring gain: add back the differential chick cost, about 2.0% of price for scenario 10 at 35 weeks (0.0381 + 0.0143/2.010), and say so in the note. Keep the parent-flock term separate. | Best values: cheaper_chicken_side_effect −2.8% → about −3.3%, result about −0.5%. If instead the parent-flock term is dropped: about −3%. |
| L2 | low | units | offspring_performance_gain | The label says "share of the cost of raising a broiler", but the shares are $/kg margins over the broiler price (2.22/kg live), not over the cost. | Row note: "1.5% of the price". | Relabel as a share of the live price, or divide by cost (feed 1.89 + chick 0.95 + other) and say which. | Under 1%. |
| L3 | low | sensitivity | offspring_suffering_change, offspring_performance_gain | **Two linked rows are drawn independently.** Both rest on how much faster the offspring grow. A draw can pair the trial's full growth gain with the immune-dominated −0.4%. | Both rows cite the same Afrouziyeh Table 6 and 7 offspring figures. | Derive both from one signed row, offspring_growth_change, or note the independence in both explainers. | The point is unchanged; the range is slightly too wide on the good side. |
| L4 | low | source | farm_cost_share_of_price | The value (0.4, 0.25–0.6) is a judgment with no anchor. ERS confirms broilers have no farm price, but it publishes wholesale and retail composite values for broilers. | ERS Meat Price Spreads documentation (search, 18 Dec 2026): "there is no farm price for broilers"; wholesale and retail broiler composites are published. | Anchor the high end on ERS's wholesale-composite to retail-composite ratio (the live-bird cost is below wholesale), with the year. | Outside the top 10; under 1%. |
| L5 | low | presentation | write-up, "How this model was checked" | It says the audits had no web access and no fresh fetches. This round re-fetched three sources (see Sources checked). | This audit. | Say round 2 re-fetched the Bowling, Heijmans and Luke sources and checked the rest against saved copies. | None. |
| L6 | low | structure | generated/distributions.json | Preflight: the simulation is out of date. | Preflight line. | Run `npx tsx scripts/summaries.ts`. | None. |
| L7 | low | source | @sad_factors.broiler_breeder_hunger_share_averted_higher_weight_targets (note) | **"Lower stress markers in rearing in both experiments" overstates Exp 1's corticosterone result.** In the full text, Exp 1's CORT "levels were not affected by EG nor I2 factors using either ANCOVA or ANOVA"; the −149.6 pg/mL is "when analyzed independently by age" at 16 weeks (Supplementary Table 1). The H/L result holds. | Saved PMC13521234, Exp 1 CORT results paragraph. | Add the sentence to the note. The value can stay: the rearing share's move from 10% to 12% also rests on feed seeking and H/L in both experiments. | None at the value kept; at a rearing share of 11%, about −6%. |

## Sources checked

Fresh fetches (18 Dec 2026) are marked; all other checks were against the builder's saved copies.

| Row | URL | Status | Note |
|---|---|---|---|
| offspring_suffering_change | doi 10.1093/tas/txy064 (Europe PMC API, **fresh**) | verified | "Growth rate from 35 to 42 d of age was reduced in male progeny from low bodyweight hens."; "progeny from heavy hens had increased antibodies at day 35 to the vaccination of IBV"; hens at 3.4, 3.6 and 4.0 kg. |
| offspring_suffering_change, heavier_hen_side_effect, chicks_per_hen_change | doi 10.1016/j.psj.2021.101131 (abstract **fresh**; full text saved, PMC8182437) | verified | "Egg weight was higher for EGC breeders (∆ = 2.3 g)"; "No differences between EGC and SGC breeders were observed on settable egg production"; n = 1,536. "No differences were observed in mortality between treatments" is in the full text, not the abstract. |
| chicken_demand_elasticity | doi 10.1017/age.2025.10020 (Crossref and Cambridge Core, **fresh**) | verified | Luke, Tonsor, Schroeder, ARER 55(1): 104–123. "a 1% increase in the price of chicken leads to a 0.630% decrease"; "implies a 1.113% decrease". DOI now correct. |
| offspring_performance_gain, hatching_egg_cost_share, extra_feed_cost_share, chicks_per_hen_change | doi 10.1016/j.psj.2023.103082 (saved, PMC10542631) | verified; label swap confirmed | Table 6: 1,880 / 1,822 / 2,010 g. Table 7: 0.1053, 0.0728, 0.0381, −0.0003. The swap of maternal ages for scenarios 6 to 10 is confirmed by revenue = BW × 2.22. Margins are net of the differential chick cost (L1). |
| @sad_factors.broiler_breeder_hunger_share_averted_higher_weight_targets | doi 10.1016/j.psj.2026.107517 (saved, PMC13521234) | verified | Abstract quotes, lay passages (Tables 2 and 6), Table 1's 30.1 visits, and the conclusion all found. CORT nuance in L7. |
| @lives.fast_growing_share_of_chickens_slaughtered | zootecnicainternational.com (saved) | verified | 14.8 / 9.0 / 3.3 / 2.5 billion; 28% for domestic breeds. The village part (≈5 billion) is a stated judgment. |
| same (spent hens) | ourworldindata.org/grapher/chickens-killed-for-eggs (saved) | not re-checked | Judgment band 4.5 to 6.9 billion; not load-bearing at the range kept. |
| @lives.broilers_per_broiler_breeder_hen | welfarefootprint.org broilers-ch06.pdf (saved) | verified | "417 million parent birds, responsible for the production of 58 billion broiler chickens … (a ratio of 1 breeder for every 140 broilers)"; 517 million in 2019. Ross 308 "150" chicks per hen was verified in round 1. |
| guide_breeder_share | doi 10.1177/10245294251344362 | unreachable (as marked) | My web search (**fresh**) found no sourced company split either. |
| farm_cost_share_of_price | ERS Meat Price Spreads documentation (search, **fresh**) | judgment; no number | Confirms there is no broiler farm price (L4). |
| @sad_factors.sads_per_fast_growing_broiler_life_2026 | ACE 2026 SADs sheet | verified in round 1 ("SADs,5.2,5.2,100%") | Value and cell unchanged. |

## Drivers

1. **@sad_factors.broiler_breeder_hunger_share_averted_higher_weight_targets** (shared, judgment, 0.5%–17%): 0.0073–0.166. Its reference class is the feeding trials, now weighed with both of Noetzold 2026's experiments.
2. **mobiliser_share** (shared slider): 0.0116–0.232.
3. **daly_per_sad** (shared): 0.0165–0.165.
4. **missing_data_discount** (shared): 0.0139–0.139.
5. **guide_p_success** (judgment, 3%–30%, anchored on Aviagen staff co-authoring and co-funding the trials): 0.034–0.172.

Next come offspring_suffering_change (new, judgment, 0.0968–0.0211), @reform_speedup.pledges, chicken_vs_person, the hunger SADs per hen and guide_breeder_share.

Peers: the result is 38.9× the animal-welfare median (round 1: 15.5×).
- The rise from 0.0277 is accounted for by the fixes within 1%:
  - credit re-judged and the new producer fulfilment rate (×≈2.0, branch-weighted);
  - the hunger share from 6% to 7% (×1.17);
  - the net side effects from about −7% to −0.4% (×1.07);
  - together ×2.51, against an observed ×2.52.
- The row behind the gap with the median is still guide_units: a guide revision reaches ≈200 million hens a year, each spared about 8.75 days of a 125-day hunger burden. That is reach, not an error.
- The closest peer on the same breeder base, breeding-for-welfare-charityevals (0.0399), is at the same order (×1.75).
- Since the row is found and the evidence supports it, this is a note, not a finding.

What would most improve the model:
- A commercial-scale measure of hunger at targets 10% to 20% higher (driver 1).
- One offspring-growth row feeding both the welfare and the cost rows (L3).
- A sourced split of the market between the two breeding groups.

Verdict: pass (no high or medium open; 7 lows for the builder).

Re-stamped (18 Dec 2026): Round 2's value-preserving lows: L2 (offspring_performance_gain relabelled as a share of the live price), L3 (both offspring rows say they are drawn independently), L5 (write-up names round 2's fresh fetches), L7 (the hunger-share fact's note gives Exp 1's corticosterone analysis by age). Open: L1 (parent-flock cost counted twice in broiler_cost_change, about -0.5%), L4 (farm_cost_share_of_price unanchored, under 1%); L6 done (summaries). Mechanical: headline unchanged, against HEAD.
