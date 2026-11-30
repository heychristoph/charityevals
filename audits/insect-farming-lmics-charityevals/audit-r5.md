# Audit: insect-farming-lmics-charityevals, round 5
Result: 19.63 ced/$ = 0.002241 years of healthy life per 1,000 dollars (range -0.02434–0.08664, 68% of draws at or below zero, as audit-model prints them: the page's); cause median 0.000152 (×14.8). Verdict: pass.
Model-sha: b3a90aaf5146e2502dd7bec5e14144e269be493da01df9acdf8815a6a4cca07c
Rules: 0.5.5 (`scripts/rules-version.ts --check`: rules changed since 0.5.5; finding 3)
Scope: unchanged (an idea model: a new advocacy group in Kenya against public subsidies, donor funding and eased licensing for black soldier fly farming); scoped verification of commit a872f298 only (round 4's medium, the changes for it and the wording lows).
Preflight: pass (no blocking line). Lows only: the same five simulation lines as round 4 (`@public_funds.compliance_cost_payer_multiple`, `subsidy_chance`, `@public_funds.lmic_consumption_tax_payer_multiple`, `net_surplus_share`, `@public_funds.mcpf` each swing the result across zero: a net of opposing terms), the missing simulation and stale usage.json (`npx tsx scripts/summaries.ts`).
Previous round:
- 1 (medium, `net_surplus_share` weighted on the old value base): resolved. The explainer now weights by Table 9's sales shares and states the arithmetic; the best guess is re-judged from it (5% → 7%), see below.
- 2 (low, `recipient_uov_per_dollar` citation): resolved. Cites 2.20 (recipients' gain less payers' cost) and 2.21 (consumers and owners), and says why 2.23's firm clause does not apply (a subsidy on existing sales buys nothing the model counts).
- 3 (low, text): resolved. (a) "about a quarter more" (summary, write-up) and "about 1.27 times" (`public_money_saved_uov`): engine 1.274×. (b) The no-subsidy clause and the expected-value clause are separate sentences in the summary and the write-up. (c) The low end of the shared cost of public funds is stated in the summary, the write-up's summary and its money-effects uncertainty.
- 4 (low, rules version): not resolved (finding 3; the builder was told not to cut the release).

**`net_surplus_share` checked.**
- Shares against Table 9 (FAO study p. 60, fetched): frass KES 288,000,000, dried whole larvae 90,750,000, wet larvae 56,000,000, total 434,750,000: 66.2%, 20.9%, 12.9%. Verified.
- Margins against p. 59 (fetched): "dried BSF products have a low profit margin ... The profit margin on frass is significantly higher ... One fertilizer focused BSF producer stated that his profit margin was 70 per cent. Hence, the lowest profit margin is on dry BSFL produced with industrial dryers, medium profit margins are on wet larvae and larvae dried with solar-dryers or sun-dried, frass has the highest profit margin." The study gives the order only, plus the one 70%; frass 35% > wet 15% > dried 5% keeps that order and is filed as a judgment. Why frass is half the one producer's figure is not said (finding 1, low).
- Arithmetic: 0.66 × 0.35 + 0.21 × 0.05 + 0.13 × 0.15 = 0.231 + 0.0105 + 0.0195 = 0.261; ÷ 2 ÷ 2 = 0.065 → 7%. Correct.
- The halvings, not double-counted: (1) owners' unpaid labour and capital is the row's own definition ("beyond what their land, labour and money would earn in their next use"); no other row nets out the owners' next use (`producers_loss_uov` = harvested larvae × `output_usd_per_larva` × `net_surplus_share` × `producer_uov_per_dollar`; `output_kes_per_kg_larvae` is gross sales a kilogram). (2) the marginal, donor-started farms is a per-unit surplus question; `share_production_slowed` sets how many units, `output_kes_per_kg_larvae` what they sell for (at the sector average, with "less sold" only in its low end), so neither already cuts the margin on the units lost. Donor money and subsidies are excluded from the row and counted (or not) elsewhere, as before. Both halvings are reasoned (the margins are before owners' labour; the study's "most businesses unprofitable" and trained farmers giving up), and the range's top (30%) is the unshaded margins, its bottom none.
- Effect: 0.002762 → 0.002241 (-19%), the commit's figure.

**The text against the engine** (scratch copies, `npx tsx scripts/audit-model.ts`):
- terms at the defaults: larvae +0.000501, wild fish -0.0000097 (larvae and fish together +0.000492), farmers -0.001824, subsidy avoided +0.003573; sum +0.002241, the headline;
- subsidy / larvae = 7.13 ("about seven times"); farmers / larvae = 3.64 ("about three and a half times");
- no subsidy (`subsidy_chance` 0): -0.001332 (engine);
- chicken weight at which the no-subsidy result turns: 0.001824 / 0.000492 = 3.71× (engine, larvae term ×3.70 equivalent: -0.0000012; ×3.75: +0.0000054): "about 3.7 times" right;
- subsidy chance at which the expected value turns: 0.1 × 0.001332 / 0.003573 = 3.73% (engine at 0.037: -0.0000097; at 0.038: +0.000026): "about one in twenty-five" (4%) is close; one in 27 exactly (finding 2, low);
- `@public_funds.mcpf` 1: -0.000525 (engine): "below zero" right;
- write-up: "at no gain at all the result is higher" (0.004065) and "at the unshaded margins it is below zero" (26%: -0.002708) right; "the result fell by about a fifth" (-19%) right; "about two draws in three" (68%) right.
- story step 4 names the subsidy as the largest term and most draws below zero: still true.

**Cause median** (audit-model's far-above line, 14.8×): the row is `public_money_saved_uov` (+0.00357 alone), a people term at the site's money conversion, as in round 4; noted, not a finding. The idea is not ranked.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | source | `net_surplus_share` | The study gives the margins' order and one fertiliser-focused producer's 70%; the explainer's frass 35% (the weight two thirds of the sales sit on) does not say why half of that figure. | FAO study p. 59. | Add: "35%, half the one fertiliser-focused producer's 70%, since most frass is sold at KES 30–50 a kg by producers for whom it is a by-product (p. 58)" or the builder's own reason. | none (text) |
| 2 | low | presentation | summary, write-up | The expected value turns at a subsidy chance of 3.7% (one in 27); the text says "about one in twenty-five" (4%). | Engine at 0.037: -0.0000097; 0.038: +0.000026. | Optional: "about one in twenty-seven" or "about 4%"; "about one in twenty-five" is within rounding. | none |
| 3 | low | normalization | rules version | Rules have changed since 0.5.5. | `rules-version.ts --check`. | Cut the release before stamping the receipt. | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `net_surplus_share` (shares) | https://fairandsustainable.org/wp-content/uploads/2023/12/Fianl-report-BSF-VC-mapping-East-Africa-FAO.pdf p. 60, Table 9 | verified | frass KES 288M, dried 90.75M, wet 56M of 434.75M: 66%, 21%, 13% |
| `net_surplus_share` (margins) | same, p. 59 | verified (order and the 70%); the 35/5/15 figures are the builder's judgment, filed as such | "the lowest profit margin is on dry BSFL ... medium profit margins are on wet larvae ... frass has the highest profit margin" |
| `recipient_uov_per_dollar` | docs/normalization.md 2.20, 2.21, 2.23 | consistent | citation now 2.20/2.21 |

## Drivers
Tornado: `@public_funds.compliance_cost_payer_multiple` (shared judgment), `subsidy_chance` (judgment, p. 62 and press reports), `@public_funds.lmic_consumption_tax_payer_multiple` (shared), `net_surplus_share` (judgment, p. 59–60; now 0.004065 to -0.003750 across its range), `@public_funds.mcpf` (shared), then `share_production_slowed`, `subsidy_rate`, `mobiliser_share`, `win_years_counted`, `p_success`. The expected value's sign rests on the subsidy term (7× the larvae's) and the shared fiscal figures; the draws' sign on whether a subsidy was coming. Most improving: a sourced view of whether Kenya's fertiliser programme would take frass (narrows `subsidy_chance`); a farm-level cost study of Kenyan BSF producers (narrows `net_surplus_share`).
