# Audit: americans-for-responsible-innovation-charityevals, round 4

Result: 3.358e-5 daly/$ = 0.0336 years of healthy life per 1,000 dollars at the best guess (range −0.152 to 0.990, 21% of draws at or below zero, as audit-model prints them: the page's); the headline at the default long-shot setting is about zero (round 3: −0.0095). Cause median 0.453 (×0.074), unchanged from round 3. Verdict: pass (no open high or medium; one new low).
Model-sha: b77a76fc52f5c5d582c21c2739efde9c60cb4f579816be69eb1861cc4f3b1097
Rules: 0.19.0
Scope: unchanged and still right (CRI alone, calendar 2024, $954,332 total, $935,000 grant to the Aspen Institute's Congressional Program). This round is a text verification of round 3's two mediums and four lows. The fixes changed text and one explainer only: the result, range and tornado are identical to round 3's.
Preflight: passes, 0 blocking, in a scratch copy of the repo. In the working tree, every script stops: facts/next_dollar.json holds unresolved merge markers (lines 2905, 2945, 2965: "Updated upstream" Fish Welfare Initiative and Animal Equality entries against "Stashed changes" center_for_responsible_innovation entry). That is another agent's stash merge, not this model's. The scratch copy kept both sides; I did not edit the repo. Remaining low: the simulation reads "out of date" after `scripts/summaries.ts` (the scratch copy has no git history, which the check may need); re-run it in the repo once the conflict is resolved.
Previous round:
- 1 (medium, presentation, headline's sign): **resolved**. The summary now reads "comes to {{result}} … about zero … its best guess does a little good, but the chance that the conferences' push to AI capabilities outweighs that good brings it to about zero once long shots count less (the default)". The write-up Summary has the same sentence. "What drives the result" adds "How much long shots count moves the sign: with them counted in full (10) the result is positive; at the default it is about zero". "How this model was checked" now says the change of scope cut the good about eightfold and the long-shot weighting takes the rest to about zero. All match round 3's headline figures (−0.085 / −0.0095 / +0.232 / +0.0336 at 1 / 3 / 10 / off).
- 2 (medium, presentation, stale claims about the capabilities push): **resolved**. "What drives" now names the grant's share of the resources, uptake and the misuse share as the model's own largest figures and says the push "cuts it by half at its high end"; "Biggest uncertainties" says "at the top it halves the result". The tornado agrees: `ai_attribution_share_shared` 0.011–0.064, `cri_grant_evidence_adj` 0.014–0.072, `ai_misuse_cost_share` 0.012–0.052, and `innovation_capabilities_per_dollar` is out of the top 12. Round 3's scratch figure (20 gives +0.0168, half of 0.0336) fits "halves".
- Lows: 3 (`speedup_dalys` explainer), 4 (halving named in "Speeding up AI"), 5 (rounds 2 and 3 reported) are fixed in the text; 6 (stale simulation) is not, see Preflight.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | `speedup_dalys` explainer | The rewrite left a doubled phrase: "Only the missing-data step applies: Only the missing-data step applies here: …". | Row explainer | Delete the first "Only the missing-data step applies: ". | None |
| 2 | low | presentation | generated/distributions.json; facts/next_dollar.json | The working tree cannot run any script until the merge markers in facts/next_dollar.json are resolved (keep all three entries, with a closing `}` and `,` between the second and the third). | grep for `<<<<<<<` | Resolve the stash conflict, then run `npx tsx scripts/summaries.ts` and preflight. | None |

## Sources checked
None this round: no source, cost or reach input changed. The round 3 and 2 source checks stand.

## Drivers
Unchanged: `$ai_catastrophe_chance` (judgment, 0.0026–0.336), `$mobiliser_share` (judgment, 0.0017–0.123), `@catastrophe.ai_misuse_catastrophe_cut_per_million` (estimate, 0.0046–0.323), `$missing_data_discount` (judgment, 0.0067–0.067), `@reform_speedup.catastrophic_policy` (judgment, 0.012–0.098). The model's own judgments that move it most are the grant's share of the conferences' resources, its uptake and the misuse share.

(The Rules line read 0.17.1, this branch's release before the merge with main, where the same rules were released as 0.19.0.)
