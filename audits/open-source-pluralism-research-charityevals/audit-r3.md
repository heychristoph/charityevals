# Audit: open-source-pluralism-research-charityevals, round 3
Result: 2.765e-5 daly/$ = 0.0277 years of healthy life per 1,000 dollars at the risk-off best guess. The page will show **0.0197** (range -0.072 to 0.614, 40% of draws at or below zero) once `npx tsx scripts/summaries.ts` is rerun. audit-model prints -0.102 to 0.861; see "The page figure". Cause median 0.336 (×0.0824). Verdict: pass.
Model-sha: 6c90331debde93f6bd5d4f79ce13e54f6edc2640ac8387b1aae8de9f0a02fdf1
Rules: 0.9.0
Scope: a scoped check of round 2's one medium and of the change made for it (`drawn_with` on `proliferation_uptake_adj`, plus one explainer sentence). The change touches the sign and a top-5 driver, so I checked it on the strongest model. Idea model (theoretical, no `runs`). Its scope is unchanged since round 2.
Preflight: pass (no blocking line). Lows: four "net near zero" simulation notes (true, as before), and generated/distributions.json is out of date for this model (run `npx tsx scripts/summaries.ts`).

Previous round:
1. (medium) Good's and harm's uptakes drawn independently: **resolved**. `proliferation_uptake_adj` now has `"drawn_with": "research_uptake_adj"`. It keeps its own best guess and range (1, 0.3 to 2.5). Its explainer ends with the reason: "both turn on whether the research is read at all, so a draw where the work is widely read raises the good and the harm together". The stored simulation is stale, so I rebuilt it in a scratch run (/tmp, the same calls as audit-model: `storedDistribution`, then `headline` and `modelRange` on the library that holds it). With the change, the page shows 0.0197 (long-shot factor 0.713), range -0.0725 to 0.614, 40.3% at or below zero. With the `drawn_with` stripped, it shows 0.00112 (factor 0.0406), range -0.112 to 0.652, 41.8%. These are round 2's figures. The best guess is 0.0277 in both runs. So the change does what round 2 predicted, and the best guess does not move.
   - Write-up and summary checked against the new page figures. They quote the result only through `{{result}}`, `{{low}}` and `{{high}}`. The neutral version's "about twice" now holds on the page as well as at the best guesses. With push 0, the page shows 0.0474 against 0.0197 (×2.4), and the best guesses give 0.0569 against 0.0277 (×2.06). In round 2 the page gap was ×57. "Negative in about one draw in five" (write-up, round 1 paragraph and "Biggest uncertainties") is consistent with the 40% at or below zero: by the write-up's own split, about half of those draws are zero (the charity closes) and half are net harm. The write-up's round paragraph now names round 2 and its fix (round 2's low 2).
2. (low, not reopened) The round line in "How this model was checked" is updated.
3. (low, not reopened) The `proliferation_push_share` explainer still doesn't say that the footnote share is only a rough scale for the push. That is the builder's to add.

No new high or medium. The change adds no new route and touches no shared fact. `research_uptake_adj` stays good-only (the r1 fix 1 algebra still holds, see round 2), and tying the draws changes only the joint distribution.

Mechanical: audit-model gives one MEDIUM, far-below (×0.0824 of the cause median). It is the same as in rounds 1 and 2, traced to the shared misalignment cut per $1M, so it needs no fix of its own. No invariant violations (the INV-14 waiver is unchanged).

**The page figure.** audit-model's range line (-0.1016 to 0.8607) is still not the page's. It computes the headline without the stored distribution (factor 1) and the range with it, and `plausibleRange` divides by the long-shot factor. That inflates the range by 1/0.713 = ×1.40 (×24.6 in round 2). It is the tooling issue already reported in round 2, not a model finding. The page's range is -0.072 to 0.614.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | generated/distributions.json | The stored simulation predates the `drawn_with` change. The site would still show 0.00112 (-0.112 to 0.652) until it is rebuilt. | Preflight: "simulation is out of date". Scratch rebuild: 0.0197, -0.072 to 0.614. | Run `npx tsx scripts/summaries.ts`. | Page 0.00112 → 0.0197 |
| 2 | low | source | `proliferation_push_share` | Round 2's low 3 is still open: the footnote share (1.4%) is used as a scale for the push share (1.5%). | Explainer as is. | Add "a citation share used as a rough scale for the push, not a measure of it". | none |

## Routes
No change since round 2. The `drawn_with` adds no route and moves none. The neutral-study version's quick estimate now matches on the page (×2.4) and at the best guesses (×2.06).

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| proliferation_uptake_adj, proliferation_push_share | https://www.ntia.gov/sites/default/files/publications/ntia-ai-open-model-report.pdf | verified in round 2 | Unchanged rows, apart from the `drawn_with` and one explainer sentence. |
| others | — | not re-checked | Unchanged since round 2. |

## Drivers
1. `research_uptake_adj` (0.1 to 2): -0.018 to 0.198. Its draws now also move the harm's uptake.
2. `proliferation_push_share` (-1% to 5%): 0.076 to -0.040. It sets the sign, with zero at about 2.9%.
3. `ai_misuse_cost_share` (4 to 20%): -0.002 to 0.078.
4. `proliferation_uptake_adj` (0.3 to 2.5): 0.048 to -0.016. It is now drawn with driver 1.
5. `ai_catastrophe_chance` and the shared misuse cut per $1M set the scale.

Round 2's medium is fixed. The page figure moves from 1/25 of the best guess to 0.71 of it (0.0197), the sign is still uncertain (40% of draws at or below zero), and the text matches the new figures. No high or medium is open, so the round passes. The one step left is to rerun summaries.ts so the page shows the new figure.
