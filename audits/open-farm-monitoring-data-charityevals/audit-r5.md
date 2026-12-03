# Audit: open-farm-monitoring-data-charityevals, round 5
Result: 0.4783 ced/$ = 5.460e-5 years of healthy life per 1,000 dollars (range 0.000 – 0.001192, 67% of draws at or below zero, as audit-model prints them: the page's); cause median 1.676e-4 (×0.33). Verdict: fix needed.
Model-sha: 5647e8a9c6d3236aab8152f8d961ba40ed8be68e76e03acaf0f62d1f7a1c42a0
Rules: 0.7.1
Scope: a full audit of what the steelman route audit changed (working tree against HEAD cbffbb50). New: a national-rule branch, in which France's veterinary authority makes footpad scoring at slaughter with thresholds mandatory using the data store (rule_* rows, 11 new), and a catch-all `unmodelled_benefits_adj` (+28%). outcome_total is now (buyer_outcome + rule_outcome) × (1 + catch-all). Also new: `routes`, `gaps`, summary, story and write-up. The buyer branch, budget, success step and shared footpad figure are unchanged since round 4 and not re-audited. The programme is still ours, built on the source's starting point and its purchasing lever and named as ours. The rule branch uses the source's "auditors" and its "later rules".
Preflight: pass (no blocking line). Output:
```
low generated generated/distributions.json: open-farm-monitoring-data-charityevals's simulation is out of date: run npx tsx scripts/summaries.ts
low generated generated/usage.json: out of date for @sad_factors.sads_per_severe_footpad_lesion_averted: run npx tsx scripts/summaries.ts
passes (no blocking problem)
```
Previous round: round 4 passed with no open high or medium.

The result moved from 1.796e-5 to 5.460e-5 (×3.0). At the defaults, the buyer branch is 352,674 SADs, the rule branch 485,050 SADs, and the catch-all adds 28%. The rule branch counts only flocks outside the engaged buyers ((1 − engaged_share) × rule_share_not_yet_compliant), so no flock is counted twice. It shares the one success step and the missing-data step, and its single event (rule_p_success) is separate from the buyers' commitment_chance. The summary, story and write-up match the model ("most draws are zero": 67%).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | high | missing-route | routes "EU revision adds slaughter footpad thresholds elsewhere"; unmodelled_benefits_adj | The route's stated quick estimate does not give its stated size. "2.5 billion birds at a 7.5% chance and a 3% share" is 5.6M bird-chance-shares. The France rule branch is 241M × 8% × 30% = 5.8M with the share before the mobiliser's share, or 241M × 8% × 9% = 1.7M after it. Run through the rule branch's own per-bird chain (0.416 SADs, Denmark's fall, the same adjustments, a longer wait), the EU route is about 43% of the modelled result (3% before the mobiliser's share) to 140% (3% as the final share), not +15%. A route of a fifth or more in a catch-all is high (common-misses 8; idea-models.md). | routes[2] note, gaps entry, unmodelled_benefits_adj explainer; rows rule_units, rule_sads_per_animal, rule_total_adj (scratch computation). | Model it as a third branch on the rule branch's chain. Add `eu_units` (broilers a year in EU states without footpad thresholds at slaughter, sourced from FAOSTAT or Eurostat less DK, SE, NL, PL and DE's QS), `eu_p_success` (single_event, anchored on the Commission's broiler revision timetable), `eu_attribution_share_shared` × mobiliser_share, and `eu_years_until_effect`. Drop the 15% from the catch-all. Or restate the quick estimate with every factor that brings it to +15% (a lower per-bird effect, a longer wait) and its anchors. | Between 0 (if a restated estimate holds) and about +35% (the EU route as a branch about the size of the France rule branch, the catch-all down to +13%). |
| 2 | medium | sensitivity | rule_p_success | The rule branch is the largest route (44%), and its single event, 8% (2–20%), says "no anchor beyond these precedents". The precedents give a base rate: national footpad scoring with thresholds in 2 of 27 member states by law or instruction (Denmark 2002, Poland 2017) over about 20 years, about 2% per state per five years without a campaign. The step from there to 8% "given the charity's work" is unstated. | Row explainer; write-up "Who and where" (DK, SE, NL, DE-QS, PL). | Write the base-rate arithmetic in the explainer, and the lift for the charity's data, EFSA's 2023 opinion and campaigners, with an anchor for the lift (for example the ratio of campaign-backed to background adoption in the site's other national-rule idea models' anchors). Keep 8% only if that supports it. | At 4%: ×0.71 (5.460e-5 → 3.879e-5, scratch run). |
| 3 | low | plausibility | rule_sads_per_animal | The rule takes Denmark's whole fall (60%), which the study attributes to the law and paw payments together (round 1). France already has partial paw-price payments, so a French rule adds less than Denmark's whole scheme; rule_implementation_adj (0.8) only covers loose thresholds. | denmark_relative_fall explainer; round 1. | Add a ranged factor for the law's part of Denmark's fall (as buyer_vs_rule_share does for buyers), or say in rule_implementation_adj's explainer that it also carries this. | Small to −20% on the rule branch. |
| 4 | low | sensitivity | rule_share_not_yet_compliant | "No anchor". | Row explainer. | Anchor on the Réussir 2020 article's account of which French groups already pay on foot scores, or on the share of French broilers slaughtered by the large groups. | None |
| 5 | low | routes | routes "Producers benchmark against peers" | Ruled out as the same change as the buyer route. That holds for the engaged flocks; flocks outside both branches whose farmers use the shared data for productivity are the source's "welfare and productivity alike". | Source text. | Say the outside flocks' benchmarking is in "Other buyers copy the terms" or give it a quick estimate. | None |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| rule_p_success | https://doi.org/10.2903/j.efsa.2023.7788 | verified | Abstract: "'total mortality', 'wounds', 'carcass condemnation' and 'footpad dermatitis' are proposed as indicators for monitoring at slaughter". |
| rule_p_success (precedent) | https://www.wetgiw.gov.pl/download/Brojlery-kontrola-lapek-instrukcja-28.06.2017,3766.pdf | not re-fetched | The Polish instruction, cited in earlier rounds. |
| other rule_* rows | — | judgments | No new sourced numbers; rule_attribution_share_shared, rule_implementation_adj and rule_years_until_effect are reasoned judgments (Denmark's 2002–2004 phase-in, verified in earlier rounds). |

## Routes
My list, written from the source page ("Steer towards centralization of farm data") and the lenses before reading `routes`:

| Route (your list, made before reading the model's) | Quick estimate | In the model? | Status |
|---|---|---|---|
| Retailers' purchasing agreements use the data (thresholds) | ~32% | modelled (buyer branch) | modelled |
| Regulators and official controls use the data (France) | ~44% | modelled (rule branch) | modelled (finding 2) |
| Rules elsewhere in the EU, or import rules | 43–140% of the modelled result at the stated inputs | catch-all at +15% | **mis-sized** (finding 1) |
| Certifications tie data-sharing to audits; certifiers check ECC delivery | ~5% | catch-all | holds |
| Data trusts or analytics fees in exchange for data | not a route (funding) | ruled out | holds |
| Slaughter camera aggregation (aWISH, AI4Animals): per-farm scores | the means of both branches | modelled | holds (aWISH in counterfactual_adj) |
| Researchers find risk factors | small, later | left-out | holds |
| Public and media benchmarks; campaigners use the data | ~1–3% | catch-all | holds |
| Farmers improve for productivity (condemnations) | small outside the branches | ruled out as the same change | low 5 |
| AI training data; data-ownership lock-in | later | left-out | holds |
| Other indicators (DOA, transport injuries) | inside other_indicators_share | ruled out (inside) | holds |
| Harm: welfare-washing ("monitored means humane"), producers resisting | ~−2% | catch-all | holds |
| Harm: productivity gains or costs change birds raised | ~0 | modelled side effect | holds |
| Harm: data used to intensify production (PLF) | small; the data are outcome scores | inside the welfare-washing harm | holds |
| Versions: pigs at slaughter, other countries, data trust | pigs ~1/25 | ruled out | holds |

Counted twice: no. The buyer and rule branches split the flocks, and the catch-all parts are the increase only. Ceiling: the two branches reach 54M and 168M birds before the chances, against 727M French chickens: plausible. Steelman inflation: no parameter of the old branch was raised, but the new rule chance (finding 2) and the EU route's size (finding 1) rest on stated reasoning that doesn't reproduce. Harms got a proportionate search.

## Drivers
1. $chicken_vs_person (shared). 2. $mobiliser_share (shared). 3. $win_years_counted (shared). 4. @sad_factors.sads_per_severe_footpad_lesion_averted (shared fact). 5. $daly_per_sad and $missing_data_discount (shared). Then rule_p_success (judgment; finding 2), baseline_severe_share, rule_attribution_share_shared, evidence_adj, denmark_relative_fall, commitment_chance.
The audit-model medium "spread 15,652×" is real uncertainty from stacked single events and wide judgment ranges; the summary says most draws are zero and the rest span more than a hundredfold. Not a finding.
What would most improve the model: the EU route sized on the rule chain (finding 1), and a base rate for a member state adopting footpad thresholds at slaughter.
