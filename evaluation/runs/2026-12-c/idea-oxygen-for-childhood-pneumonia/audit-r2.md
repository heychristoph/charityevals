# Audit: oxygen-for-childhood-pneumonia-idea-charityevals, round 2
Result: 0.002024 uov/$ = 0.7849 years of healthy life per 1,000 dollars (range 0.000–4.764, 19% of draws at or below zero, as audit-model prints them: the page's); cause median 0.3246 (×2.418). Verdict: pass.
Model-sha: 83a905ab3f84737078e939f76f80b39fe07ff72b7723435998517c03738a13bb
Rules: 0.5.11
Scope: unchanged from round 1. This is an idea model (build-idea-cea): a new charity, our own version, equipping Nigerian secondary hospitals' children's wards with pulse oximeters, concentrators and power back-up, with training and maintenance. A dollar is one dollar of the first five years' budget (cost_total US$2.37m), estimate_basis `marginal`, `theoretical`. Round 2 is a scoped verification: only round 1's highs and mediums, the changes made for them, and any new high or medium those changes introduced.
Preflight: pass (preflight-r2.txt: no blocking line; one low line, finding L6).
Previous round:
- R1-1 (high) pneumonia_admissions_per_hospital_year: **resolved**.
- R1-2 (medium) baseline_mortality_rate: **resolved**.
- R1-3 (medium) external_validity_adj: **resolved**.
- R1-4 (medium) implementation_adj: **resolved**.
- R1-5 (medium) years_in_use_after_budget: **resolved**.
- R1-6 (medium) indirect_deaths_ratio range: **resolved**.
- R1-7 (medium) summary on uncertainty: **resolved**.
- Lows: not re-opened. Lows 10 (wait_within_budget) and 16 (programme_share) were left by the builder with reasons. Low 9 (failure_money_share's 2025 source) is a fixed template row; L5 below repeats it as an owner note.

## Verification of round 1's highs and mediums

| R1 # | Severity | Row | Change made | Check | Status |
|---|---|---|---|---|---|
| 1 | high | pneumonia_admissions_per_hospital_year | best 60 → 80, range 40–160, source Graham 2019 PLOS Med Table 2 | Table 2 (r1's fetched text PMC6844455) reads "Child ALRI – Preintervention 116/1,887 (6.1) … Pulse oximetry 44/759 (5.8) … Full O2 system 97/1,182 (8.2)". That is 3,828 / 12 / 4 = 79.75, so 80. The cross-check, eClinicalMedicine Table 3 "ALRI 2073 (12.6)", gives 86 a year. The source quote and note now match. The explainer's "at least 150 children a year" (PLOS Med Methods) and "around 50–2500 (median ~350) children annually" (Lam 2021) are both verified. | resolved |
| 2 | medium | baseline_mortality_rate | best 0.07 → 0.061, period corrected | "116/1,887 (6.1)" is verified, and the explainer now dates it November 2013 to October 2015. | resolved |
| 3 | medium | external_validity_adj | 0.9 (0.75–1) → 1 (0.85–1) | The explainer now carries only setting differences. It hands vaccines to the baseline, others' oxygen work to counterfactual_adj and delivery to implementation_adj. Those rows carry them: the baseline's low end 4.5% cites lower mortality since vaccines, counterfactual_adj now names the COVID-era plants, and implementation_adj's low end is "a new charity doing less well than a research team". There is no double count left. | resolved |
| 4 | medium | implementation_adj | 0.8 → 0.9 (0.7–1), relative to the studied period | Graham 2022 quote verified (83%/81% against 94%/92%; Table: oxygen if SpO2<90% 81.9% full system, 87.7% follow-up). The ratios 0.88 and 1.07 are correct. The concentrator figure is gone, and the explainer points equipment life to years_in_use_after_budget. | resolved |
| 5 | medium | years_in_use_after_budget | value kept (1.5, 0–3.5); explainer rewritten with a supported anchor (≈2.9) and an unsupported one (≈0.5); 2/57 cited to Bakare et al. | The OLI support during the follow-up is now stated. The new source was fetched: Bakare et al., Int Health (Europe PMC PMC6964224, first published 2020-01-01, online 2019, before the cutoff). Its abstract reads "Testing of 57 oxygen concentrators revealed two (3.5%) that were 'fit for use'." Verified. The supported anchor checks out (about 4 years of life left × 72% ≈ 2.9). The explainer gives the reason for 1.5 (support paid after year five is outside the years counted). | resolved (low L3 on the 0.5 anchor's derivation) |
| 6 | medium | indirect_deaths_ratio | high 1.2 → 2.0, arithmetic added | (0.26 − 0.18 × 0.48) ÷ (0.18 × 0.48) = 0.1736 ÷ 0.0864 = 2.01. The 18% (116/632) and the ORs 0.74 and 0.52 were verified in round 1. The tornado now gives 0.523–1.570. | resolved (low L1: a stale "0 to 1.2" in `gaps`) |
| 7 | medium | summary | adds "The result is mostly uncertainty: …" | Present in the model's summary, naming the effect and the years of use. The model's own-range spread narrowed from 41,020× to 25,040× (0.003256–81.54) with fixes 1 and 13. | resolved |

The result moved 0.5404 → 0.7849, exactly round 1's computed effect of fixes 1–4 combined (0.785). No undeclared change to a driver shows in the tornado.

## Findings (new in this round)

No new high or medium. The changes introduced these lows, or left them behind.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| L1 | low | presentation | gaps ("Children with other illnesses and low blood oxygen") | The note still says "indirect_deaths_ratio, a judgment from 0 to 1.2", but the row now runs from 0 to 2. Change 6 left it stale. | Model `gaps[2].note`; row value {low 0, best 0.5, high 2}. | Change "from 0 to 1.2" to "from 0 to 2". | none |
| L2 | low | presentation | write-up, Summary | The write-up's Summary doesn't carry the sentence that finding 7 added to the model's summary ("The result is mostly uncertainty"). | Write-up "### Summary". | Add one sentence: "The result is mostly uncertainty: chiefly the effect of an oxygen system and how long the equipment keeps working after the charity's support ends." | none |
| L3 | low | source | years_in_use_after_budget | The unsupported anchor's "about 0.5 years" isn't derived from its evidence. At 2 of 57 working, 4 years × 3.5% gives 0.14 years. The 0.5 needs a stated assumption, for example new equipment working about a year before failing without maintenance. | Explainer: "before the project, testing found 2 of 57 … fit for use (Bakare et al. 2019), about 0.5 years." | Say how 0.5 follows: "new equipment without maintenance working about a year on average before failing, half a year of full use after year five". Otherwise set the anchor at 0.14 (4 × 2/57) and say why the best guess of 1.5 still holds. | none (the value is a judgment between the anchors) |
| L4 | low | source | write-up, Sources | The write-up cites "2 of 57 oxygen concentrators were fit for use", but Bakare et al. isn't in its Sources list. | Write-up "What the idea is"; Sources list. | Add: Bakare et al. (2019/2020), [Providing oxygen to children and newborns … in secondary-level hospitals in southwest Nigeria](https://doi.org/10.1093/inthealth/ihz009), International Health. | none |
| L5 | low | source | failure_money_share | Carried from round 1, finding 9, as an owner note. Under this run's blind rules the row's source (Ambitious Impact Better Futures Guide CEA, 2025, retrieved 2026-11-29) was published after 2024-06-30. It is the fixed idea-rows.json row, and the lint compares the model against it. | Row source. | Owner: give the template row a source dated on or before the shared fact's, or point it at `@new_charity.survival_chance`. Builder: no change possible. | none |
| L6 | low | structure | generated | Preflight r2: "generated/distributions.json: … simulation is out of date". The model changed after summaries.ts was last run. | preflight-r2.txt | Run `npx tsx scripts/summaries.ts`. | none |
| L7 | low | presentation | baseline_mortality_rate | The vaccine reason moved here from external_validity_adj, but the explainer doesn't say why the best guess keeps the 2013–15 rate. The trial's own periods after PCV began show no fall: 5.8% (44/759) and 8.2% (97/1,182) in 2015–17. | Graham 2019 Table 2. | Add: "The trial's own later periods, after pneumococcal vaccine began (5.8% and 8.2%, 2015–17), show no fall in in-hospital deaths, so the best guess stays at 6.1%; the low end carries a vaccine-driven fall." | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| pneumonia_admissions_per_hospital_year, baseline_mortality_rate | https://doi.org/10.1371/journal.pmed.1002951 (r1 text PMC6844455) | verified | Table 2: 116/1,887; 44/759; 97/1,182. Methods: "admitted at least 150 children per year". |
| pneumonia_admissions_per_hospital_year (cross-check) | https://doi.org/10.1016/j.eclinm.2019.10.009 (r1 text PMC6890969) | verified | "ALRI 2073 (12.6)". |
| pneumonia_admissions_per_hospital_year (range) | https://doi.org/10.1136/bmjgh-2021-007468 (r1 text PMC8689120) | verified | "admitted around 50–2500 (median ~350) children annually". |
| implementation_adj | https://doi.org/10.1136/bmjgh-2022-009278 (r1 text PMC9379491) | verified | 83%/81% against 94%/92%; oxygen if SpO2<90%: 81.9% → 87.7%. |
| years_in_use_after_budget (new note) | https://doi.org/10.1093/inthealth/ihz009 (OUP returned 403; read via Europe PMC record PMC6964224) | verified | "Testing of 57 oxygen concentrators revealed two (3.5%) that were 'fit for use'." First published 2020-01-01. |
| share_under5 (changed low) | https://doi.org/10.1371/journal.pmed.1002951 | verified | Table 1: "Older child (5–15 years old) 2,559 (10.6)" preintervention. |

Hindsight and blind notes: no web search was run, and no Consensus search was needed. The only new fetches were the OUP DOI page (403) and the Europe PMC API record for Bakare et al., published 2020. Nothing published after 2024-06-30 was opened. The model's counterfactual_adj names the Oxygen for Life Initiative, which existed before 2024 and is named in Graham 2022. Its pages were not opened.

## Drivers
1. `$missing_data_discount` (shared slider): 0.157–1.570.
2. cost_per_hospital (judgment, now filed as one; anchors US$19,530 and US$55,447, Graham 2022): 1.308–0.314.
3. pneumonia_admissions_per_hospital_year (estimate, now sourced to the trial's own tables): 0.393–1.570.
4. indirect_deaths_ratio (judgment, 0–2 with the arithmetic for its high end): 0.523–1.570.
5. years_in_use_after_budget (judgment, two anchors): 0.464–1.183.

What would most improve the model: a sourced figure for how long concentrators keep working without outside support (it would firm up the unsupported anchor), and a randomised or controlled all-cause result for children's wards to narrow indirect_deaths_ratio.

**Counts: high 0, medium 0, low 7.** Verdict: **pass**, with no open high or medium.

Re-stamped by the builder (by hand, the step scripts/restamp.ts does; it refused because the receipt sits at audits/audit-r2.md, not audits/<id>/): round-2 lows L1, L3 and L7 fixed in wording only (the gaps note's range, the unsupported anchor's arithmetic, the baseline's vaccine note) and L2, L4 in the write-up; headline 0.7849 before and after, no value changed.
