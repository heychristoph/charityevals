# Audit: advocacy-for-used-lead-acid-battery-idea-charityevals, round 2

Result: 4.525e-5 uov/$ = 0.0181 years of healthy life per 1,000 dollars (range 0.000–1.19, 79% of draws at or below zero, as audit-model prints them: the page's); cause median 0.325 (×0.056). Verdict: **pass**.
Model-sha: 041ed79229fb9c68a3c977cd7602e9d9daa36b83594b08c0e5f455d2290541f9
Rules: 0.5.11
Scope: unchanged from round 1. This is an idea with no accounts, so the programme is our own version: a new charity in Bangladesh campaigning for the pending amendment of the 2006 battery rules (licensing and a take-back duty) and for enforcement, on a five-year budget of $1,698,000. It is named as ours in the summary and write-up.
Preflight: pass (no blocking lines). Two lows remain. The shared net-cost fact alone moves the result ×2.10 / ×−0.92 across its range, which is expected for a sign-setting judgment. The stored simulation is out of date (round 1's #10, still open).
Previous round:
- #1 (high, others' work claimed): **resolved.** `counterfactual_adj` is now 0.6 (0.35–0.85) and `attribution_share_shared` 0.4 (0.2–0.6). Both cite the Pure Earth January 2024 report (FFEM and FCDO grants) and the 20 February 2025 blog post (MoU of 21 January 2025, running to 2030). The explainers, the summary and the write-up's "Existing work" now name the programme and claim only the charity's addition.
- #2 (high, net cost typed per model with a best guess of zero): **resolved.** The figure is now the shared fact `@compliance_costs.bgd_ulab_formalisation_net_cost_usd_per_tonne_lead`: a signed judgment, best −100, range −300 to +250, with the recovery-gap and VAT-wedge reasoning and its three anchors. `net_cost_usd_per_tonne` reads that fact. The arithmetic checks: 15% VAT on $1,200–1,500 a tonne of lead is $180–225, and half of it is about $100. A recovery gap of about a quarter at roughly $2,000 a tonne is about $500.
- #3 (medium, "in expectation"): **resolved.** The phrase is gone from the summary and from the write-up's Summary. Both say that most outcomes are zero. (The story's step "spared per dollar, in expectation" describes a count multiplied by `p_success`, so it is correct there.)
- #4 (medium, the draws sentence): **resolved.** The write-up now reads "About three draws in four are zero ... A few per cent are negative". A fresh simulation gives 79.3% of draws at or below zero, against 1 − 0.8 × 0.3 = 76% exactly zero, so about 3% are negative, and the 5% quantile is zero.

Checked against the changes:
- The summary's figures hold at the best guess. The tornado is linear in the net cost: about 0.0000995 years per $1,000 for each dollar a tonne. The −$100 saving is therefore 0.0099 of the 0.0181 (55%, "about half", and the gaps row's 0.55). The breakeven is 0.0082 / 0.0000995 ≈ $82 a tonne ("about $80").
- The new rows introduce no new high or medium.
  - `iq_evidence_adj` (0.8, 0.5–1) names its validity questions and sits only on `earnings_value_per_birth`, and `evidence_adj` is 1.
  - `tonnage_moved_share` (0.35, 0.1–0.6) is a ranged judgment with its reasoning.
  - `compliance_cost_uov` divides `implementation_adj` and `evidence_adj` out of `total_adj` and keeps the counterfactual, credit (with `mobiliser_share`, as INV-22 needs), success and missing-data steps.
- Page figure: with a fresh simulation loaded, as the site loads it, the headline is 0.0030 years per $1,000 at the default `$long_shot_value` (3). It is −0.0046 at 1 and 0.027 at 10. The simulated mean is 0.90× the best guess. The headline is higher than round 1's 0.0011 because the shared net cost is now a saving at the best guess. It comes from the single events (`p_success`, `organisation_success`), not from a fault.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | structure | generated/distributions.json | The stored simulation is still flagged as out of date (round 1's #10). The page reads it until the rebuild. | Preflight low; fresh run: zero share 0.793, mean 0.90× best. | Run `npx tsx scripts/summaries.ts` before publishing. | none on the best guess; page headline 0.0030 once stored |
| 2 | low | structure | tonnage_moved_share, implementation_adj | The two are drawn independently, so some draws end more exposure than the tonnage they move: for example, 0.1 moved against 0.5 ended. The explainer says the moved tonnage is larger than the exposure ended. | Ranges 0.1–0.6 and 0.08–0.5 with no link. | Write the compliance row's share as `implementation_adj × tonnage_vs_exposure_ratio`, with a ranged ratio (best 1.4, 1–2.5). Or state in the explainer that the two are drawn apart. | none at the best guess; small in the simulation |
| 3 | low | presentation | write-up, "How this model was checked" | It says "The independent audit's rounds are listed below", but none are listed yet. The builder says it will fill this in after the audit. | Write-up text. | List rounds 1 and 2 with their findings and fixes. | none |
| 4 | low | presentation | theoretical.url | Round 1's #9 is left as it was in this blind run: the link is the site's own page, not the incubator's idea page. | build-idea-cea step 3. | In a non-blind build, set it to the incubator's idea page. | none |

### Peers (note, not a finding)
audit-model's far-below flag (×0.056 of the global-health median) has the same cause as in round 1: reach. About 14,000 births a year near the sites, against a whole country's births for a national paint or food rule, × a 0.3 chance of a win and a 0.25 share of exposure ended. The evidence supports it: about a million people live near the sites (verified in round 1).

### Blind-rule notes
- The Pure Earth blog post was re-fetched to verify the new rows' quotes. Its `datePublished` is 2025-02-20. The live page also carries a later `dateModified` (2026-06-16) and a sidebar date of March 2026. The Wayback Machine's closest snapshot is July 2025, with none before the cutoff. The quoted passages (the MoU of 21 January 2025, "effective through 31 December 2030", "Supporting the formalization of the informal battery recycling sector") are the post's own content, and round 1 read the same page.
- No incubator report on this idea, no charityevals.org page, and no organisation founded to run the idea was read.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| attribution_share_shared; counterfactual_adj (note) | https://www.pureearth.org/bangladesh-steps-up-efforts-to-combat-lead-pollution-a-pivotal-agreement/ | verified | Published 2025-02-20. "Economic Transition: Supporting the formalization of the informal battery recycling sector"; MoU signed "January 21st, 2025", "effective through 31 December 2030". |
| counterfactual_adj | https://www.pureearth.org/wp-content/uploads/2024/01/Global-Lead-Program-achievements-2020-2023-Jan_2024.pdf | verified (round 1, p. 13) | FFEM €839k "to reduce lead pollution and exposure from informal ULAB recycling in Bangladesh"; FCDO/SMEP £304k for an economic model and policy recommendations. Together about $1.3M. |
| @compliance_costs.bgd_ulab_formalisation_net_cost_usd_per_tonne_lead (fact added) | Oeko-Institut 2016 p. 8; ESDO/UNEP 2021 pp. 10, 13; Renewable Watch 9 June 2022 | verified (round 1) | The quotes match the ones round 1 verified. The best and range follow the reasoning round 1 proposed. |

## Drivers
1. `@compliance_costs.bgd_ulab_formalisation_net_cost_usd_per_tonne_lead`: a shared judgment that sets the sign and is about half the result at its best. A costed comparison of formal and informal margins in Bangladesh would settle it. The FCDO-funded economic model of the sector is the likely source.
2. `$mobiliser_share`, `$win_years_counted`, `$missing_data_discount` and `$discount_rate`: shared sliders.
3. `p_success` (0.3, 0.1–0.55): a judgment with no base rate. It is now read as winning beside Pure Earth's MoU programme.
4. `attribution_share_shared` (0.4) and `counterfactual_adj` (0.6): judgments anchored on Pure Earth's funded programme (sourced).
5. `tonnage_moved_share` (0.35) and `implementation_adj` (0.25): judgments. A reference class of enforcement drives against informal ULAB smelting would tighten both.
