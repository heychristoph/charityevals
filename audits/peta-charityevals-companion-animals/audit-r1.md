# Audit: peta-charityevals-companion-animals, round 1
Result: 0.8240 ced/$ = 9.407e-5 years of healthy life per 1,000 dollars (range 1.962e-5–4.328e-4, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 1.234e-4 (×0.76). Verdict: fix needed.
Model-sha: 3932cdde5bc71c8778f89f8f4d26e20ee17ec02b60f37ef29ebba7039906a5d0
Rules: 0.5.1
Scope: PETA, Inc., year to 31 July 2025. The money is 45% (`@peta.rir_share_companion`) of research, investigations and rescue ($28.80m) plus 10% of outreach, campaigns and merchandise. That is $17.17m of $70.92m programme spending, and it matches charities/peta.json's `companion-animals` line; the three PETA lines add up to the programme total. The model has seven branches:
- mobile-clinic neutering (11,200 surgeries);
- the Global Compassion Fund's neutering (25,000) and treatment abroad;
- shelter transfers (412);
- end-of-life euthanasia: 631 at owners' request and 834 seriously ill free-roaming cats, of 2,010 euthanized in all;
- fieldwork for 1,062 families, plus 120 doghouses;
- cruelty casework;
- local laws.

Owners' life satisfaction enters through the WELLBY bridge. The CAP local-services total of $3.13m is a cross-check only. No programme is missing.
Preflight: pass (lows only: generated/ out of date).
Previous round: none (round 1).

Mechanical (audit-model): lint 0 findings; invariants none; no peer or median finding.

Where the result comes from: `ced_from_wellby` is 0.8187 of 0.8240 ced/$, **99.4% of the result**. Two thirds of it is fieldwork families and one third is owners whose animals PETA euthanized at their request. All the animal branches together are 0.6%: 68,800 pain days, 70% of them the Global Compassion Fund's.

Shared neutering figures:
- The three judgments moved to facts/companion_animals.json keep ASPCA's values exactly: 0.45/0.55/0.65, 1/1.4/2 and 15/50/150 (`git diff 2abc9f72 HEAD`).
- ASPCA reads them through `neu_female_share`, `neu_litters_per_year` and `neu_pain_days_adult_life`.
- ASPCA's headline is unchanged (1.198 ced/$ = 1.368e-4 at both commits), and its receipt's Model-sha (93cfcd39…) matches `audit-receipt.ts`.

Euthanasia counting follows the family rule ("deaths are not suffering", families/companion-animals.md): only the suffering cut short for terminal owned animals and seriously ill strays counts, and the 545 others count nothing. The summary says so plainly.

The clinic fees come off `cost_total` and off the neutering credit. That is coherent per donor dollar (the donors' share of the outcome over the donors' money) and is the same as the ASPCA model, so it is not a finding.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | high | plausibility | `wellbys_people` (owner-requested euthanasia term) | Owners whose dying animal PETA euthanizes are credited `own_years_burdened`: 0.1 years (36 days) of relief, from 0.03 to 0.3. But the model's own counterfactual says the animal would have died after `eol_owner_pain_days`: 5 days, from 1 to 20 ("days to weeks of mostly disabling pain before dying"). The owner's burden can't outlast the animal it is about. So the relief is counted for about 7 times as long as the life it spares, on a third of the result. | `eol_owner_pain_days` and `own_ls_gain` explainers; the CAP reports' cases (Argos: ruptured facial tumour, unable to eat). | In `wellbys_people`, give the euthanasia term its own duration: `own_burden_gap_sd * @wellby_factors.wellbys_per_sd_year * own_share_burdened_need * (own_years_burdened * fld_families * fld_counterfactual_adj * fld_implementation_adj + eol_owner_pain_days / 365 * eol_owner_requested * eol_counterfactual_adj) * people_missing_data_adj`. Or add a row `eol_owner_years_burdened = eol_owner_pain_days / 365`. Then say in `own_ls_gain`'s explainer why the two durations differ. | −28.6% (9.41e-5 → 6.72e-5) |
| 2 | medium | normalization | `own_burden_gap_sd`, `own_years_burdened`, `own_share_burdened_need`, `pets_per_household`, `neu_young_per_litter`, `neu_breeding_years`, `neu_net_of_rebound`, `neu_young_death_share`, `neu_pain_days_early_death`, `reh_suffering_share_avoided`, `reh_years_better_life`, `vet_pain_days_per_animal`, `neu_share_dog` | The build moved three neutering judgments into shared facts. But at least 13 more rows are typed separately in this model and in aspca-charityevals with identical values and the same meaning. Two of them, the owner's wellbeing gap and how long it lasts, are the #2 and #3 drivers of both models. A later edit to one model wouldn't move the other (one consistent way). Rows whose meaning is local (counterfactual, credit, unowned share, delivery) rightly stay per model. | Row-by-row comparison of the two models. | Move these rows, which carry the same quantity in both models, into facts/companion_animals.json with their explainers and ranges: the owners' wellbeing gap and duration, the share burdened, pets per household, the neutering biology, and the care-days figures. Point both models' rows at `@companion_animals.<id>`, and re-stamp ASPCA (no value moves). | none |
| 3 | medium | source | `gcf_animals_treated` | The explainer says Ukraine's rescue units saved "nearly 30,000 since 2022, about 8,000 a year". The annual review says "This year, in war-torn Ukraine, PETA's Global Compassion Fund helped rescue nearly 30,000 donkeys, dogs, cats, horses, goats, pigs, ducks, rabbits, and chickens". That is mismatch: 30,000 in the year, not since 2022. Petra's "more than 5,000" and Animal Rahat's 790 + 810 are verified. | Annual Review 2025 p. 18 (pp. 17–18 cited). | Count Ukraine at the review's figure. As a ranged estimate: best about 37,000 (5,000 + 1,600 + 30,000), low 15,000 (if many "rescues" were brief evacuations), high 40,000. Lower `gcf_pain_days_per_treated` for evacuations only if the explainer says why. Update the explainer. | under +1% (the animal branches are 0.6% of the result) |
| 4 | low | presentation | `neu_female_share`, `neu_litters_per_year` (and the ASPCA rows) | The explainers say the shared figure is "read by every neutering branch of charityevals' companion-animal models". The Dogs Trust model keeps its own `neu_female_share` (60%) and litters for dogs abroad. | dogs-trust-charityevals rows | Say "read by the ASPCA's and PETA's neutering branches". | none |
| 5 | low | source | `neu_young_death_share` | The quote is a paraphrase. The abstract says "Overall, 127 of 169 (75%) kittens died or disappeared before 6 months of age." | Europe PMC abstract of Nutter, Levine and Stoskopf 2004 | Use the verbatim quote. | none |
| 6 | low | normalization | `poe_spend`, `total_expenses`, `program_expenses` | Donated advertising and goods (AFS note 11: $4,754,070 in programmes, $4,822,343 in all) are inside `cost_total`. Convention 2 takes them off both sides of the overhead ratio. | AFS note 11 | Take them out, as finding 5 of the vegan-outreach audit says. Lower `fld_`/`pol_` credit by the donated share of companion outreach, which is negligible. | +1.7% (cost alone) |
| 7 | low | sensitivity | `own_share_burdened_need` on fieldwork | ASPCA's value (0.9) was set for help that comes when the owner is already in trouble. PETA's 1,062 families include routine grooming, flea treatment and straw, some offered door to door. The CAP reports' requests for assistance (513–680 a quarter) show demand, but not the share with a burdensome problem. | CAP quarterly reports p. 5 | Anchor the fieldwork share on the reports' case mix (emergency surgery and treatment against grooming and supplies). If it differs from 0.9, add `fld_share_burdened` (for example 0.7, 0.5–0.9) for the fieldwork term. | −22% at 0.7, if used |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| poe/igc/rir/merch_spend, program_expenses, total_expenses, staff_salaries, fsap_services | https://www.peta.org/wp-content/uploads/2026/03/PETA-AFS-FY25.pdf | verified | as in the vegan-outreach audit |
| clinic_fees | same | verified | p. 4: "Clinic service fee income 849,990" |
| neuters | IRS e-file 202601329349304820 | verified | "SPAYED OR NEUTERED MORE THAN 11,200 CATS AND DOGS" (quarters to June 2025: 2,794 + 2,903 + 3,821 + 3,684 = 13,202) |
| gcf_neuters | same | verified | "IN 2025 ALONE, THE GCF AND ITS LOCAL PARTNERS SPAYED OR NEUTERED MORE THAN 25,000 ANIMALS" (calendar 2025) |
| crl_animals_helped (anchor) | same | verified | "MORE THAN 12,500 CALLS AND E-MAILS"; the 1,000 itself is a judgment |
| local_services_spend | four CAP quarterly reports | verified | $760,010 + $748,201 + $788,639 + $836,221 |
| reh_animals_helped | same | verified | 122 + 105 + 99 + 86 = 412; intake 849 + 653 + 448 + 527 = 2,477 |
| eol_owner_requested | same | verified | 193 + 148 + 139 + 151 = 631 |
| eol_free_roaming_cats | same | verified | 288 + 253 + 122 + 171 = 834 |
| eol_all_euthanized | same | verified | 710 + 525 + 343 + 432 = 2,010 |
| fld_families | same | verified | 251 + 291 + 268 (Q1 2025 reads "assisted 267 other families", plus the one described) + 252 |
| fld_doghouses | same | verified | 42 + 32 + 22 + 24 = 120 |
| gcf_animals_treated | https://annual-review.peta.org/wp-content/uploads/2026/01/Annual-Review-2025.pdf | mismatch (Ukraine) | finding 3; Petra 5,000+ and Animal Rahat 1,600 verified |
| neu_young_death_share | https://doi.org/10.2460/javma.2004.225.1399 | verified | 75% (127 of 169); quote paraphrased (finding 5) |
| neu_litters_per_year (shared) | same abstract | verified | "a mean of 1.4 litters/y, with a median of 3 kittens/litter" |
| @peta.rir_share_companion | Form 990 Part III line 4a | verified as anchor | narrative is mostly companion animals; the 45% is a judgment |

## Drivers
| Input | Kind |
|---|---|
| `$missing_data_discount` | shared |
| `own_years_burdened` | judgment, no reference class: moving it to a shared fact is finding 2 |
| `own_burden_gap_sd` | judgment anchored on Spitznagel et al. 2017 |
| `$daly_per_wellby` | shared |
| `@peta.rir_share_companion` | shared PETA judgment, anchored on the 990 narrative and costable services |

The model's result is almost all the owners' WELLBYs. What would most improve it:
- a sourced duration for an owner's burden;
- the duration fix for euthanasia (finding 1);
- a count from PETA of the families' problems by kind.

Better animal-side figures can't move the result by more than 1%.
