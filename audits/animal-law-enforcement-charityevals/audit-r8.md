# Audit: animal-law-enforcement-charityevals, round 8 (verification of rules coalition-credit and pledge-cost)
Result: -2.649e-5 years of healthy life per $1,000 (-0.004476 ced/$; range -0.003670 to 0.002260 as the page shows it; 93% of draws at zero or below); pledge-cost moved it -2.450e-5 -> -2.649e-5 (-8.1%, a slightly larger net harm). Composition: pigs' suffering spared +0.1665 ced, farms' compliance cost and State inspections -0.1710 (1.027 times the gain).
Verdict: pass
Model-sha: 0bd8b2bcd3134410f724f54769d488862af814ba4c35fa75ee43c6579bbe4eaa
Rules: 0.13.0
Scope: `git diff 9fde95c3..HEAD -- models/animal-welfare/animal-law-enforcement-charityevals.json writeups/animal-law-enforcement-charityevals.md` (the model: `leakage_share` and its explainer only; the write-up is unchanged); facts/sad_factors.json `pork_market_leakage_share`; docs/normalization.md 2.21.
Previous round: round 7, no open high or medium.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | low | stale text | model `summary` and write-up line 3 | "(1.02 times)" is now 1.027 (cost 0.1710 over gain 0.1665; the State's inspections, which the leakage does not scale, are a bigger part of the costs); and the write-up's "91% of draws are at zero or below" is 93% at the stored simulation. Both still say what they mean ("about as large", "close to zero"). Builder's to fix. | Write "1.03 times" in both places, "93% of draws" in the write-up (after `npx tsx scripts/summaries.ts`). | none |

## Checks
- The move is the rule's and only that: `leakage_share` read the bundled -10% (`cage_crate_market_leakage_share`), now reads `@sad_factors.pork_market_leakage_share` (-26%, one minus Norwood and Lusk's 0.74), the species this branch (pigs) is. No egg leakage, no substitution (no hens here), no new cost row (the model is a won law, not a pledge; its `compliance_uov` is the law's, unchanged).
- Applied as the model already applies it: to the pigs' gain and the farms' compliance cost alike via `unmodelled_benefits_adj` (-26%), not to the State's inspection cost (`inspection_public_cost_uov`, a fixed sum); explainers say so. The composition moves as expected: the gain and the farms' cost both x 0.74/0.90, the inspections unchanged, so the net harm grows 8%.
- Write-up and summary: "the shared leakage figure takes out production that moves abroad" still true; no -10% anywhere in the text; "about zero, slightly negative" holds.
- Preflight: one blocking line, `routes` (no routes list), the same as main (main has no `routes` key either); lows: simulation out of date, five tornado notes, one prose note, all as on main. audit-model: one medium (`spread`, 22627x joint range), as on main and covered by the summary's "mostly uncertainty" wording.

## Sources checked
`pork_market_leakage_share` read (-26%, judgment anchored on Norwood and Lusk 2011 figure 8.2, as stated); not re-fetched (decision made).

## Drivers
welfare_ranges.pig_vs_chicken, sads_per_pig_tail_docking_2026, eu_undocked_pig_rearing_cost_per_pig_eur, sads_per_finishing_pig_enrichment_2026, compliance_cost_payer_multiple (unchanged).
