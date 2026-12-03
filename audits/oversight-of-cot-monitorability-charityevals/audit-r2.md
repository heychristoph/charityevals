# Audit: oversight-of-cot-monitorability-charityevals, round 2
Result: 9.730e-6 daly/$ = 0.00973 years of healthy life per 1,000 dollars (range 0.000–0.0972, 18% of draws at or below zero, as audit-model prints them: the page's); cause median 1.385 (×0.0070). Verdict: pass.
Model-sha: 4816939ccd49257e62a2e67ae09338300d9166c6d711c0066c37af609d30a4f8
Rules: 0.6.1
Scope: unchanged from round 1. This is an idea model of the source's measurement-and-audit core: a public monitorability suite run on about 15 frontier reasoning models a year, reviews of system-card claims and reports on the companies' monitoring practice. The source's training studies and model organisms are left out. A dollar is a dollar of the first five years' budget, about $5.82M. All the work is in the AI branch, now with a 1% misuse share. Round 2 is a scoped verification of fix commit f8e1332e (model, write-up, inventory row, scripts/beneficiary-countries.ts note): round 1's high and medium, the changes made for them, and any new high or medium those changes introduced. The fixes touched the sign-sensitive misuse share and a top-10 driver, so this round ran on the strongest model.
Preflight: pass. One low: the simulation is out of date (round 1's L1, still open). audit-model raises a medium `far-below` (×0.0070 of the cause median). Round 1 traced the cause to Rethink's misalignment preset: a survivable-catastrophe cut of 2.7e-7 per $1M, against about 1.2e-4 for misuse. The fixes moved the result from ×0.0048 to ×0.0070, in line with the sibling misalignment-only ideas, so the trace stands and it is not a finding. audit-model also raises a low `spread` (1,657×), which the summary already states.
Previous round:
- H1 (misuse share a point 0, filed as observed, left out because it would weigh a lot): **resolved**.
  - `ai_misuse_cost_share` is now `judgment` {0, 0.01, 0.05}, the values round 1 proposed. Its source is the GPT-6 Astra overview, and its quote ("...whether that's due to misuse or misalignment") is part of the sentence round 1 verified.
  - The explainer says why the share is above 0: the practice reviews and stress tests cover the monitors that guard tool-using deployments against harmful cyber actions. It also says why the share stays small: OpenAI files that monitoring mainly as misalignment monitoring, and misuse safeguards rest on refusal training and classifiers. It names both ends of the range.
  - The gap entry is now `partial`, a valid handling used by two sibling models. The wrong citation to the pacing post is gone. The write-up's "left out ... would raise the result" bullet is deleted. The Effect paragraph, the uncertainty list and a new "The misuse share" paragraph now state the share and the result's sensitivity to it.
  - The write-up says the share "roughly doubles the result against a share of zero". The tornado confirms this: 0.00498 at 0 against 0.00973 at 1% (×1.95).
- M1 (nearest existing work understated, a to-do left in the text): **resolved**.
  - `ai_counterfactual_adj` is 0.3 (0.15–0.55), with the low and high scenarios round 1 proposed. Item (2) now describes the four §9.3 evaluations by the UK AI Security Institute from the card. Item (3) describes METR's report as "designed to be repeated periodically", with raw chains of thought from four companies. AVERI is added as item (6).
  - The row's source is now the system card §9.3, with the quote "Overall, UK AISI found that Astra has capabilities that could enable it to evade monitoring." That quote was fetched verbatim this round.
  - "(to check against it)" and "by a summary of the card we could not check against it" are gone from both files. The write-up's "Who already works on it" items 2–3 and its "How much others cover" paragraph match the sources.
  - The result moved as round 1 computed: 0.00664 to 0.00973 (+47%), together with H1.
- Lows (not re-opened; for the record):
  - L2 fixed: the §9.2.2.2 source and quote were added to `hazard_harm_share`, and the quote was verified this round.
  - L3 fixed: the page title is corrected in `resources`, `compute_per_year` and the write-up.
  - L4 fixed: the co-advocate sentence was added to `ai_attribution_share_shared`.
  - L5 fixed: AVERI is named.
  - L6 fixed: the round-1 changes are recorded.
  - L7 fixed: the 2023 Palisade figure is dropped.
  - L1 is still open (see finding 1).
  - The owner and Amsterdam mentions are removed from the model, the write-up, the inventory and the beneficiary note. A grep finds only the `"owner": "charityevals"` field.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | generated/distributions.json; write-up "How this model was checked" | Round 1's L1 is still open: the simulation is out of date. The write-up's round-1 paragraph says of the seven lows, "All are fixed", which is not yet true. It also says "Round 2 is pending". | preflight output; write-up | Run `npx tsx scripts/summaries.ts`. Replace "Round 2 is pending." with "Round 2, a scoped verification, found both fixed and no new high or medium." and update the inventory status from "audit round 2 pending". | none on the point result; the page's range is 0.000–0.0972 once regenerated |

**Checked and not new findings.**
- *The misuse share's second anchor.* The explainer says the UK AI Security Institute "intends to use reasoning-based monitoring in its cyber evaluations". The card (§9.3) says missing summaries "could undermine reasoning-based monitoring of summarized CoT such as what AISI intends to use during cyber evaluations". The wording matches the source. The sentence is context, not the anchor, which is the overview quote.
- *Write-up details.* "Up to 80% on long cyber tasks": the card says "up to 80% missing on long simulated cyber trajectories". 30.9 against 3.6 minutes and 93% against 48% are both verified. The new sentence on the remote team ("hire from both pools ... work with both the UK AI Security Institute and the US companies") is a reason, not a placement claim, and moves no row. "Catalyze Impact's list ... also draws its ideas from the same page" no longer mentions the owner.
- *Double counting after M1.* UK AISI and METR are now the main reason for the lower counterfactual. They are still in `ai_attribution_share_shared`'s denominator (about $1.0M and $0.8M). This is the site's usual split: the counterfactual covers work others would do on the same models, and the attribution shares credit with co-workers by resources. Round 1 accepted that split for the same groups, and the cut is unchanged in kind.
- *Write-up text.* It uses live tokens only, including the new `{{row:ai_misuse_cost_share}}`, `{{low:…}}` and `{{high:…}}`. It makes no comparison with a charity, median or peer. "Together the fixes raised the result by about half" matches +47%.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| ai_counterfactual_adj (source, item 2), write-up | https://deploymentsafety.openai.com/gpt-6-astra (§9.3) | verified (fetched this round) | "Overall, UK AISI found that Astra has capabilities that could enable it to evade monitoring."; 30.9 vs 3.6 minutes; 93% vs 48%; "up to 80% missing on long simulated cyber trajectories"; "reasoning-based monitoring of summarized CoT such as what AISI intends to use during cyber evaluations". |
| hazard_harm_share (source) | https://deploymentsafety.openai.com/gpt-6-astra (§9.2.2.2) | verified (fetched this round) | "Under simple monitoring-awareness (without being told to evade the monitor), the model spontaneously generates substantially fewer chain-of-thought tokens." |
| ai_misuse_cost_share (source) | https://openai.com/index/safety-overview-gpt-6-astra | verified (round 1) | The quote is part of the sentence round 1 fetched. |
| ai_counterfactual_adj (item 3), write-up | https://metr.org/blog/2026-05-19-frontier-risk-report/ | verified (round 1) | The new wording matches round 1's quotes. |

## Drivers
Top inputs by tornado:
1. ai_catastrophe_chance (shared slider).
2. mobiliser_share (shared).
3. win_years_counted (shared).
4. missing_data_discount (shared).
5. @catastrophe.ai_misuse_catastrophe_cut_per_million (shared, Rethink Priorities). It is now on the path through the 1% misuse share.

The model's own drivers follow:
- eval_uptake_adj: 0.0029–0.0243.
- ai_misuse_cost_share: 0.0050–0.0287, a judgment anchored on the Astra overview.
- ai_counterfactual_adj: 0.0049–0.0178, anchored on §9.3 and METR's periodic report.
- ai_attribution_share_shared.

What would most improve the model is a published figure for how much of a frontier company's chain-of-thought monitoring on cyber-capable deployments is aimed at misuse. That would narrow the misuse share, which now carries much of the spread. The next most useful fact is whether UK AISI's §9.3-style evaluation is repeated for other companies' releases.
