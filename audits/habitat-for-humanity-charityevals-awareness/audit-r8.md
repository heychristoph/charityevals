# Audit: habitat-for-humanity-charityevals-awareness, round 8 (scoped verification of commit cc5a6d93)
Result: 1.941e-6 uov/$ = 0.000844 years of healthy life per $1,000 (range −0.01694 – 0.03373, 54% of draws at or below zero, as audit-model prints them: the page's); cause median 0.5695 (×0.0015). Verdict: pass.
Model-sha: 8f75f093bf490f570b9214569b1e893f6a81ed127e1c9e3c509b76ca6832e8ef
Rules: 0.5.8
Scope: only r7 #1 and its fix: prior_dollar_value, goods_landfill_share (deleted), destination_reads, the INV-12 waiver in src/engine/normalization-waivers.json, summary, story, write-up. Programmes and year unchanged (FY2025).
Preflight: pass, no waiver for this model (lows: five simulation notes; generated/distributions.json and generated/usage.json out of date).
Previous round: r7 #1 (prior_dollar_value a model-specific comparator kept past INV-12 by a waiver): resolved.

Checks:
- Shared rows. prior_dollar_value is `@meta.prior_vs_cash * #givedirectly`, the formula and label of src/engine/moved-money.ts (`MOVED_MONEY_ROWS.prior_dollar_value`, which `priorDollarValue("global-health")` returns) and of meals-on-wheels-charityevals-advocacy word for word. value_global_health, new_money_share, mobiliser_share and moved_dollar_net_value match both field for field; moved_dollar_value differs from Meals on Wheels only in its explainer's destination clause (the model's own value_destinations, the US affiliates), as each own-split mover's does. The section header (`moved_money`, "Value of a dollar moved (shared)", kind ours) is the shared one. The one difference left is a sentence appended to prior_dollar_value's explainer (low 1).
- goods_landfill_share is gone and nothing reads it; destination_reads is the Meals on Wheels list with the US Habitat model as the destination (habitat-for-humanity-charityevals, the four GiveWell Top Charities, givedirectly); no Salvation Army or landfill reference remains in the model, write-up or charity file.
- Waiver. normalization-waivers.json holds no entry for this model (INV-12 keeps only ansh-kangaroo-care-2024 and idinsight-model); the only other files naming the model in src/ are the mobiliser-share snapshot and the beneficiary-countries table, neither a waiver. Preflight passes without it, so INV-12 now holds on its own.
- Result reproduces: awareness_spend $14,481,750 × 0.2 × 0.10 = money_moved $289,635; V = 9.864e-6, prior = 0.007918 (1 × GiveDirectly), new share 0.5, mobiliser_share 0.3: moved_dollar_net_value = 0.3 × (V − 0.5 × 0.007918) = −0.001185; × 0.5 missing data: moved_value −171.6 uov against policy branches of +301.6, outcome_total 130.0; 1.941e-6 uov/$ = 0.000844 per $1,000, range −0.0169 – 0.0337, 54% at or below zero, as r7 projected.
- Summary, story, write-up. The summary's new sentences hold at the engine's values (half shifted = new_money_share 0.5; the shared prior is ~800× a US-affiliate dollar; the channel takes 57% of what the advocacy adds: "part"). The story holds (`scripts/story.ts --check`): wins step = result × (1 − moved_value/outcome_total) = 0.001958, goods step −0.001114, total 0.000844, and "below zero" is right everywhere but prior_vs_cash below 0.0025. The write-up's goods paragraph matches the rows; its drivers bullet ("at their high ends the result falls below zero") matches the tornado (awareness return 1.0 → −0.00361, restore_net_proceeds_share 0.3 → −0.00138, prior_vs_cash 3 → −0.00139); the method-fix figure 0.000844 is the engine's; no stale 0.001959 remains outside audits/.
- `npx vitest run src/engine/normalization.test.ts --fsModuleCache=false`: 103 of 103 pass.
- Far-below flag (×0.0015 of the cause median): traced, not open. The policy branches net a transfer against its cost to taxpayers on the same scale (a small net good, unchanged since r1), and the goods channel is now valued by 2.8 with the shared prior, which sits far above a dollar of US housing; both are rules, not a wrong row.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | prior_dollar_value | The explainer is the shared one plus a sentence ("Here the money is what the stores net from donated goods, ... the same case (normalization.md 2.8)."); the formula and label are word for word, and INV-12 checks the formula, so it is wording only. | src/engine/moved-money.ts; meals-on-wheels-charityevals-advocacy prior_dollar_value | Delete the appended sentence so the row is the shared row word for word; the point is already in money_moved's explainer and the write-up. | none |
| 2 | low | presentation | summary | "The result is a small net good" while 54% of draws are at or below zero. | audit-model range | "At our best guess the result is a small net good, about {{result}} ..., though about as likely to fall below zero." | none |
| 3 | low | presentation | write-up, method fix | "Round 7 kept the shared value" reads as if nothing changed; round 7 restored it. | writeups/habitat-for-humanity-charityevals-awareness.md | "Round 7 restored the shared value ...". | none |
| 4 | low | presentation | generated/ | distributions.json and usage.json out of date for this model (preflight). | preflight | `npx tsx scripts/summaries.ts`. | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| (none new) | | | The fix changed no sourced number; the Denver and Houston resources added are the figures verified in r7. |

## Drivers
he_recipient_share, he_delivery_share, @aid_value.inkind_housing_vs_cash, @public_funds.lmic_consumption_tax_payer_multiple, @public_funds.mcpf (all judgments with anchors, unchanged); @meta.awareness_return_to_members, @meta.prior_vs_cash and restore_net_proceeds_share now in the top 10, as r7 projected. A published ReStore network net-proceeds figure would most improve the goods channel.

Re-stamped (1 Dec 2026): summary: close to zero, not a small net good (r8 low). Mechanical: headline unchanged, against cc5a6d93.
