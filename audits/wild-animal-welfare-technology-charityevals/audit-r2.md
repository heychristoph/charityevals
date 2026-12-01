# Audit: wild-animal-welfare-technology-charityevals, round 2
Result: 7.475e-9 uov/$ = 3.250e-6 years of healthy life per 1,000 dollars (range 3.962e-7–2.063e-5, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 2.199e-4 (×0.0148). Verdict: pass.
Model-sha: 1b6af4d19e584227f2e16a2db1de63df8a82e754bad35cc708b086dfcd64e7b5
Rules: 0.5.11
Scope: unchanged from round 1 (an idea model: the source's own version of Sentient Futures' "Prepare a path for wild animal welfare technology" carried on as a small new charity; $1.73M over five years; policy-research-meta with the informed-money rows). A scoped verification of the fix commit 7f3f3478 (model, write-up, INV-4 waiver removed).
Preflight: pass (no blocking line; run after the fix commit). Lows only: simulation missing from generated/distributions.json, generated/usage.json stale (run `npx tsx scripts/summaries.ts` before merging; not run in this audit). audit-model: medium `far-below` (×0.0148 of the cause median; traced in round 1 to `informed_money` on a ~$8M-a-year field, valued at the gain only × `mobiliser_share` × missing data 0.5; the only change since is counterfactual_adj 0.75 → 0.6, −20%, so the trace stands: not a finding), low spread (4,126×; the summary says the result is mostly uncertainty).
Previous round:
- 1 (medium, Wildlife Technology Fund not named or taken out): **resolved**. counterfactual_adj 0.75 → 0.6 (0.4–0.9) with the Fund as item (5) of the explainer, its low and high ends tied to the Fund's reach as the round asked, the row's label question naming the Fund, and the Fund's post as the row's `source` (quote matches the round-1 fetch). Write-up names the Fund in "Who does some of this already" and in the uncertainty heading; "None writes a technology roadmap" became "None publishes a movement-wide technology roadmap"; the Graham resource note and write-up sentence now say she found no organisation *then* well placed and has since launched the Fund; the Fund and its ~$350k 2027 need added to waw_spending's reference class (item 3) and the write-up's money-informed bullet; the post added to `resources` and Sources. Result 4.062e-6 → 3.250e-6 (−20%), as computed in round 1.
- 2 (medium, WAI facts cited to the wrong post): **resolved**. The resource, waw_spending's source note, counterfactual_adj item (1) and the write-up (body and Sources) now cite "Wild Animal Initiative can effectively use up to $4.6M more" (PoKpeXcuvLD2mf8M2) for the $5.5M basic budget and the field roadmap; "read through search summaries: to check against the page" is gone from the model and write-up (grep: no "Phase 3" or "search summaries" left in the model, write-up or charity record). The Phase 3 post is dropped rather than kept for Phase 3 itself; nothing in the model now rests on it, so that is fine.
- Lows (not re-opened, for the record): 3 split into two gaps as proposed (owner question on research knowledge after the budget ends still stands for the owner); 4 clause deleted; 5 Animal Ask wording fixed in the explainer and write-up; 6 residency noted in attribution_share_shared; 7 generated files still stale (preflight lows above).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | generated files | Carried over from round 1, finding 7: preflight lows (simulation missing, usage stale). | preflight output | Run `npx tsx scripts/summaries.ts` before merging. | none |

**Checked and not new findings.**
- *The INV-4 waiver removed*: the waiver covered counterfactual_adj = 0.75 matching an air-quality fact; at 0.6 it no longer applies, and preflight run after the commit has no INV-4 line.
- *counterfactual_adj at 0.6*: one question (I8), named organisations only; the deciders' own staff stay in share_changed, so the Fund is not taken out twice. The Fund is not also in share_informed or share_changed. No double cut with `attribution_share_shared` (still 1, the policy branch unused).
- *Fund in waw_spending's reference class*: added as context only; the $8M best guess and $5M–$15M range unchanged, as round 1 allowed.
- *Write-up*: live tokens only ({{row:…}}, {{result}}); "How this model was checked" states the round-1 changes (75% to 60%) without comparing with other charities or a median; no stale result. The summary is unchanged and still right.
- *Fund's post*: quote in counterfactual_adj's `source` is the passage round 1 read via the forum-bots mirror; not refetched this round (the mirror returned nothing to the fetch script; no workaround tried).

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| counterfactual_adj (source, item 5), resources | https://forum.effectivealtruism.org/posts/y5cLCCdoAwH8LQe5c/wildlife-technology-fund-updates-and-plans | verified (round 1) | Quote identical to round 1's fetched passage. |
| waw_spending (note), counterfactual_adj (item 1), resources | https://forum.effectivealtruism.org/posts/PoKpeXcuvLD2mf8M2/wild-animal-initiative-can-effectively-use-up-to-usd4-6m | verified (round 1) | "$5.5M ... already covered"; "Milestone 1: Field roadmap ... the field's next decade". The model's wording matches. |

## Drivers
Unchanged from round 1: the shared `mobiliser_share`, `missing_data_discount`, `chicken_vs_person`, `win_years_counted` and `daly_per_sad` dominate; the model's own drivers are `share_changed`, `share_informed`, `waw_spending`, then `counterfactual_adj` (now 2.2e-6 – 4.9e-6) and `evidence_adj`, all judgments with numbered reference classes. What would most improve the model is still a measure of how often a field roadmap changes the main wild animal welfare funders' grants, and how far the Wildlife Technology Fund's strategy work becomes the field's technology map.
