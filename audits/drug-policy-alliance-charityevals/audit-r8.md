# Audit: drug-policy-alliance-charityevals, round 8 (scoped verification of commit d88b5fcc)
Result: −1.296e-6 daly/$ = −0.001296 years of healthy life per $1,000 (range −0.00398 – 0.00056, 79% of draws at or below zero, as audit-model prints them); cause median 0.5695. Verdict: fix needed.
Model-sha: 224db94e19fea013627c1c0125b6263adbdc5561036fb2633b6428820fea74cf
Rules: 0.5.8
Scope: only ue_m110_backlash, its use in m110_uov and wellbys_bridged, unmodelled_benefits_adj's explainer, the summary, the write-up and the Stateline resource. Programmes and years unchanged (FY2021–FY2025).
Preflight: pass (lows only).
Previous round: r7's findings resolved; no open high or medium.

Arithmetic: the backlash multiplies Measure 110's arrest terms only, (1 + ue_arrest_family + ue_m110_backlash), after the branch's adjustments and DPA's share. It does not touch the overdose-harm term. Result −0.001291 → −0.001296, as stated. No double count with m110_od_harm_uov (a different harm) or the arrests ended (Oregon only).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | high | structure | ue_m110_backlash | A setback the win itself provoked is a backfire, and 2.16 says "Failure, no effect and backfire stay in the main chain." The row is tagged `side_effect: added`, so the side-effect slider can turn it off. The rights-advocacy family text ("Losses and backlash: a negative share in unmodelled_benefits_adj") and about 20 other models tag backlash the same way. That conflicts with 2.16, which is the rule. | docs/normalization.md 2.16; rights-advocacy.md lines 50, 84 | Remove `"side_effect": "added"` from ue_m110_backlash, relabel it "Backfire: …", and move it in the write-up from "Side effects. Five things…" to the Measure 110 branch (back to "Four things"). Owner note: amend rights-advocacy.md lines 50 and 84 to "a main-chain negative row (2.16)". The same re-tag is owed by the other backlash rows (e.g. ue_backlash, *_ue_backlash, @democracy.*_backlash readers). | none at the defaults; at side-effect weight 0: 0.000752 → 0.000747 |
| 2 | medium | source | ue_m110_backlash (source, explainer); write-up side-effects bullet | Mismatch: the quoted line is about Washington's own backlash, not Measure 110's. Stateline: "The reaction to Washington's brief experiment with lesser penalties … proved too politically fraught … Donors who had supported a statewide ballot measure similar to Oregon's were spooked by the backlash." Washington's 2023 gross-misdemeanour law was "in response to a 2021 Washington Supreme Court decision" (State v. Blake). Maine's bill failed in 2021, before Measure 110's troubles. Only "a prospect likely to slow movements in other states" and Rep. Nosse's "efforts … probably don't launch" tie the setback to Oregon. | Stateline via Corvallis Advocate, fetched 2026-12-01 | Quote "Now, the Oregon law faces significant overhaul or repeal, a prospect likely to slow movements in other states" in the source. Drop Washington's donors, its 2023 law and Maine's 2021 bill from the explainer and the write-up. Keep −25% (−100% to 0) as a judgment, naming its anchor as the Stateline forecast. | none (text) |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| ue_m110_backlash | corvallisadvocate.com (Stateline, 12 Sept 2023) | mismatch | the quote is real but about Washington's post-Blake experiment; the Oregon tie rests on "likely to slow movements in other states" |

## Drivers
Unchanged: side_effect_weight, can_traffic_deaths_per_million, mobiliser_share, missing_data_discount, win_years_counted. The new row is under the top 10 (−0.4% of the result).
