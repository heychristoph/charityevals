# Audit: rule cattle-lows-fixes, round 2 (scoped verification of cattle-lows round 1)

Verdict: **pass** (no high or medium open; one low noted).
Audited: HEAD 2a24f8ff on claude/project-thread-wmjb2k (`git show HEAD`; script scripts/_cattle-lows-fixes.py; record inventory/rule-changes/cattle-lows-fixes.md). Rules: 0.19.4.
Scope: each finding of inventory/rule-changes/cattle-lows-audit-r1.md, resolved or not.
Tests: `npx vitest run src/engine/audit-receipts.test.ts src/engine/lives-added.test.ts`: 2 files, 357 passed, 0 failed.

| # | r1 severity | Resolved? | Evidence |
|---|---|---|---|
| 1 | medium | resolved | src/engine/lives-added.test.ts now uses the three-part split; lives-added.test.ts passes (357 passed across both files, r1 had 1 failed). |
| 2 | low | resolved | Grep of docs/, facts/, src/, assumptions/, models/ for 0.0870, 0.5732, `bovine_supply` (0 hits in facts/lives.json, docs, src, assumptions) and "dairy is not scaled separately" (0 hits): none left (the only 0.0870x hits are unrelated New Incentives GiveWell figures). docs/normalization.md 2.4 now gives 0.5740 / 0.3579 / 0.0398 / 0.0283, 0.0868 a meal, 95.1, beef animals as slaughter less culled dairy cows, and the three-part scaling; 2.25 says "about 95 suffering-adjusted days ... beef and buffalo, sheep and goat meat and, for dairy cows, milk". Exchange-rates test comment changed. |
| 3 | low | resolved | `sad_factors.sads_per_meal_replaced` note: "The slaughter count also holds about 10 million calves killed young (6 to 20 million: the EU's 4.0 million, Eurostat 2023, and New Zealand's bobby calves), already in the dairy part, and the 0.0067 includes dairy lives that end outside it (buffalo, India's cows); the two offset within 0.03% of the meal, so neither is taken out". |
| 4 | low | resolved | `sad_factors.meal_cattle_sheep_part` 0.2639 (1.209 / 4.580 = 0.26397; r1 asked about 0.264). `lives.beef_supply_*` low / lower-middle / upper-middle / high / world 3.376 / 4.371 / 9.965 / 19.84 (notes 19.841) / 9.077 and `lives.sheep_goat_supply_*` 2.671 / 1.988 / 2.907 / 1.706 / 2.332: match the bovine notes' figures. The four group formulas (low, lower-middle, upper-middle, high) read `@sad_factors.meal_sads_share_cattle * (dairy_part * dairy_supply_g / dairy_supply_world + sheep_part * sheep_goat_supply_g / sheep_goat_supply_world + (1 - dairy_part - sheep_part) * beef_supply_g / beef_supply_world)`: parentheses right, the three weights 0.51 + 0.2639 + 0.2261 = 1; the world row unchanged (ratios all 1). `bovine_supply_*` removed. Result of the model r1 predicted moves as predicted (ai-consultation-engagement -5.609e-6 to -9.175e-6; see its audit-r13). |
| 5 | low | not yet (low) | At the time of checking, `grep -c sheep_goat_supply generated/browser-facts.json` = 0: the background regeneration (scripts/summaries.ts) had not written it yet; preflight still reports generated/usage.json and distributions.json out of date. Needed before merging: rerun `npx tsx scripts/summaries.ts` and commit generated/. A low; does not block a pass. |

No new high or medium from the fixes. Versions: audits/versions.json 0.19.4 with the log path and sha.
