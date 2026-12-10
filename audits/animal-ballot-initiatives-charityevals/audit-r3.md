# Audit: animal-ballot-initiatives-charityevals, round 3
Result: 2.256 ced/$ = 0.01335 years of healthy life per 1,000 dollars (range 0.000–0.1249, 48% of draws at or below zero, as audit-model prints them: the page's); cause median 0.001231 (×10.85). Verdict: pass.
Model-sha: 29b99b4fe305251f0981e48d67dec00b9f12d4f619f3e68649345d7f72ed3859
Rules: 0.15.3
Scope: a scoped verification round (audit-cea "Rounds"; text and sources only, sonnet) of the builder's changes since round 2, which had no open high or medium. The changes (git diff) are text only: the model `name`, the source notes of cage_counterfactual_adj and brl_counterfactual_adj, the write-up's "The pick" parenthesis and "How this model was checked". No value, range or formula changed.
Preflight: pass (preflight-r3.txt; no blocking line; low: generated/distributions.json out of date, run `npx tsx scripts/summaries.ts`).
Previous round: 2 had no high or medium. Its lows: R2-1 done (the parenthesis is the proposed sentence, word for word); R2-2 done (both notes cite the filing lists, "the state's filing list not searched" is gone); R2-3 left for the owner, as agreed (proposal in .claude/skills/build-cea/templates/proposals/2026-12-10-corporate-campaign-won-laws.md).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| (none) | | | | No high, medium or new low finding. | | | nil |

Checks made:

- **Result unchanged.** `scripts/audit-model.ts` prints 2.256 ced/$ = 0.01335 years per $1,000, range 0.000–0.1249, 48% at or below zero, ×10.85 the cause median: the same as round 2. The diff touches no value, range, formula or domain.
- **Name.** "Statewide farm animal ballot measures (charityevals idea model, 2026)": the part before the suffix is 37 characters, under IDEA_NAME_MAX = 45 (src/engine/attribution.ts). The summary still says what the two candidate measures are: "the first welfare standard for broiler chickens sold in California ... or an Ohio constitutional amendment taking the second-largest egg state's hens out of cages and banning sales of pork from crated sows". The summary has no number typed in; it still uses {{result}} and {{row:cost_total}}.
- **Source notes.** The Ohio note's claim (no farm-animal petition submitted to the Ohio Attorney General since 2010) and the California note's claim (none among California's active measures) are what I fetched and verified in round 2 (the Ohio AG's Petitions Submitted list, last farm-animal entry the Livestock Board Amendment, 27 Jan 2010; oag.ca.gov Active Measures, no animal, poultry, egg or livestock measure), both dated 2026-12-10. The notes keep their Ballotpedia source and quote.
- **Write-up.** "The pick" parenthesis matches R2-1's wording and my round-2 figures (17% of 2.91 for Ohio, 11% of 2.10 for California). The "How this model was checked" line states round 2's result accurately (verified the fixes, no high or medium, three lows with the status above). No comparison with other charities, a median or peers appears in the changed text.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| cage_counterfactual_adj | https://www.ohioattorneygeneral.gov/Legal/Ballot-Initiatives/Petitions-Submitted-to-the-Attorney-General-s-Offi | verified in round 2 | The note now cites it (no farm-animal petition since 2010) |
| brl_counterfactual_adj | https://oag.ca.gov/initiatives/active-measures | verified in round 2 | The note now cites it |

## Drivers
Unchanged from round 2: the shared value judgments (`$daly_per_sad`, `$mobiliser_share`, `$missing_data_discount`, `@reform_speedup.animal_laws`, `$chicken_vs_person`), cage_campaign_cost, the SADs figures, cage_p_pass and cage_share_still_caged (judgments with reference classes). Most useful next evidence: an Ohio caged share by housing type, and a poll of Ohio and California voters on the two measures.
