# Audit: peta-charityevals-companion-animals, round 2
Result: 0.4773 ced/$ = 5.449e-5 years of healthy life per 1,000 dollars (range 1.161e-5–2.566e-4, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 1.100e-4 (×0.50). Verdict: pass.
Model-sha: 381f5877afa596c8e2a03ee08a572d6573e5286356d879a15fb6f743222d0086
Rules: 0.5.1
Scope: unchanged from round 1 (PETA, Inc., year to 31 July 2025; the companion share of research, investigations and rescue plus 10% of outreach, campaigns and merchandise; seven branches), now in cash: donated advertising, services and goods (AFS note 11) are off the cost and off every branch's credit through `cash_credit_share` (97%).
Preflight: pass (lows only: generated/ out of date).
Previous round:
- H1 (euthanasia relief outlasting the animal): resolved. The new `eol_owner_years_burdened` = `eol_owner_pain_days / 365` (5 days, 1–20). `wellbys_people` uses it for the owner-requested term and `own_years_burdened` for the fieldwork families only. Owners of euthanized animals are now about 8% of the result: 5.45e-5 → 5.01e-5 with `eol_owner_requested` at 0.
- M2 (judgments typed twice): resolved. All 13 rows named are now `@companion_animals.*` reads: wellbeing gap, duration, share burdened, pets per household, young per litter, breeding years, net of rebound, young death share, early-death pain days, placement share and years, treatment pain days, dog share. Every moved value and range matches the PETA and ASPCA rows it replaces, with the one exception in finding 4.
- M3 (Ukraine count): resolved. `gcf_animals_treated` is now 37,000 (15,000–40,000), quoting the annual review p. 18 verbatim: "This year, in war-torn Ukraine, PETA's Global Compassion Fund helped rescue nearly 30,000 …". Petra's 5,000 and Animal Rahat's 790 + 810 are re-verified.

Lows from round 1 are fixed or accepted and are not re-opened: the explainers no longer claim every model reads the shared figures, the verbatim Nutter quote is in the fact, in-kind is out, and `fld_share_burdened` is 0.7 (0.5–0.9) from the reports' case mix.

The re-stamped sister models were checked against deb0ca65, with old models and facts extracted from git and computed beside the current tree:
- **ASPCA**: headline 1.368e-4 and every computed row identical; receipt Model-sha 490d762c… matches `audit-receipt.ts`.
- **Dogs Trust**: headline 5.345e-5 and every computed row identical; receipt Model-sha 5eff0d65… matches.
- **GFI**: headline 4.617e-4 and every computed row identical; receipt Model-sha ed20985c… matches. GFI's `health_dalys_per_kg_meat` lost `shape: normal` in the move, but a range below zero is simulated as normal anyway (montecarlo.ts), so its range is unchanged.
- The one range that did move is ASPCA's (finding 4).

Mechanical (audit-model): lint 0 findings; invariants none; no peer or median finding.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | structure | `own_ls_gain` | `wellbys_people` no longer reads it, so it is a dead row. Its explainer still describes the euthanasia term, which is now computed inside `wellbys_people`. | Formula search over the model. | Either have `wellbys_people` read it for the fieldwork term (`own_ls_gain * fld_share_burdened * fld_families * …`) and add an `eol_owner_ls_gain` beside it, or delete the row. | none |
| 2 | low | normalization | `@companion_animals.owner_burden_gap_sd` | The fact's `domain` is "share", but a wellbeing gap in SDs isn't a share (2.18). PETA's row was "positive" before the move. | facts/companion_animals.json. | Set `domain` to "positive" in the fact. Tested in a scratch copy: the page's range is unchanged (1.160e-5–2.565e-4). | none |
| 3 | low | presentation | `neu_young_death_share`, `@companion_animals.unowned_young_death_share` | The format is now "number", so the page shows 0.75 where it showed 75%. | Row and fact. | Set `format` to "percent" on both. | none |
| 4 | low | presentation | aspca-charityevals `food_suffering_per_pet_day` (ASPCA's receipt) | The row now reads `@companion_animals.placement_suffering_share_avoided`, as its old explainer intended ("as for a placement's daily gain"). But its range narrows from 0.002–0.04 to 0.003–0.03, so the re-stamp's "identical judgments moved unchanged" isn't exact for this row. Neither the best value nor the page's range moves (2.359e-5–6.041e-4 before and after). | `git show deb0ca65:models/animal-welfare/aspca-charityevals.json`. | Add to ASPCA's re-stamp line: "food assistance now reads the placement figure's range (0.003–0.03, was 0.002–0.04)". | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `gcf_animals_treated` | https://annual-review.peta.org/wp-content/uploads/2026/01/Annual-Review-2025.pdf | verified | p. 18: "This year, in war-torn Ukraine, PETA's Global Compassion Fund helped rescue nearly 30,000 donkeys, dogs, cats …"; Petra "more than 5,000"; Animal Rahat "790 animals on the journey there and 810 on the way home" |
| `@companion_animals.unowned_young_death_share` | https://doi.org/10.2460/javma.2004.225.1399 | verified | "Overall, 127 of 169 (75%) kittens died or disappeared before 6 months of age." |
| `in_kind_advertising`, `in_kind_programme`, `in_kind_total` | https://www.peta.org/wp-content/uploads/2026/03/PETA-AFS-FY25.pdf | verified | note 11, as in the vegan-outreach audit |
| `fsap_staff_share` | FSAP Form 990 FY to June 2025 (IRS e-file 202611359349304691) | verified | 19,064,769 of 21,752,297 (87.6%) |

## Drivers
Owners' WELLBYs are 98.8% of the result (`ced_from_wellby` 0.4717 of 0.4773 ced/$), almost all of it the fieldwork families. The top drivers:

| Input | Kind |
|---|---|
| `$missing_data_discount` | shared |
| `@companion_animals.owner_years_burdened` | shared judgment, no reference class |
| `@companion_animals.owner_burden_gap_sd` | shared judgment, anchored on Spitznagel et al. 2017 |
| `$daly_per_wellby` | shared |
| `fld_counterfactual_adj` | judgment |

What would most improve the model: a sourced duration for an owner's burden, and a count from PETA of the fieldwork families' problems by kind.

Re-stamped (29 Nov 2026): Round-2 lows: the fieldwork term reads own_ls_gain and the euthanasia term its own eol_owner_ls_gain (same values); shared facts' domain and format corrected; staff share over cash expenses (moves only with credit by share of resources). Mechanical: headline unchanged, 3 rows changed, against cc92dda5.

Re-stamped (2 Dec 2026), rule pain-weights-2026: 2026 SADs weight hurtful pain at 0.245 and annoying at 0.057 of disabling pain (AIM's v2 pain scaling), not the unsourced tenth and hundredth; judgments restated from their hours by pain level. Mechanical: headline 0.00005449 → 0.00005477 (+0.52%), 40 rows changed, against the tree before the rule.

Re-stamped (3 Dec 2026): enforcement taken out of the evidence adjustment, where it repeated the share delivered or enforced (double-counting audit). Mechanical: headline 0.00007536 → 0.00007544 (+0.10%), 16 rows changed, against HEAD.
