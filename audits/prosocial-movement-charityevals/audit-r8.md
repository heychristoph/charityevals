# Audit: prosocial-movement-charityevals, round 8
Result: 0.1364 uov/$ = 2.672 years of healthy life per 1,000 dollars (range 0.3250–17.16, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.3366 (×7.94). Verdict: fix needed.
Model-sha: 9d021285eb484e83ace9201834e7e76884379a5211794e077b21ba9c41377ef7
Rules: 0.11.3
Scope: unchanged from rounds 1 to 7 (an idea model, `theoretical`, five years of budget, $2.37M). This round is a scoped verification of round 7's R7-1 to R7-4 and of what changed since, on branch claude/prosocial-takeoff-179638970113675 at 7ab15599 (clean tree):
- the engine, merged to main as PR 101 (rules 0.11.3): `drawInto` in src/engine/montecarlo.ts stratifies each rare key at the least drawn chance of its rare events in that draw;
- the merge of main, which changed this model on its own: the short name, and the nature levers on the diet branch (rule ecosystem-earth-systems);
- takeoff_cost_per_member's explainer and source (R7-2);
- the text of the write-up, the model summary and the proposal (R7-1, R7-4).

Preflight: pass, no blocking line. One low: "simulation is out of date". This is R7-3's false positive, still in the site code: a fresh `simulate()` reproduces the stored entry (`middle` 0.6773, `mean` 1.991). audit-model prints no invariant violation.
Previous round:
- R7-1 (medium): partly resolved.
  - The engine fix is in, as suggested. `p0` is the least drawn chance of the key's rare events (`inputs[e.id] ?? drawnChance[e.id]`, else `e.p`), so every takeoff now falls in the stratum, with weights `p0 / RARE_SHARE` and `(1 − p0) / (1 − RARE_SHARE)`.
  - It is unbiased: the mean at setting 10 agrees across 20 seeds at 10,000 draws (7.31), five seeds at 100,000 (7.25) and four at 200,000 (7.60).
  - But the page figure still hasn't settled at the stored 10,000 draws, for a different cause (R8-1).
  - The text was restated from the stored seed, so it still doesn't hold across seeds (R8-2).
- R7-2 (low): resolved.
  - The source is now NORC's page, and its quote has both figures: the median congregation (70 participants, $100,000) and the average attendee's (360 participants, $450,000). Verified today.
  - Sunday Assembly is described as its central charity only (£22,600 to £39,700 a year), with the low end called a judgment for groups that meet in free space.
  - Why half a congregation's cost: $1,250 a member-year × 3 = $3,750, half of that is about $2,000, because of volunteer leaders and shared venues, as the founding years' cost per new regular (about $2,100) shows.
  - One stale line remains (R8-3).
- R7-3 (low, site code): carried. scripts/preflight.ts line 189 still compares `simulate()` with the stored entry, which `storedDistribution()` extends with `judgment` and `points`. It is outside this branch.
- R7-4 (low): resolved. The proposal's **Why.** now reads: "Ideas are shown on the Ideas page and never ranked, so counting it in one idea first ranks nothing; this proposal makes it the rule for every idea of the kind, for one consistent way".
- Main's round 4 (the re-stamp receipt, text at /tmp/ps/main-audit-r4.md) was replaced on this branch by rounds 4 to 7. Its changes are covered here: the name shortened, and the ecosystem-earth-systems re-stamp (headline +0.0021%). See the merge check below.

## What changed, checked

**The merge (verified, both kept).** I compared the model with main (9b82f85b) and with 05b02a9b, the branch before the merge.
- **outcome_total** contains both `+ takeoff_value` and `uov_from_existence`.
- **Main's changes:**
  - main's ten new rows are byte-identical to main's (ruminant_share, habitat_species_per_kg_meat, freed_land_ha_per_kg_meat, freed_land_ha, freed_land_to_nature_share, habitat_species_per_freed_ha, restoration_discount, existence_dalys_total, existence_dalys_bridged, uov_from_existence), and so is uov_from_tco2e;
  - the name is main's short one;
  - main's species route is added;
  - main's route-table line in the write-up ("species on the land freed") is kept.
- **The branch's side, unchanged since round 7 apart from the R7 fixes:**
  - the takeoff rows, the other 23 routes, the gaps, the story and the sections are as round 7 left them;
  - only takeoff_cost_per_member (R7-2) changed, and the summary sentence (R7-1).
- Main's summary is unchanged since the merge base, so the branch's summary stands.

**Page figure: best guess × risk factor, years of healthy life per $1,000.** I simulated the model as stored, then with `+ takeoff_value` removed from outcome_total. Seeds vary by the model id's hash, as in round 7.

| Draws, seeds | Setting 1 | Setting 3 (default) | Setting 10 |
|---|---|---|---|
| Stored seed, 10,000 draws (= generated/distributions.json) | 0.120 | 0.472 | 7.85 |
| 10,000 draws, 20 seeds (the page's engine) | −0.31 to 0.15 (mean −0.04; ≤ 0 in 11) | 0.15 to 0.50 (mean 0.36) | 6.0 to 8.4 (mean 7.3) |
| 100,000 draws, 5 seeds | −0.18 to 0.04 | 0.24 to 0.43 | 6.7 to 7.5 |
| 10,000 draws, `RARE_SHARE` 0.5, 20 seeds | −0.17 to 0.12 (mean −0.02) | 0.26 to 0.47 (mean 0.37) | 6.9 to 8.2 (mean 7.6) |
| **200,000 draws, `RARE_SHARE` 0.5, 4 seeds (settled)** | **−0.06 to −0.01 (about −0.03)** | **0.35 to 0.38 (about 0.36)** | **7.4 to 7.7 (about 7.6)** |
| Without the takeoff, 10,000 draws, 20 seeds | 0.35 to 0.36 | 0.48 to 0.50 | 0.82 to 0.90 |

Settled, compared with the figure without the takeoff:
- at the default, the long shot lowers the page figure by about a quarter (0.36 against 0.49);
- at the most cautious setting, it takes the figure to about zero, just below (−0.03 against 0.36);
- at the expected value, it multiplies the figure about nine times (7.6 against 0.86).

The builder's figures with the takeoff on the stored seed (0.453 / 0.093 / 11.2) don't reproduce: that seed gives 0.472 / 0.120 / 7.85, as stored. No seed reaches 11.2 at setting 10. The builder's figures without the takeoff (0.479 / 0.347 / 0.833) reproduce exactly.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| R8-1 | medium | plausibility | the stored simulation (src/engine/montecarlo.ts `RARE_SHARE`, `RARE_DRAWS`; src/engine/figures.ts `storedDistribution`) | The page figure still moves with the seed at the stored 10,000 draws.<br><br>All of the about 1,000 takeoff draws now fall in the stratum (R7-1 fixed). The new cause is inside the stratum: the takeoff's payoff has a heavy tail on both sides, a product of wide judgments (members, cost per member, scale value, wait). The cautious settings weigh the worst draws most: at power 2 the single lowest draw counts in full, and the bottom tail counts about twice its chance. So a handful of takeoff worlds set settings 1 and 3.<br><br>The stored seed is near the top of the range: 0.472 at the default against 0.36 settled (+31%), and 0.120 at the most cautious setting against −0.03. Tenfold draws (100,000) still spread 0.24 to 0.43 at the default. Half the draws in the stratum and 200,000 draws settle it. | The table above. The scratch engine is a copy of montecarlo.ts with `RARE_SHARE` read from the environment; at 0.1 it reproduces the stored entry exactly. | **Engine (a patch to rule rare-long-shots, rules 0.11.4).**<br>• For the stored simulation of a model with a rare key: `RARE_SHARE` 0.5 and 200,000 draws (`storedDistribution` calling `simulate(lib, m, 200000)`, with `RARE_SHARE` 0.5 in montecarlo.ts).<br>• The weights stay `p0 / RARE_SHARE` and `(1 − p0) / (1 − RARE_SHARE)`. The 100,000 smooth draws are ample: the figure without the takeoff already agrees to ±2% at 10,000.<br>• The page's re-simulation after a reader's edits (`simulateInSteps`) can keep 10,000.<br>• Check that five seeds agree within ±5% at setting 3 and within ±0.05 at setting 1, then re-run `npx tsx scripts/summaries.ts`. | Best guess none. Page figure, stored to settled: default 0.47 → about 0.36; setting 1 0.12 → about −0.03; setting 10 7.85 → about 7.6. |
| R8-2 | medium | presentation | summary; write-up summary paragraph and tornado paragraph; proposal **Why.** | What the text says about the settings holds on the stored seed only, and the restated sizes are wrong once settled:<br>• the write-up says "lowers the figure slightly, by up to about a tenth", and the proposal "(by up to about a tenth)". Settled, it lowers it by about a quarter. Across the page's own seeds, the change at the default runs from a rise of 1% to a fall of 70%.<br>• "at the most cautious setting it takes most of the figure away" (write-up, proposal). Settled, it takes all of it, to just below zero; it is ≤ 0 in 11 of 20 seeds.<br>• tornado paragraph: "from a small fraction of the default figure at the most cautious setting". Settled, it is about zero, just below.<br>• summary: "which at the default setting outweighs it slightly". Settled, by about a quarter. | The table above (settled row against the row without the takeoff). | After R8-1, restate from the stored, settled figures and type no figure one seed alone supports:<br>• **write-up summary paragraph:** "There it lowers the figure by about a quarter, and at the most cautious setting it takes the figure to about zero, because in about one takeoff in twelve ...";<br>• **write-up tornado paragraph:** "from about zero at the most cautious setting to about twenty times the default figure at the expected value";<br>• **summary:** "... the good it does, which at the default setting outweighs it, lowering the figure by about a quarter";<br>• **proposal Why.:** "At the site's default setting for long shots it lowers the page figure by about a quarter, and the most cautious setting takes it to about zero, since in about one takeoff in twelve the running costs exceed the good done."<br><br>Check each sentence against five seeds of the fixed engine. | none |
| R8-3 | low | presentation | proposal 2026-12-04-idea-movement-takeoff.md, **The diff** item 3 | takeoff_cost_per_member's anchor still reads "volunteer-run groups to the median US congregation's spending per participant". The row now anchors on the average attendee's congregation (about $1,250 a member-year) and takes half its cost for a three-year member. | models/global-health/prosocial-movement-charityevals.json, takeoff_cost_per_member explainer | Write: "(judgment, $300 to $6,000, best $2,000: volunteer-run groups meeting in free space to about half the average US congregation attendee's cost for a three-year member, NORC's National Congregations Study 2018–19)". | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| takeoff_cost_per_member | https://www.norc.org/research/library/tracking-the-professional-and-economic-outlook-of-congregations.html | verified | "the median congregation had only 70 regular participants, counting both adults and children, and an annual budget of $100,000. At the same time, the average attendee worshiped in a congregation with 360 regular participants and a budget of $450,000", the row's quote word for word. |
| takeoff_cost_per_member (explainer, Sunday Assembly) | https://register-of-charities.charitycommission.gov.uk/charity-search/-/charity-details/5056798 | not re-checked | Verified in round 7 (£22.6k to £39.7k, 2020 to 2024); the explainer now states that range as the central charity's only. |
| nature rows (main's) | — | not re-checked | Shared facts of rule ecosystem-earth-systems, audited with that rule; byte-identical to main's. |

## Drivers
The tornado is unchanged in order from round 7:
1. `$missing_data_discount` (shared);
2. `$mobiliser_share` (shared);
3. takeoff_members (judgment);
4. `$discount_rate` (shared);
5. takeoff_given_success (judgment).

On the page, the long-shot setting moves the figure most: from about −0.03 to about 7.6 settled.

What would most improve the model is R8-1: enough takeoff draws for the cautious settings to settle, since they rest on the takeoff's harm tail. Then text from the settled figures (R8-2).
