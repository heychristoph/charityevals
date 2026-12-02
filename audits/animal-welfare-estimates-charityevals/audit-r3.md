# Audit: animal-welfare-estimates-charityevals, round 3
Result: 5.656e-8 uov/$ = 2.459e-5 years of healthy life per 1,000 dollars (range 3.115e-6–1.312e-4, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 1.676e-4 (×0.147). Verdict: pass.
Model-sha: 0d62b6e12e8fb6ddf54c7a35c7abc66dcc4e4f8b026e242a9e51851f6022c607
Rules: 0.6.1
Scope: an idea model (no accounts), unchanged from round 2: our own version of the owner's idea (a register of the shared animal figures, a yearly elicitation and 2–4 commissioned studies a year), five years' budget of about $2.53M; two branches, better choices behind funders' grants and extra giving persuaded.
Preflight: pass (one low line, generated/distributions.json out of date, regenerated at merge).
Previous round: F1 (medium) resolved; F2 (low) resolved; F3 (low) resolved in the label and format, with the explainer half done (finding 1 below). Round 2 had no high.

This is a scoped round-3 verification of round 2's one medium and the changes made for it. The change was text only, so I confirmed the result is the same as round 2 (audit-model prints 2.459e-5, the same range, the same tornado, 0% at zero). The Model-sha differs from round 2's because the text changed.

## How each earlier finding was checked

- **F1 (medium), where the value comes from: resolved.** The model summary now says "The biggest is the persuaded giving, which carries most of the result and rests on the least evidence; then how much better funders' choices get ... and how far research can narrow figures". The write-up's Summary says the same. "What drives the result" lists the persuaded giving ("most of the result") before the gain in funders' choices. "Biggest uncertainties" opens with "Whether better numbers move new money. This branch carries most of the result, and the evidence is thin" and the choice gain is second. The story sentence now gives `1000 * money_moved / cost_total` as a dollar figure beside `grants_informed`, and the story question for extra_giving_share is present. The wording agrees with round 2's probe (the persuaded branch is about 72% of the value at the defaults) and with the tornado (extra_giving_share 7.0e-6 to 9.5e-5, 13.6×, above choice_gain_if_known at 2.7×). No site text compares with other charities, a median or peers.
- **F2 (low), share_not_done_otherwise: resolved.** The explainer now ends "Weighted by the ranked menu that comes to about 50%; on the new-work menu ... about 41%. Blending the two, about 45%, from 25% to 70%." This matches round 2's arithmetic (0.497 and 0.407). The value is unchanged at 0.45.
- **F3 (low), shifted_gain_share: resolved in part.** `format` is now `multiple` and the label no longer says "share of". The explainer still says "This is that gain as a share of a dollar's value" and still lacks the note that it is above 1 where an ordinary animal charity's value is negative and below 0 where it is worth more than the portfolio (finding 1, low, for the builder).
- **How this model was checked:** it now mentions round 2 and its one medium and fix. It says "the second found one medium, now fixed" and names the issue. No finding.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | shifted_gain_share | Round 2's F3 is half done. The explainer still reads "This is that gain as a share of a dollar's value to the animal charities" and doesn't say that the ratio is above 1 or below 0 in the cases round 2 probed (100% at prior_vs_cash 0, 177% with an ordinary animal charity worth less than nothing). | The label and `format: multiple` are right now; the explainer's text is round 1's. | In the explainer, change "as a share of" to "as a ratio to", and add "above 1 where an ordinary animal charity's value is negative, below 0 where it is worth more than the portfolio." | none |
| 2 | low | presentation | story, step 3 text | The story's third step reads "years of healthy life per dollar informed: the few per cent of extra good the better choices do, plus the giving persuaded ...". The factor is the result divided by dollars of grants informed, so it folds in the persuaded branch, which is most of the value. A donor reading "the few per cent of extra good" first may see it as the grant choices' extra good only. | result / (1000 × grants_informed / cost_total) is a ratio over the grants only, but carries both branches. | Reword the step: "years of healthy life per dollar of grants informed, counting both the better choices' gain and the giving persuaded (most of it), after the share of the gain that is real, the missing-data discount, the charity's share of the credit and the chance it fails". | none |

Checked and found right in this round's changes: the summary, the write-up's Summary, drivers and uncertainties all name the persuaded giving first and agree with each other and with the tornado; the write-up uses live row figures ({{result}}, {{row:...}}) and no result as a multiple of GiveDirectly; row formulas and values did not change (grants_informed, money_moved, share_not_done_otherwise at 0.45, shifted_gain_share's formula). No new high or medium was introduced. `npm run check` was started but did not finish in the time I allowed; the preflight output (which includes the story's lint) passes.

## Sources checked
No source figure changed this round. Round 2's checks stand (choice_gain_if_known against the 600-draw runs and docs/animal-assumptions-voi.md; extra_giving_share's first step, $58M over 6.25 years = 3.6% of $259.6M; share_of_gain_realised, https://doi.org/10.1002/qre.2596).

| Row | URL | Status | Note |
|---|---|---|---|
| share_not_done_otherwise (stated weights) | the 600-draw voi output, per round 2 | verified | 50% and 41% as the explainer now states; 45% as a blend. |

## Drivers
Unchanged from round 2: mobiliser_share, win_years_counted, missing_data_discount and chicken_vs_person (all shared settings), then extra_giving_share (judgment; first step sourced, the other two judged without a reference class), share_not_done_otherwise, choice_gain_if_known (anchored on the site's value-of-information runs), evidence_adj and share_of_gain_realised (judgments).

What would most improve the model: an anchor for the two judged steps of extra_giving_share (ACE's donor surveys on how many donors' reasons rest on the shared figures, and how far a register would firm them up), since that branch carries most of the value. Then the two lows above.

Re-stamped (2 Dec 2026): Round 3's two lows fixed in wording only: shifted_gain_share's explainer calls it a ratio and says when it is above 1 or below 0; the story's last step says both branches are in it, the persuaded giving most of the result. Mechanical: headline unchanged, against 15e1b9a3.

Re-stamped (2 Dec 2026): share_changed computed without dividing by grants_informed (the same value; no 0/0 when a reader sets a share to zero), from the Codex review on PR 71. Mechanical: headline unchanged, against 79ea1b17.

Re-stamped (2 Dec 2026): choice_gain_if_known's quote and explainer, and the write-up, restated from the value-of-information runs redone with live model references propagated (Codex review); the value, 2%, is unchanged. Mechanical: headline unchanged, against 9261a1bf.

Re-stamped (2 Dec 2026): shifted_gain_share and share_changed read 0 where a divisor would be 0 (a reader setting mobiliser_share to 0; Codex review), so the branch counts nothing instead of NaN. Mechanical: headline unchanged, against a342c690.
