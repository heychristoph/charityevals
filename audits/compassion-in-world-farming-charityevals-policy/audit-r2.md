# Audit: compassion-in-world-farming-charityevals-policy, round 2 (scoped verification)
Result: 0.08048 ced/$ = 0.0002135 years of healthy life per 1,000 dollars (range −0.001602–0.004711, 45% of draws at or below zero, as audit-model prints them: the page's); cause median 0.001206 (×0.18). Round 1: 0.0000352. Verdict: pass.
Model-sha: 5c476c7ba49edc5dbdffcfcfde40584fa7affe7cfc80cc211eb497794c2e7562
Rules: 0.9.1
Scope of this round: round 1's highs and mediums, the changes made for them (commit bfd40472), and any new high or medium those changes introduced. That includes the two new shared facts this model now reads (`compliance_costs.cage_free_cost_per_hen_year_eur`, `farm_animal_laws.england_cage_ban_year_share_all_groups`), which The Humane League's owa-grants also reads. The fixes touched top-5 drivers and the sign, so this is a full-strength round.
Preflight (/tmp/build/compassion-in-world-farming/preflight-r2.txt): pass. The lows are the known out-of-date simulation and five "net near zero" simulation lines, which are true: the result is a small difference of large terms. audit-model: 0 findings, invariants clean.
Previous round: audit-r1.md (3 high, 4 medium, 3 low).

Branch nets at the defaults (ced/$, scratch run; animals, minus compliance costs, minus the cage-free hens' extra emissions):

| Branch | Net |
|---|---|
| England hens | +0.030 |
| EU hens | +0.133 |
| England crates | −0.004 |
| EU sows | −0.079 |
| Sum | 0.0805 |

The sum matches the headline. Note: the builder's change list gives 0.000186 for this model; the model as committed gives 0.0002135 (see low 3).

## Round 1 findings
| # | Severity | Finding | Status | Evidence |
|---|---|---|---|---|
| 1 | high | Other campaigns line unmodelled | resolved | As in the corporate receipt (round 2): the line points at compassion-in-world-farming-charityevals-other, with its own cost share (0.4). This model's gap entry is gone. Fish welfare at slaughter left this model's catch-all (`unmodelled_benefits_adj` 0.10 → 0.08, high 0.30 → 0.25) and is now a modelled branch of the other model, so it isn't counted twice. |
| 2 | high | `eu_caged_hens`, `eu_hens_total` out of date | resolved | `eu_caged_hens` is now 135,200,000 (2025), with the passage quoted (verified in round 1). The 391.6m total now sits inside the shared per-hen fact. The write-up and labels say 2025. |
| 3 | high | EU hen cost typed in the model; England costed 9× lower | resolved | New shared `compliance_costs.cage_free_cost_per_hen_year_eur` (estimate €5.31 / 7.96 / 13.27) = Eurostat 2025 €20,788.14m / 391.6m hens × 10/15/25%. API p. 4 verified: "Van Horne and Bondt (2023) estimate that production costs in barn or aviary systems are 15% higher than in enriched cages … Our higher-cost scenario tests a 25% increase"; the scenario table gives 10/15/25%. `eu_cost_per_hen_eur` reads it, and `ukban_compliance_uov` costs the hens moved (`uk_caged_hens × ukban_share_still_caged × ukban_share_covered`, the same hens as the gain) at it, × `@fx.usd_per_eur_2025`, over the UK payer base. The Defra bound is kept as reference, with the reason it is a lower bound on one part of the cost (2.21: everyone who bears the cost). In THL owa-grants, `ukban_compliance_uov` is the same formula over the same hen rows; its headline is 0.002887 → 0.002875 (verified). The fact is read by nothing else in a formula. |
| 4 | medium | Free-farrowing cost base unverified | resolved | Re-sourced to Malak-Rawlikowska et al. 2024 (mdpi.com/2077-0472/14/2/187), verified: "We anticipate a 27% rise in production costs per sow … from 354 EUR/sow in the base year scenario of 2021 to 449 EUR/sow in Scenario S4modified", the breeding unit's selected variable costs plus depreciation; "by 43% in [S2no-conf]" (≈ +€152), consistent with the €180 high. Best €95, range €60–180, kind estimate. |
| 5 | medium | One single event for hens and sows | resolved | Split into `eu_p_law_hens` (0.35; 0.12–0.6) and `eu_p_law_sows` (0.2; 0.05–0.45), both `single_event: {with: "eu_cage_laws"}`, each read by its own raw and compliance rows (`eu_compliance_uov_hens`, `_sows`). Re-anchored: AHDB (30 Sep 2026) verified, "phase out cages … for laying hens and broilers by end of 2026 … followed by a similar proposal covering pigs transitioning from crates to pen systems by Q2 2027"; vegconomist (5 Nov 2026) verified, no reference to either in the 2027 work programme, and the poultry proposal "may still" come in December. A search found no proposal published as of 8 Dec 2026. |
| 6 | medium | `eu_sows` unsupported | resolved | 10,291,000 (December 2025), with the table row quoted (verified in round 1). |
| 7 | medium | Summary hides each species' sign | resolved | The summary and "What drives the result" now say the hen bans are a net good and the crate laws a net harm. Confirmed at the defaults (table above). |
| 8–10 | low | — | done (not re-opened) | `eu_share_still_caged` re-anchored to 2025. The shared England year-share fact is read by CIWF (× `ukban_ciwf_share_of_year` 0.35 = 7%) and THL (× 0.15 = 3%); both defaults are unchanged, and the two together are half a year's credit, well under 100%. The write-up records round 1. |

## New findings
| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | low | structure | `eu_p_law_sows`, `eu_p_law_hens` | The explainers and write-up say "a sows' law comes only with a hens' law". With `single_event: {with}` (one shared draw), that holds only when the drawn sows' chance is at or below the hens'. The ranges overlap (sows up to 0.45, hens down to 0.12), so in some draws the sows' law happens without the hens'. | Either write `eu_p_law_sows = eu_p_law_hens × eu_p_sows_given_hens` (a judged conditional, about 0.57, 0.2–0.9), keeping the shared draw, or drop the claim from the text. | 0 at the defaults; range only |
| 2 | low | source | `@compliance_costs.cage_free_cost_per_hen_year_eur` | The fact's quote is API's 0.3% price-rise line, not the passage the 10/15/25% gaps come from. | Quote p. 4: "Van Horne and Bondt (2023) estimate that production costs in barn or aviary systems are 15% higher than in enriched cages … Our higher-cost scenario tests a 25% increase" (and the scenario table's 10%). | 0 |
| 3 | low | presentation | build change list | The change list gives this model's new headline as 0.000186; the committed model gives 0.0002135. The write-up uses `{{result}}` and isn't affected. | Re-run `npx tsx scripts/summaries.ts` (the preflight's out-of-date simulation) and quote the committed figure in the PR. | 0 |
| 4 | low | comparability | ai-consultation-engagement-charityevals (`cost_per_sad_hen` explainer, `share_of_animals_touched` explainer) | That model's text still uses Defra's £3m bound as England's cage-ban cost per SAD (about $0.24) as a cross-check. The shared facts now call that bound a lower bound on one part of the cost. No formula reads it. | Point that cross-check at `cage_free_cost_per_hen_year_eur` (or say "Defra's business-cost lower bound"). | 0 (another model's text) |

No new high or medium. The Humane League owa-grants moves −0.44% through the shared facts, as described. Its audit receipt (round 7) was already out of step with its model before this build (the change list's restamp refusal), so it needs a scoped round of its own. That is not a finding against this model.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| @compliance_costs.free_farrowing_cost_per_sow_year_eur | https://www.mdpi.com/2077-0472/14/2/187 | verified | 354 → 449 EUR/sow (S4modified, +27%); +43% in S2no-conf; 6–10% of total cost per piglet. |
| @compliance_costs.cage_free_cost_per_hen_year_eur | https://www.animalpolicyinternational.org/_files/ugd/71ce25_663c9ebe1509429e8cfc42b91d2a5b24.pdf | verified | p. 4: 15% over enriched cages (Van Horne and Bondt 2023), 25% stress test; table 10/15/25%. Eurostat €20,788.14m and the Commission's 391.6m hens were verified in round 1. |
| eu_p_law_hens, eu_p_law_sows | https://ahdb.org.uk/news/eu-strategy-on-livestock-and-protein-explained | verified | Hens and broilers by end 2026; pigs, crates to pens, by Q2 2027. |
| eu_p_law_hens, eu_p_law_sows | https://vegconomist.com/politics-law/end-the-cage-age-proposals-left-out-european-commissions-2027-work-programme/ | verified | 2027 work programme (4 Nov 2026) omits both; the poultry proposal may come in December; no explanation for pigs. |
| eu_caged_hens, eu_sows | Commission documents (round 1) | verified in round 1 | The values now match the round-1 readings. |

## Drivers
Top inputs (tornado): daly_per_sad, chicken_vs_person, @sad_factors.sads_per_hen_year_enriched_to_aviary, @public_funds.compliance_cost_payer_multiple, uov_per_daly, eu_p_law_hens, deaths_per_tco2e, @compliance_costs.cage_free_cost_per_hen_year_eur, eu_p_law_sows, discount_rate, @compliance_costs.free_farrowing_cost_per_sow_year_eur. Each of the first eight can flip the sign within its range. The result rises with the hens' chance and falls with the sows'. What would most improve the model is the Commission's impact assessment, if it publishes one with the hens' proposal: its cost per hen and its expected adoption.

Re-stamped (8 Dec 2026): round-2 lows fixed as text only: the hens' and sows' laws are described as one shared draw, without the claim that a sows' law comes only with a hens' law; the shared per-hen cost fact now quotes API p. 4; write-up records round 2. Mechanical: headline unchanged, against HEAD.

Re-stamped (8 Dec 2026), rule ecosystem-earth-systems: Rules 0.10.0 merged from main: the tonne conversion's tipping factor and species term (bridge rows only, via the rule scripts). Mechanical: headline 0.0002135 → 0.0002076 (−2.8%), 2 rows changed, against 4a8c815c.
