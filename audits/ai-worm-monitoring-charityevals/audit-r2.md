# Audit: ai-worm-monitoring-charityevals, round 2
Result: 6.246e-5 daly/$ = 0.0625 years of healthy life per 1,000 dollars (range 0.000–0.826, 21% of draws at or below zero, as audit-model prints them: the page's); cause median 0.336 (×0.19). Verdict: pass.
Model-sha: 83753fbd0c0dec4f5dc973dbef1944b954dff3d6dca073ba7e734c06fde8744c
Rules: 0.9.0
Scope: unchanged from round 1. This is an idea model (theoretical, no `runs`) of the owner's pitch: honeypot agents on public agent platforms. The new charity costs $5,324,000 over the shared five years. Round 2 is a scoped check of round 1's three mediums and the changes made for them (fix notes /tmp/fixnotes/ai-worm-monitoring-charityevals.md).
Preflight: pass. Its only line is a low: the simulation is out of date, although the fix notes say `summaries.ts` was run.
Previous round: #1 `catastrophe_relevant_share` (medium): resolved. #2 `detection_uptake_adj` blend (medium): resolved. #3 `misuse_counterfactual` (medium): resolved. The lows #4 to #9 were also fixed. They are not re-checked here except where they touch the mediums.

Resolution of the round-1 mediums:

- **#1 resolved.** The row is now {0.04, 0.15, 0.40}, not the 0.2 that round 1 proposed. The reason holds. The sibling darkweb-ai-misuse-monitoring model now sets its own share at {0.02, 0.10, 0.30} (checked in that model). Its explainer counts self-propagating attack capability as catastrophe-relevant, and every worm is self-propagating. So 0.15, a little above the sibling's 0.10, follows round 1's test that the worm case is "no likelier than AI-crime markets'", and the row is anchored on a reference class. The explainer now spells out the narrow path: privileged agents over critical infrastructure, reaching over 10% deaths only by cascading. It also says that no count of payloads by type exists. Effect −50%.
- **#2 resolved.** `detection_uptake_adj` is now the formula `p_worms_in_wild * uptake_given_find`:
  - `p_worms_in_wild` is {0.3, 0.6, 0.9}, a judgment anchored on the verified OpenAI report and the Palisade catch rate.
  - `uptake_given_find` is {0.5, 1.0, 1.2}, within the template's bound.

  Each row now answers one question (Convention 5). The story question and the write-up were updated. Effect −25%.
- **#3 resolved.** The row is {0.08, 0.2, 0.45}, redefined as "no one else would find and publish in the same period". "How soon" is gone from the explainer, which states that timing counts only through the years a change lasts. The explainer's own "very likely (80% or more)" is the anchor. The write-up matches. Effect −33%.

New high or medium from the changes: none. Checked:

- The write-up quotes every figure through `{{row:}}`, `{{range:}}` and `{{result}}`, so nothing is stale.
- The write-up's "How this model was checked" section lists the round-1 fixes and makes no comparison with peers.
- The story reads "if the charity keeps running", which fits `scale_share_if_running` staying in `deaths_averted`.
- The new rows don't double-count: `p_worms_in_wild` is not also folded into `uptake_given_find` or into `misuse_counterfactual`, and each explainer says which question is the other row's.
- The ordinary-harm part of `unmodelled_benefits_adj`, which round 1 had sent to `catastrophe_relevant_share`, was cut to +1%. It is still counted once.
- The result fell from 0.267 to 0.0625. That is about a fifth of the cause median, inside the 0.1–10× band, and the drop is traced to the three cuts above. The drivers are now mostly the shared sliders. The model's own top rows are `catastrophe_relevant_share` (0.018–0.164), `misuse_counterfactual` (0.026–0.138) and `p_worms_in_wild` (0.032–0.093), all ranged judgments that name their anchors.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | simulation | `p_worms_in_wild` | The new row is the chance that one thing happens at all: worms spread in the wild within the window. That is not a share of many, so under normalization.md 2.18 ("Single events") it should be `single_event`. It isn't marked. | Scratch copy with `single_event: true`: best guess unchanged (0.0625); page range 0.000–0.883 (was 0.826); draws at or below zero 18% (was 21%). | Add `"single_event": true` to `p_worms_in_wild`. If it should move with another event, add a `with` key. Then rerun `summaries.ts`. | 0% at the best guess; the range changes slightly |
| 2 | low | presentation | (generated) | The preflight still reports the simulation as out of date after the fixes. | Preflight run for this round. | Run `npx tsx scripts/summaries.ts` after the last edit. | 0% |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `added_staff_fte`, `attr_misuse` (second copy added for round-1 #6) | https://softwareengel.github.io/hacker-notes/_asset/moltbook_observatory_risk_report_final.pdf | verified | "19,802 posts \| 2,812 comments \| 8,827 unique agents"; "506 prompt injection attempts targeting AI agents reading content". |
| `p_worms_in_wild` | https://openai.com/safety-alignment/misalignment-reports/self-replicating-prompt-injections-exist/ | verified in round 1, not re-fetched | Same quote as round 1's `detection_uptake_adj` ("No impact was observed outside of the simulated tool calls…"). |
| `misuse_counterfactual` | https://www.helpnetsecurity.com/2026/04/24/indirect-prompt-injection-in-the-wild/ | verified in round 1, not re-fetched | Unchanged source; the quote is the same. |
| `catastrophe_relevant_share` | https://arxiv.org/abs/2603.15727 | verified in round 1, not re-fetched | Unchanged source; the anchor is now the sibling model's row (checked in models/catastrophic-risk/darkweb-ai-misuse-monitoring-charityevals.json: {0.02, 0.10, 0.30}). |
