# Audit: animal-equality-charityevals-other-programmes, round 5
Model-sha: 68f49115f834b35259eece13b8b4813c84916f5f76ffe39169853da2f734acc9
Rules: 0.15.3
Verdict: pass (no open high or medium)
Scope: text-only verification of round 4's medium and the write-up change in c60b2793. The model is unchanged since round 4 (same sha).

| # | Severity | Category | Row | Finding | Evidence | Fix | Status |
|---|---|---|---|---|---|---|---|
| 1 | medium | presentation | write-up, "How the model works" (press anchor) | Round 4's stale sentence (press anchored on Germany's reach cut to a fifth) | c60b2793 replaces it with the proposed text: 79M are estimated views (about 46,000 a mention), so only repeat exposure and non-meat-eaters are taken out, leaving about three tenths. This matches the `media_press_vs_trial` explainer. | none | resolved |
| 2 | low | presentation | write-up, "What drives the result" | Driver order | New order (lasts, species value, press view, missing-data, mobiliser's share, trials' effect, media evidence step) matches the audit-model tornado exactly (`years_of_impact`, `species_existence_value`, `media_press_vs_trial`, `missing_data_discount`, `mobiliser_share`, `smd_map_reduction`, `media_evidence_adj`). | none | resolved |
| 3 | low | presentation | write-up, "What isn't modelled" | Sentence fragment | Rewritten as the proposed single sentence; reads correctly. | none | resolved |
| 4 | low | sensitivity | media_press_views | Estimate with no range (carried over, builder's) | preflight lint | Give it a range | open (low) |
| 5 | low | presentation | generated/distributions.json | Out of date for this model (carried over) | preflight | Run `npx tsx scripts/summaries.ts` before merging | open (low) |

Checked and fine: the change is write-up only (3 paragraphs); no new typed number beyond "79 million", "46,000" and "three tenths", which match the explainer's 79M, 46,500 and 0.3. The round-history line now says "Round 5 verifies the text". No new high or medium.

Re-stamped (10 Dec 2026), rule cattle-transport: Cattle get their own suffering figures and welfare range, and live transport is counted: the replaced meal, its species shares (a new cattle, sheep and goats share at Ambitious Impact's 2024 cattle weight), the alternative-protein meal, the dairy serving and the person-year are rebuilt on the shared dairy, calf, veal and beef figures and the per-journey transport figures (facts built by scripts/_cattle-transport-facts.py); welfare_ranges.cattle_vs_chicken becomes cattle's own judgment (the pig's range times Ambitious Impact's cattle-to-pig sentience ratio); every model that counted cattle in its pig row gets sads_cattle and ced_cattle; Compassion in World Farming's other campaigns get a live-export branch (Stena Line's end of calf shipments from Ireland to France) in place of part of their catch-all. Mechanical: headline 0.001393 → 0.00139 (−0.27%), 21 rows changed, against the tree before the rule.
