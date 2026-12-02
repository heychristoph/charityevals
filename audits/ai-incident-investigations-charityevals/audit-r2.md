# Audit: ai-incident-investigations-charityevals, round 2
Result: 2.199e-4 daly/$ = 0.220 years of healthy life per 1,000 dollars (range 0.000–2.394, 21% of draws at or below zero, as audit-model prints them: the page's); cause median 1.897 (×0.116). Verdict: pass.
Model-sha: 7f60019b2952b90884630734be06a9d40e7feeb53635bc82d133cc91a6d110fd
Rules: 0.5.11
Scope: unchanged from round 1. An idea (theoretical, no accounts): a small team that investigates AI incidents once they are public and publishes judgments. The model places it in the US with two founders and about three investigators, over a five-year budget of $4.29M. Detection is left to the sibling rogue-incident-detection.
Preflight: pass. It was run after the fix commit 2e543172 and has no blocking line: 11 lows on the template's zero-share placeholder rows, and a stale generated/distributions.json. The fresh simulation in generated/ is uncommitted and was left as it is.
Previous round:
- R1-1 (high, `hazard_harm_share` waiver): **resolved.** The value stays at −0.03, the model's reasoned best guess. Waivers now cover all five rows of the INV-14 group, and the reworded waiver no longer claims "each with its own range". INV-14 run with the waivers on this worktree's library (scratch script, 2026-12-02) gives no violations and no stale INV-14 waivers. Each new waiver's reason matches its model's explainer:
  - govai: Threat Modelling Team assessments that "draw bad actors' attention to a path";
  - ibbis: the Global DNA Synthesis Map "tells a would-be attacker where to order";
  - securebio: published AI findings on open weights and the Virology Capabilities Test;
  - sentinel-bio: publishing ways around screening found in stress tests.
  All five rows are {−0.1, −0.03, 0}, inside the template's −10% to 0 band, as the waivers say. Adding waivers for existing models in an idea's fix is acceptable:
  - INV-14 flags every row in a group, and waivers are keyed per model and row, so a complete waiver set is the only way to keep one model's reasoned value without a fix the evidence doesn't support.
  - The precedent `other_unmodelled_share = 0.05` waives all five of its models, also added in a later model's fix commit (624161d9).
  - The four models' rows and text are unchanged.
  - The stale-waiver test guards the set: if any of the five moves, or this model is dropped, the waivers fail loudly.
  For the owner, see finding 3.
- R1-2 (high, `ai_attribution_share_shared`): **resolved.** The share is 0.8 (0.6–0.95), judged among journalists, independent researchers, the attacked platform's own forensic work and the detection teams. The explainer now puts these outside the denominator, each with the right reason:
  - the developers whose disclosures the team uses: they act on the findings, under the mobiliser's share (normalization.md 2.24);
  - METR and Redwood: already netted in the counterfactual;
  - commissioned forensic firms: the team's own spending in `non_staff_costs`.
  It is within the family's 0.5–1. The detectors are named as co-producers (Nightingale, and the rogue-incident-detection idea), which answers the sibling's round-1 note (its finding 10). The sibling's `attr_gap` and `attr_misuse` name "the investigators who judge the incident (… AI incident investigations)" as its co-producers, so the boundary is reciprocal. Each model credits only its own product (detection and first report there, the published judgment here), each on its own spending, so neither counts the same good twice. One wording leftover is low (finding 1).
- R1-3 (medium, `ai_counterfactual_adj`): **resolved.** `ai_counterfactual_adj` is now a formula: `misuse_value_share × ai_misuse_counterfactual_adj + (1 − misuse_value_share) × ai_misalignment_counterfactual_adj`. `misuse_value_share` takes the misuse terms of `ai_deaths_per_million` and `ai_future_per_million`, valued as `w_ai` values them, over the totals. I checked it term by term against those rows: the spend and the discounted years cancel, so the ratio is the right weight. It is 0.899 at the defaults and moves with `ai_misuse_cost_share` in the simulation (0 when that share is 0).
  - Misuse 0.4 (0.15–0.7) names its own substitutes: the labs' threat-intelligence teams, Mandiant and CrowdStrike, law enforcement, and independent researchers. It also names the gap left: a public judgment of how much the AI did.
  - Misalignment 0.4 (0.2–0.65) weighs incidents by importance, not count.
  - The tense and date of METR's Hugging Face investigation (26 August 2026) are corrected in the explainer and the write-up, and the METR blog is added to `resources`.
  The canonical row is kept and fed by the added rows, as the template requires.

Net effect of the fixes: 0.206 → 0.220 (+6.7%). That is ×0.8/0.6 from the credit share and ×0.4/0.5 from the counterfactual. A scratch run with round 1's values (0.5, 0.5, 0.6) gives back 0.206.

Scope checks asked for this round:
- Misuse is only weapons, cyber and bio. The `ai_misuse_cost_share` explainer's examples are "an AI-run cyber campaign by a criminal or state group, a bioweapons attempt with a model's help". Incidents that could be either count as misalignment. Nothing in the model or the write-up puts manipulation, persuasion, fraud or AI-enabled power concentration into the misuse share (searched model and write-up). Power concentration is not this idea's topic, so it needs no stand-in entry in `gaps` (owner rule 2026-12-02). A wording tightening is low (finding 2).
- The write-up's new text compares with no charity, median or peer. It names METR, Nightingale and the misuse substitutes only as the counterfactual. The audit-history paragraph's typed numbers are exempt (prose-numbers: "a write-up's audit history").

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | `ai_attribution_share_shared` explainer | Two small gaps in the reciprocity note. "The separate rogue-incident-detection initiative, which counts the investigators out of its own share" can be read as that model *excluding* the investigators, when it does the opposite: it names them as co-producers who take part of its share. Also, the sibling's round-1 note asked to name Transluce alongside Nightingale as a detector, and it is still missing. | rogue-incident-detection `attr_gap` and `attr_misuse` explainers (its worktree, 9d55e669); its audit-r1 finding 10. | Write "…the detection teams that found the incident (Nightingale, Transluce, and the separate rogue-incident-detection initiative, which in turn names this team's investigators among the co-producers in its own share, so the pair's credit adds up)". | 0 |
| 2 | low | presentation | `ai_misuse_cost_share` explainer | The definition "people using AI to do harm" is broader than the owner rule. The examples are right (cyber, bio), but the rule itself isn't stated. | Owner rule 2026-12-02: misuse = weapons, cyber and bio only; manipulation and power concentration count as misalignment. | After the examples, add: "only weapons, cyber and bio misuse counts here; incidents of harmful manipulation or AI-enabled power concentration count as misalignment". | 0 |
| 3 | low | normalization | INV-14 waivers (note for the owner) | The five-way waiver is correct, but it is churn the check invites: INV-14's `perModelJudgment` exempts our `*_adj` rows but not our `side_effect`-tagged signed shares, which are the same kind of per-model judgment. The next group is already forming. `hazard_harm_share = −0.01` is in cepi, institute-for-ai-policy-and-strategy and mats on main, and in the frontier-lab-accountability and independent-ai-auditors sibling worktrees. Neither sibling adds a waiver, so INV-14 fires on all five once both merge. | `src/engine/invariants.ts` line 1357; sibling worktrees read 2026-12-02. | Owner: extend `perModelJudgment` to charityevals rows tagged `side_effect` (and drop the hazard waivers), or have whichever of the two siblings merges second add the −0.01 group's waivers. | 0 |

Round 1's lows: 4, 5 and 6 are fixed: the location and size are now stated as ours, the "nine tenths" wording is in, and the budget totals of Palisade and Bellingcat (with Bellingcat's older Ltd) are added to `investigators_added`. Low 7 (how the founders are costed across the ten ideas) and low 8 (placeholders) remain owner notes. None reopens this round.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `ai_misalignment_counterfactual_adj`, resources | metr.org/blog/2026-08-26-openai-hugging-face-incident-investigation/ | verified in round 1 | The date and tense now match. |
| `ai_misuse_counterfactual_adj` | bleepingcomputer.com (Nov 2025, doubts about Anthropic's report) | not re-fetched | Still "read through search summaries", as the model says. This is a judgment's anchor, ninth in the tornado, not a figure. |
| INV-14 waivers | models/catastrophic-risk/{govai,ibbis,securebio,sentinel-bio}-charityevals.json `hazard_harm_share` | verified | Each waiver's reason matches its explainer; all are {−0.1, −0.03, 0}. |
| `ai_attribution_share_shared` (reciprocity) | rogue-incident-detection worktree, `attr_gap` and `attr_misuse` | verified | Names "AI incident investigations" as a co-producer. |

## Drivers
1. `$ai_catastrophe_chance` (shared slider): 0.017–2.20.
2. `@catastrophe.ai_misuse_catastrophe_cut_per_million` (shared estimate, Rethink Priorities): 0.041–2.01.
3. `$mobiliser_share`, `$win_years_counted`, `$missing_data_discount` (shared).
4. `ai_misuse_cost_share` (judgment, 0.1, 3–25%, reference class stated): 0.081–0.519. It is 0.021 at 0, so misuse carries about nine tenths of the result (`misuse_value_share` 0.899).
5. Own judgments next: `research_uptake_adj` (0.066–0.264) and `ai_misuse_counterfactual_adj` (0.096–0.368). The latter is now the model's most consequential own counterfactual judgment, with named substitutes.

What would most improve the model is a sourced anchor for the misuse counterfactual: for example, a count of the 2025–26 AI-misuse incidents whose degree of AI autonomy no one outside the developer has judged publicly.

Re-stamped (2 Dec 2026): Round 2 lows 1 and 2: wording of the credit-share explainer (Transluce named; the sibling names these investigators as co-producers) and the owner's misuse rule stated in ai_misuse_cost_share; no value moves. Mechanical: headline unchanged, against 2e543172.
