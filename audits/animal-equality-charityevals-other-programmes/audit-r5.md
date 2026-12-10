# Audit: animal-equality-charityevals-other-programmes, round 5
Model-sha: c39886e9d1a4bd65d6cd48668392533a2297376624f70db8d06283e9d4d7f2e0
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
