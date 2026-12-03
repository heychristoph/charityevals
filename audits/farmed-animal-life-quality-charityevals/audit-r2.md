# Audit: farmed-animal-life-quality-charityevals, round 2
Result: 4.450e-7 uov/$ = 8.715e-6 years of healthy life per 1,000 dollars (range -1.016e-6–6.524e-5, 7% of draws at or below zero, as audit-model prints them: the page's); cause median 1.647e-4 (×0.053). Verdict: pass.
Model-sha: b8e39f5c5f602bb00c56c109a50cb62cc464a77fa286b0a05497a90769c341e9
Rules: 0.7.2
Scope: round 2 is a scoped verification of round 1's highs and mediums and of the changes made for them (the strongest model, because the fixes touch the sign and the top driver). The programme is unchanged: our own version of the idea, a small research charity extending the Welfare Footprint Institute's method to good states and to suffering beyond pain, broilers and laying hens first, with a five-year budget of $2.85M. It has two branches. The grants branch is $65.4M informed × (0.25% beyond pain, plus 0.5% × the never-started weight) × 15% realised, with side effects of +25%; it is 7.6% of the result. The net giving branch is $259.6M × 0.2% × (0.6 − 0.4 × 0.5) × 45% × 4.04 = $377k; it is 92.4% of the result (gross persuaded 139%, put off −46%).
Preflight: pass. Three lows: giving_persuaded_share's swing, p_verdict_not_worth_living's swing (the signed net, as intended), and generated/distributions.json out of date (N4).
Previous round: F1 (high) resolved; F2 (high) resolved; F3 (high) resolved; F4 (medium) resolved; F5 (medium) resolved; F6 (medium) resolved.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| F1 | resolved | missing-route / plausibility | extra_giving_share | Fixed as stated. The row is now `giving_persuaded_share × (p_verdict_not_worth_living − (1 − p) × giving_put_off_ratio)` = 0.2% × (0.6 − 0.4 × 0.5) = 0.08%, and it is signed. The tornado puts p_verdict_not_worth_living at −3.4e-7 to 1.6e-5, so some draws fall below zero and the page shows 7% at or below zero. The put-off route is `modelled`, with overlap notes on both giving routes, and the summary says the verdict "moves money at all, or which way". giving_put_off_ratio's floor is 0, not the 0.25 suggested. The explainer gives a reason that holds ("good news changes no one's giving"), and the best guess is unchanged, so this is not a finding. Both new anchors were checked: Norwood (round 1), and Bouwman et al. 2026 (see Sources). | Engine: extra_giving_share 0.0008; branch split from /tmp/claude-0/audit-flq/r2/b.ts (persuaded +1.386, put off −0.462 of the result). | None. | As predicted: ×0.44 on the giving. |
| F2 | resolved | normalization | evidence_adj, moved_value | Fixed as stated. evidence_adj is `1`, and its explainer cites I6 and says where the validity doubt now sits (share_of_gain_realised). moved_value's giving term is `money_moved * moved_dollar_net_value * missing_data_adj` with no evidence step. informed_money_value keeps its factor, now 1. | Rows. | None. | ×1.67, as predicted. |
| F3 | resolved | presentation | write-up, gaps | Fixed. The comparison table, the "highest-ranked animal charity" figures and the sentences comparing the animal portfolio with global health are gone. The owner's question is now answered as multiples of this model's result. The only charity value left is `value_global_health`, a row of this model, used for a second sizing of a left-out route, as round 1's fix allowed. A search for average, median, peer, GiveDirectly and Top Charities finds no comparison with charities or peers. One unsourced phrase near that sizing is N2. | grep over the write-up; gaps entry text. | None. | None. |
| F4 | resolved | normalization / presentation | route and gap "Giving drawn out of global health"; write-up; proposal | Fixed. The route is re-sized at the site's prior for shifted money (`@meta.prior_vs_cash × #givedirectly`, 0.0296 uov/$ at the defaults). The engine reproduces the builder's figures: a loss of 81.1× the result at the defaults, 8.08× at a 1:1,000 chicken, and a gain of 1.3% at Rethink Priorities' weight. The GiveWell Top Charities version also matches: 2,820×, 282× and 0.726 (round 1's 84× came from a slip in my own script, which used `value_global_health` in place of `#cause:global-health`). The route note, the gap, the write-up, the summary ("a loss at the default values") and the proposal's "Sizes found" all agree. | /tmp/claude-0/audit-flq/r2/gh.ts. | None. | None (left out). |
| F5 | resolved | normalization / missing-route | beyond_pain_choice_gain; routes | Fixed. positive_states_choice_gain is replaced by beyond_pain_choice_gain at 0.25% (0.05%–1.5%), re-anchored on the VOI note's +4.4% and limited to suffering the SADs would count. The explainer and write-up say good time of living animals counts nothing at the site's values. The harm route "Funders move money from reforms that spare pain to reforms that add good time" is listed as a catch-all on research_side_effects' negative side, with a gap. | Rows, routes, gaps. | None. | About −4%, as predicted. |
| F6 | resolved | presentation | story.steps | Fixed. The last total is split into a grants channel, `result × A/(A+B)` with A = informed_money_value × (1 + research_side_effects) and B = money_moved × moved_dollar_net_value × missing_data_adj, and a `+` op for the giving channel, then `result`. A and B are exactly moved_value's two terms before the success step, and careers and downstream are 0, so the shares are exact. At the defaults the engine gives 6.64e-7 + 8.05e-6 = 8.715e-6. | /tmp/claude-0/audit-flq/r2/story.ts. | None. | None. |
| N1 | low | presentation | route "Standards, certifiers and the EU's welfare rules add measures of good states" | The note still says "Part of the side effects (+50% of the funders' better choices…)", but the L8 fix lowered research_side_effects' best guess to +25%. | routes[5].note vs the row. | Change "+50%" to "+25%". | None. |
| N2 | low | presentation / source | write-up "Moving money from other causes"; route and gap "Giving drawn out of global health" | Two problems with the second sizing. (a) The GiveWell Top Charities version is introduced as what "donors who read cost-effectiveness research often do", with no source. (b) The route's `sign` is "harm" but its `share` (0.006) is taken at Rethink Priorities' weight, where the route is a small gain. | Write-up text; routes[3]. | (a) Drop "as donors who read cost-effectiveness research often do", or cite a survey of where those donors' other giving goes. Present the GiveWell version as a sensitivity, not the expected case. (b) Add "a harm at the defaults, a small gain at Rethink Priorities' weight" to the route note. | None. |
| N3 | low | presentation | story.sentence | "persuade about **$132** of extra giving" shows money_moved, which is now net of the giving a verdict of good lives puts off. | story.sentence vs the money_moved row. | Write "bring about … of net extra giving". | None. |
| N4 | low | structure | generated/distributions.json | Round 1's L2 is still open: preflight says the simulation is out of date. | preflight-r2.txt. | Run `npx tsx scripts/summaries.ts`. | None. |
| N5 | low | sensitivity | (audit-model "spread", 207,196×) | This is a checked false positive. The spread comes from giving_persuaded_share's floor of 0 and from the signed net crossing zero (p_verdict_not_worth_living), stacked with independent judgments. The summary already names whether the verdict moves money "at all, or which way" as the main uncertainty. | audit-model output. | Waive, with that reason. | None. |
| N6 | low | source | giving_put_off_ratio, research_side_effects (Schiller 2025) | The quote is verified, but the source title is a paraphrase. The paper's title is "A license to eat meat? Exploring processes underlying the effect of animal labels on meat consumption" (Appetite, 2025). | OpenAlex record for doi 10.1016/j.appet.2025.108242. | Use the exact title. | None. |

Round 1's lows L3–L9 are done as stated. L3: the Wageningen quote and a second anchor. L4: WFI's 990-EZ split, and the row has no effect on the result. L5: the gap directions. L6: industry delay, EU timing, and the WFI or desk-synthesis version. L7: pain-free time named in the ruled-out route. L8: +25%, with the positive side anchored on the LSE review and the Sentience Act. L9: scripts/pain-free-voi.ts and its docs section. I re-ran L9's script at 40 draws and it reproduces the table: best 10 +0.50% at 1:1,000 and +0.26% at RP's weight. The plant-based sweep goes +0.2754 → +0.0319 (10%) → −0.2117 (20%), so it turns at about 11%.

Peers: 0.053× the animal-welfare median, which audit-model flags as a medium "far-below". The cause is found and it is not a scope error. As in round 1, the model is a mover valued at the animal portfolio and cut by the shared mobiliser share (0.3), missing-data step (0.5) and success step (0.82). F1's signed net then cuts the giving by 0.44. Not a finding.

Outside scope: animal-welfare-estimates-charityevals, which reads the two shared facts, now has a blocking preflight line ("no routes list"). Its file and the facts predate round 1 and this round's changes, so the line was not introduced by these fixes. It is a note for that model's next round.

## Routes

I carried my round-1 list forward (kept in /tmp/claude-0/audit-flq/my-routes.md), with each route's status now:

| Route (mine) | Status in the model now |
|---|---|
| R1 Donors give more because lives are found not worth living | modelled, gross 139% of the result; the cross-cause part is left out, `pending` the proposal, and sized at the site's prior (F4 resolved) |
| H1 A verdict of good lives puts giving off | modelled, netted in extra_giving_share, −46% of the result (F1 resolved); "humane" marketing is in the side effects' negative side |
| R2 CEA-reading funders reallocate (beyond pain; worth-living for lives never started) | modelled, 7.6% together at the defaults; good time of living animals counted at 0 (F5 resolved) |
| H3 Funders move from pain-sparing to good-time reforms | catch-all, with a gap (F5) |
| R3/R4/R5 Campaign asks, standards and certifiers, EU revision | catch-all; the EU timing is in the standards route note (L6) |
| H4 "More research needed" used to delay reforms | left out, with a gap (L6) |
| R6 Public diet change | left out, with a gap |
| R7 Readers revise the chicken weight or pain-free time | ruled out, with a reason that holds (L7) |
| R8–R10 Methods reused, careers, AI | left out, with gaps; careers `pending` the family proposal |
| H2 Giving drawn from global health | left out, `pending`, sized at the site's prior (F4) |
| V4 A WFI-hosted programme or a desk synthesis | ruled out with its quick estimate (×1.4 cheaper, realises less) (L6) |

Counted twice: the two giving routes are netted in one row; the two grant routes add as shares of one gain; nothing else overlaps. Every route still shares the one success step. Route shares sum to 1.000 and agree with the engine's split at Rethink Priorities' weight with lives that never start at 100% (giving 67%, put off 22% of the modelled routes, before the left-out routes' shares).

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| giving_put_off_ratio (anchor) | https://doi.org/10.1016/j.jenvp.2026.103027 | verified | Abstract (via OpenAlex): "a negatively framed animal welfare label, relative to a positively framed label, increased dissonance and led to less denial of animal suffering and a 10% reduction in meat selection." It is about label framing, an indirect anchor for a ratio that is the model's own judgment. |
| giving_put_off_ratio, research_side_effects | https://doi.org/10.1016/j.appet.2025.108242 | verified (title paraphrased, N6) | "positive labels led to moral licensing, making meat consumption appear more acceptable". |
| research_side_effects (positive anchor) | https://www.lse.ac.uk/News/Latest-news-from-LSE/2021/k-November-21/Octopuses-crabs-and-lobsters-welfare-protection | verified | "The UK government has today confirmed that the scope of the Animal Welfare (Sentience) Bill will be extended to all decapod crustaceans and cephalopod molluscs. This move follows the findings of a government-commissioned independent review". |
| programme_share, variable_costs_later_years, share_not_done_otherwise (WFI figures) | https://welfarefootprint.org/documents/wfi-form-990-ez-2025-amended-public.pdf | verified | Total expenses 131,032; total programme service expenses 101,252. |
| valence_choice_gain | docs/animal-assumptions-voi.md "Pain-free time"; scripts/pain-free-voi.ts | verified (re-run, 40 draws) | Reproduces +0.01% / +0.50% (1:1,000) and +0.01% / +0.26% (RP), and the plant-based sweep +0.28 → −0.21. |
| p_verdict_not_worth_living | https://simonknutsson.com/?p=1102 | verified in round 1 | Market broilers 3, breeding broilers −4, caged hens −8, cage-free hens 2. |
| giving_persuaded_share | https://animalcharityevaluators.org/blog/2025-ace-year-in-review | verified in round 1 (quote); the 0.2% is a judgment | Unchanged from round 1. |

## Drivers

The top 5 in the tornado (years per $1,000, low to high end):
1. p_verdict_not_worth_living (the model's judgment, anchored on Norwood's register and the WFI pain-hours): −3.4e-7 to 1.6e-5.
2. mobiliser_share (shared): 2.4e-7 to 9.7e-5.
3. win_years_counted (shared): 4.5e-7 to 7.8e-5.
4. missing_data_discount (shared): 3.5e-7 to 3.5e-5.
5. chicken_vs_person (shared): 7.3e-7 to 6.2e-5.

Next come giving_persuaded_share (judgment, the ACE arithmetic), daly_per_sad, share_not_done_otherwise and giving_put_off_ratio (judgment, Bouwman and Schiller). The model's value still rests on the giving route (92%) and its sign.

Two things would most improve it. The first is an anchor for p_verdict_not_worth_living: a pre-registered elicitation of welfare scientists on the bird-weighted broiler and hen systems. The second is a survey of farmed-animal donors on how a "worth living / not worth living" verdict would change their giving, in both directions.

Re-stamped (3 Dec 2026): Round 2's value-preserving lows: N1 (standards route note says +25%), N2 (GiveWell sizing presented as a sensitivity; the route's note says where it is a harm and a gain), N3 (story sentence says net of giving put off), N6 (Schiller 2025's exact title). N4: summaries regenerated. N5: the spread line is the checked false positive, said in the summary. Mechanical: headline unchanged, against 234fb229.
