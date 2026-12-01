# Audit: brick-kiln-energy-efficiency-to-cut-idea-charityevals, round 2
Result: 0.05236 tco2e/$ = 0.3351 years of healthy life per 1,000 dollars (range 0.000–1.379, 20% of draws at or below zero, as audit-model prints them: the page's); cause median 0.3279 (×1.02). Verdict: pass.
Model-sha: c5eb5ba45621a077611c3a7645869e4abb4fe3c76fc4c89616a4306fd645ee64
Rules: 0.5.9
Scope: unchanged from round 1. This is an idea model: a new charity in Bangladesh that trains zigzag-kiln owners, managers and firemen in the trial's practices over the shared five years. No accounts exist. The fixes touched top-5 drivers: `kilns_per_season_full_size` (it replaces `share_reached`) and `co2_cut_per_adopter`. They also touched the owners' money branch.
Preflight: pass. Its one low line says the generated distributions are out of date (L5).
Previous round:
- H1 (the ITT cut understated the cut per trained kiln): **resolved**. The cut is now `adoption_if_trained` 0.65 (120/184) × `co2_cut_per_adopter` 382 t (105–660, IV, Table S12), which is 245 t a kiln. The saving is now per adopter: $26,000 ($15,000–44,000), from the IV's BDT 4.35M ($37,153, Table S15), scaled down from the peak-price season. It is multiplied by adoption in `owner_uov_per_kiln_season`. The explainers say the control adopters were induced by the study.
- H2 (owners' consumption on the national-accounts scale, with a weak anchor): **resolved**. `owner_consumption_per_person` reads `@survey_consumption.survey_to_na_bgd`. The multiple is 9 (4–25), anchored on ERSS §5.2's $43,187 profit. The gain is valued as `@household_size.bangladesh` × ln(1 + saving / household consumption) × `$uov_per_ln_consumption`, which is the cash-income recipe's form for a large gain (templates.md). L1 below covers a small inconsistency in the anchor's arithmetic.
- H3 (misquoted ICIMOD source for the reach's high end): **resolved**. The quote now matches the page ("upgraded 600 of its brick kilns … zig-zag", with the mandate and the loans named). The high end is 475 kilns a season (1.5× ICIMOD's pace), and the search-summary caveat is gone.
- M1 (reach ran ahead of the budget's ramp): **resolved**. `kilns_trained = kilns_per_season_full_size × (years_counted − 1) × later_years_scale_share` follows the same ramp as `later_year_budget`. The point estimate is 300 kilns against $130,000 a year, about $433 a kiln, the same count on both sides. L3 below covers the draws.

These changes introduced no new high or medium finding. The result moved 0.2305 → 0.3351. Round 1's combined scratch run predicted 0.3374.

Scratch runs: `/tmp/bt/idea-brick-kiln-energy-efficiency-to-cut/scratch/audit-r2/` (`base.json` is a copy of the audited model; the `v*.json` files are the variants, made with round 1's `variant.py`). With all the low fixes together (`v_all.json`): 0.3346 (range 0–1.440).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| L1 | low | units | `owner_consumption_multiple` | The anchor's arithmetic uses "a household of five" ($43,187 / 5 ≈ $8,600 a person ≈ 9× the survey mean). The formula it feeds divides by `@household_size.bangladesh`, which is 4.1. On the model's own household the same profit is about $10,500 a person, or 11× the survey mean ($1,819 × 0.52 = $946). With 4.1 and 9×, the household consumes about $34,900, less than the profit the anchor cites. | facts/household_size.json: bangladesh 4.1. ERSS §5.2: "profit of BDT 4,761,000 (USD 43,187)". | Redo the anchor with the shared household: best 11, range 5–30. Change "a household of five" to "the shared household of 4.1". | 0.3351 → 0.3190 (−4.8%) (`v1_hh41_multiple.json`) |
| L2 | low | units | `kilns_changed`, `spillover_per_trained_kiln` | The spillover row counts kilns that *took up* the practices: the 8 control kilns that adopted after learning from trained kilns. But `kilns_changed` multiplies those kilns by `co2_cut_per_kiln_season`, which already includes `adoption_if_trained` (0.65). So the spillover kilns are cut a second time for not adopting, both for tonnes and for savings. | NBER w32794 p. 4–5: "Of the 18 control kiln adopters, eight sought to learn more … from other intervention kilns". | Set `kilns_changed = kilns_trained * (1 + spillover_per_trained_kiln / adoption_if_trained)`, or give the spillover its own term at `co2_cut_per_adopter`. Relabel the row "kilns that adopt the practices from a trained kiln". | 0.3351 → 0.3515 (+4.9%) (`v2_spill_adopters.json`) |
| L3 | low | sensitivity (I2) | `variable_costs_later_years`, `kilns_per_season_full_size` | The variable costs are "sized for the same number" of kilns, but they are drawn independently of it. A draw with 475 kilns and $60,000 costs about $126 a kiln, against the trial's $486. The tornado therefore overstates the reach's swing (0.168–0.531). | Model rows. NBER p. 8: "about USD $486 … per treatment kiln". | Add `cost_per_kiln_trained` (judgment, $433, $250–700, the trial's $486 as anchor) and set `variable_costs_later_years = kilns_per_season_full_size * cost_per_kiln_trained`. | Best unchanged (0.3352). The reach's swing narrows to 0.189–0.469 (`v5_cost_per_kiln.json`). |
| L4 | low | presentation | write-up "Biggest uncertainties" → "Whether the trial carries over" | The write-up still says "a charity's trainers are not the trial's engineers" as part of the trial's validity. The model now puts that under the missing-data discount, not under `evidence_adj` (round 1 L1). | `evidence_adj` explainer | End the bullet with "… and a charity's trainers are not the trial's engineers, which the missing-data discount carries." | none |
| L5 | low | presentation | generated/distributions.json | Preflight: the stored simulation is out of date, so the page's range may not match this model. | preflight-r2.txt | Run `npx tsx scripts/summaries.ts`. | none (page range only) |

Round 1's lows that were left undone are the builder's call, and this round does not reopen them: L5 (the url is the incubator's homepage, because the blind rules forbid the idea's own page), L8 (the saving is kept in USD) and L9 (the anchor for `programme_share`, which does not move the result).

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `co2_cut_per_adopter` | https://www.nber.org/papers/w32794 (round 1's text of the PDF) | verified | "among compliers of 382 tons (20.1%, 95% CI: [105,660] …) (Fig. 3A and Table S12)". Table S12: "Adopted Intervention -382.26". |
| `adoption_if_trained` | same | verified | "66.3% of kilns in the technical arm (59 of 89 kilns) and 64.2%" (120/184). Second season: "up to 73.2% in the technical arm and 74.4% in the technical+ arm" (Fig. S1). |
| `owner_saving_per_adopter` (anchor) | same | verified | "or by BDT 4.35 million among compliers (USD 37,153; 95% CI: [1.1,7.6] … Table S15)". The $26,000 best guess is a judgment for coal prices nearer the usual. The Daily Star's prices (Tk 18,000 against Tk 32,000, with the taka's fall) put an ordinary year at about 0.7–0.8 of the trial season in USD, so it is consistent. |
| `fuel_share` (new quote) | same | verified | "opted not to incorporate sawdust" p. 7 |
| `spillover_per_trained_kiln` | same | verified | "Of the 18 control kiln adopters, eight sought to learn more" (see L2 on how the number is used) |
| `kilns_per_season_full_size` | https://icimod.org/success-stories/chapter-5/pakistans-brick-kiln-makeover | verified (fetched in round 1) | The quote now matches the page's words. |
| `owner_consumption_multiple` | https://doi.org/10.1016/j.erss.2024.103738 | verified in round 1 | Profit USD 43,187 (§5.2). The arithmetic is L1. |
| `@household_size.bangladesh`, `@survey_consumption.survey_to_na_bgd` | shared facts | read, not re-checked | 4.1 and 0.52 |

Blind-rule notes: round 2 opened no new web page. It used round 1's saved text of the NBER paper (revised March 2025) and the sandbox's own files. It read no builder's notes, no incubator or funder report, no page of an organisation running the idea, nothing from charityevals.org and no J-PAL page.

## Drivers
1. `$mobiliser_share` (shared, 0.3): 0.056–1.117.
2. `$win_years_counted` (shared, 5): 0.072–1.023.
3. `$missing_data_discount` (shared, 0.5): 0.067–0.670.
4. `kilns_per_season_full_size` (judgment, 300, 150–475): 0.168–0.531. It is anchored on the trial's one season and on ICIMOD's pace. A team-capacity anchor (kilns per engineer per season from the trial's staffing) would improve it most, together with L3.
5. `co2_cut_per_adopter` (observed, IV 382 t, CI 105–660): 0.173–0.498. Sourced.
6. `kiln_deaths_per_year` (estimate, 6,000): 0.226–0.554. One national figure. A second named source would narrow it.

The owners' savings are 33% of the result (0.3351 → 0.2237 without them, `v3_no_owner.json`), which matches the 0.33 in the gaps. Valued linearly rather than on the log scale, the result would be 0.3728 (`v4_linear.json`). The log form follows the cash-income recipe for a gain this large. The result is at 1.02× the global-health median, so there is no peer-gap finding. The 20% of draws at zero is the charity closing (I4, direct form), which is correct.
