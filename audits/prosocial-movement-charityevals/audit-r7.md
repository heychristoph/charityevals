# Audit: prosocial-movement-charityevals, round 7
Result: 0.1365 uov/$ = 2.673 years of healthy life per 1,000 dollars (range 0.3199–17.09, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.3244 (×8.24). Verdict: fix needed.
Model-sha: c61c89041e41edfb5f75258d6917e51fec7725fa8f8e636069052d09bfb3b46e
Rules: 0.8.5
Scope: unchanged from rounds 1 to 6 (an idea model, `theoretical`, five years of budget, $2.37M). This round is a scoped verification of round 6's R6-1 to R6-5 and of what changed in the `takeoff` section since:
- takeoff_value's new formula;
- the new judgment takeoff_cost_per_member, with later_cost_per_member reading it;
- takeoff_scale_value on value only, takeoff_cost_adj and takeoff_counterfactual_adj;
- the engine's anchor change in the same release (montecarlo.ts `plan()` and `drawInto`: `rareIds` holds only events under `RARE`);
- the rescaled route shares, summary, story, write-up and proposal.

The working tree was audited as it is on disk.
Preflight: pass, no blocking line. One low: "simulation is out of date". This is a false positive of the check and doesn't matter for this model (R7-3). A fresh `simulate()` reproduces the stored entry's `q`, `mean`, `rw`, `middle` and `zero` exactly. audit-model prints no invariant violation.
Previous round:
- R6-1 (medium): resolved. `takeoff_cost_adj = 1 / (organisation_success + (1 − organisation_success) × failure_cost_share)` is 1.2645 at the defaults. In a takeoff draw the success event reads 1, so it is 1 there, as success_adj is. The best guess and the draws treat cost as the success step does.
- R6-2 (medium): resolved, and the builder is right to depart from my suggested formula. `mobiliser_share × value_per_member` would have taken the share twice on one path inside one model, because value_per_member already carries it through moved_dollar_net_value and career_change_value. INV-22 (b) requires the headline to be linear in the share, with each mobilised part halving.
  - Normalization.md 2.24's "Chains compound" is how the site handles a chain across models: INV-22 holds the models read live and "each brings its own share".
  - Within one model, the precedent is Ambitious Impact's incubated giving organisations: the share once on the money (`moved_dollar_net_value`) and once on their running cost (`egi_costs_value × mobiliser_share`).
  - Here the later movement is the same organisation, not a second mobiliser, so no overlap split like `egi_credit_share` is due.
  - The later funders' money is the mobilised resource whose cost the share nets ("s applies to the benefit minus the cost"). The counterfactual is now its own cut (takeoff_counterfactual_adj), as "Two cuts" asks.
  - Checked, with the read models held: the headline at s, s/2 and s/4 lies on a line (ratio of steps 2.000). The takeoff's part (2.121 → 1.061) and the running cost's part (−0.345 → −0.172) halve exactly.
- R6-3 (medium): partly resolved.
  - (b) is fixed: each draw's own chance is read. The mean drawn takeoff chance is 0.395% against 0.279% at the best guess.
  - (a) is not fixed, and the remaining noise has a newly found cause (R7-1).
- R6-4 and R6-5 (low): mostly fixed. Three points remain:
  - takeoff_scale_value has a reference class in its explainer but no source field.
  - The proposal still says that counting the long shot in one idea "ranks that idea", though ideas are never ranked (R7-4).
  - The write-up's `<!-- r7 -->` placeholder is waiting for this round.

## What changed, checked

**Formulas (verified).** I recomputed takeoff_value at the defaults:
- terms: 0.0027869 × 3,000,000 × (133.65 × 0.5 − 9.067) × 0.5134 × 0.8 × 1.2645;
- result: 250,781 uov, 81% of outcome_total before the unmodelled share; 1 − 0.5514 / 2.673 = 0.794 of the best guess.

The other figures:
- later_cost_per_member = 2,000 × 0.015112 × 0.3 = 9.07.
- The best guess is 2.673, and 0.5514 with takeoff_value at 0, as the builder measured.
- The route shares (TK 0.206, the takeoff 0.79), the summary's "multiplies the best guess by about five" (4.85), the story's "about four times as much again" (3.85) and the write-up's tornado (seven inputs, order and ends) match audit-model.

**takeoff_cost_per_member (sound; anchors low, R7-2).** Drawing it on its own is right. Tied to the founding years' draws, cost per member at scale was highest exactly where recruitment was worst, and a takeoff is the world where recruitment went well. The best guess ($2,000, about $670 a member-year over about three years) equals the founding years' cost per new regular ($2,100), and the range spans volunteer-run groups to congregations. Two things about the anchors:
- **National Congregations Study.** I checked it through NORC's summary of the 2018–19 wave: "the median congregation had only 70 regular participants ... and an annual budget of $100,000". The cited Baptist News page refuses automated fetches (403). The same release gives the average attendee's congregation as 360 participants and $450,000, about $1,250 a participant-year.
- **Sunday Assembly.** The charity's accounts (Charity Commission 1162995) show £22,600–£39,700 spent a year in 2020–2024. That is the central charity only: chapters pay their own venues, and no member count is given. So it doesn't yield the stated "$100 a member-year".

The net cost per member is negative in 8.3% of takeoff draws (20,000 draws), as the builder found. The draws are coherent: a takeoff with low giving and a costly community.

**Engine: the anchor keeps organisation_success (verified, unbiased).** I compared two versions at 160,000 draws:
- the takeoff's payoff × 0, with the rare key still stratified: default page figure 0.4668, setting 1 0.2777, setting 10 1.178;
- no takeoff event at all: 0.4655, 0.2762 and 1.180.

The stratification and the new anchor don't bias the base case. The anchor is set on the smooth draws with only the takeoff missed, over the best guess with only it missed.

## Page figure (risk factor × best guess at each setting)

| Draws, seeds | Setting 1 | Setting 3 (default) | Setting 10 |
|---|---|---|---|
| Stored (10,000, the model's seed) | 0.163 | 0.454 | 7.89 |
| 10,000, 20 seeds, as built | −0.39 to 0.22 (negative in 5) | 0.04 to 0.60 | 7.9 to 32 |
| 160,000, 5 seeds, as built | −0.18 to 0.09 | 0.21 to 0.48 | 10.5 to 15.5 |
| 10,000, 20 seeds, stratified at each draw's chance (R7-1 fix) | −0.08 to 0.18 (mean 0.04) | 0.29 to 0.55 (mean 0.41) | 9.1 to 12.5 (mean 10.7) |
| Payoff × 0 (no long shot), 20 seeds | 0.27 to 0.28 | 0.46 to 0.48 | 1.14 to 1.22 |

A direct estimate over 100,000 takeoff worlds (three seeds, agreeing to 1%) gives:
- the takeoff's expected value adds about 4.5 years of healthy life per $1,000 at the drawn chance;
- its harm worlds add −0.124 in expectation;
- the worst 1% of takeoff worlds are below −700 per $1,000 (the median one is +370).

So the cautious settings genuinely pull the figure down hard, and the default too, by about a tenth.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| R7-1 | medium | plausibility | the takeoff's simulation (src/engine/montecarlo.ts `drawInto`); write-up, summary, proposal | The page figure is still set by sampling noise. The cause is new: the rare key is stratified at its best-guess chance p0 (`p.rare`, 0.279%), but since 0.8.5 the takeoff happens when u is below the draw's own chance (mean 0.395%). About 30% of the takeoff's probability therefore falls outside the stratum. There it is sampled by ordinary draws at about 40× the stratum's weight (1.1 against 0.028), so a few dozen heavy-weighted takeoffs, many of them in the long harm tail, decide the figure.<br><br>At the page's 10,000 draws, other seeds give a default figure from 0.04 to 0.60, and the most cautious setting is negative in a quarter of them. The text built on the stored seed is therefore wrong about what the long shot does:<br>• "at the default ... leaves the figure about where it is" (write-up; the proposal's **Why.** similarly);<br>• "from about 0.16 at the most cautious setting to about 8".<br>Better sampled, the long shot lowers the default figure by about a tenth (0.41 against 0.47), takes the most cautious one to about nothing (0.04 against 0.28), and gives about 11 at the expected-value setting. | Table above. `drawInto`: `u[key] = hit ? p.rareRandom() * p0 : p0 + ...` with p0 from `p.rare` (the best guess), while `q = ... drawnChance[e.id]`. A scratch copy with the fix: 20 seeds settle to the last row but one. | **Engine.** In `drawInto`, compute `drawnChance` before stratifying. For each rare key, take `p0` as the least of its rare events' drawn chances in this draw (`inputs[e.id] ?? drawnChance[e.id]`, else `e.p`). Keep the weights `p0 / RARE_SHARE` and `(1 − p0) / (1 − RARE_SHARE)`, so every hit falls in the stratum and stays unbiased. Record it as a patch to rule rare-long-shots and re-run `npx tsx scripts/summaries.ts`.<br><br>**Text.** Then restate from the stored figures:<br>• write-up summary paragraph: "at the default it lowers the figure by about a tenth, and at the most cautious settings to about nothing, because in about one takeoff in twelve ...";<br>• write-up tornado paragraph: the figures from setting 1 to 10;<br>• summary: "set against ... which at the default outweighs it slightly";<br>• the proposal's **Why.**<br><br>Don't type page figures that only one seed supports. | Best guess none. Page figure at the default about 0.45 → 0.42, at setting 1 0.16 → about 0.06, at setting 10 7.9 → about 11. |
| R7-2 | low | source | takeoff_cost_per_member | The anchors don't quite give what the explainer says.<br>• The Sunday Assembly figure is the central charity's spending only (Charity Commission 1162995: £22,600 to £39,700 a year, 2020–2024), with no member count, so it doesn't yield "$100 a member-year".<br>• The congregation figure is a ratio of two medians. The attendee-weighted figure from the same release, $450,000 for 360 participants (about $1,250 a year, about $3,750 for a three-year member), puts the best guess at about half a congregation's cost, without saying why.<br>• The cited Baptist News page returns 403 to fetches. | NORC, "Tracking the professional and economic outlook of congregations" (2018–19 National Congregations Study). Charity Commission register, Sunday Assembly, financial history. | Cite NORC's page (https://www.norc.org/research/library/tracking-the-professional-and-economic-outlook-of-congregations.html) with both the median and the average-attendee figures. Cite the Charity Commission register for Sunday Assembly as central costs only, and call the $100 low end a judgment for groups meeting in free space. Say why the best guess is half a congregation's cost: volunteer leaders, shared venues, as the founding years' cost per regular shows. | At $3,750: best guess 2.673 → 2.371 (−11%), within the stated range. |
| R7-3 | low | presentation | scripts/preflight.ts (site code) | Preflight's "simulation is out of date" fires for every model with a stored simulation, right after `summaries.ts`. It compares `simulate()` with the stored entry, which `storedDistribution()` extends with `judgment` and `points`, and `sameJson` fails on the extra keys. `summaries.ts --check` passes, and a fresh simulate reproduces the stored shape exactly, so it doesn't matter for this model. | scripts/preflight.ts line 189: `const fresh = simulate(lib, m)`; src/engine/figures.ts `storedDistribution`. | In scripts/preflight.ts, compare `storedDistribution(lib, m)` with `distributions[id]`. | none |
| R7-4 | low | presentation | proposal 2026-12-04-idea-movement-takeoff.md | **Why.** still says "Counted in one idea alone it ranks that idea for a counting rule, not for its work". Ideas are shown on the Ideas page and never ranked, which answers that objection (carried over from R6-4). | build-idea-cea: "shown on the Ideas page, never ranked". | Write: "Ideas are never ranked, so counting it in one idea first ranks nothing; this proposal makes it the rule for every idea of the kind, for one consistent way." Restate the default-setting sentence after R7-1. | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| takeoff_cost_per_member | https://baptistnews.com/article/another-major-study-confirms-most-american-congregations-are-small-but-most-churchgoers-attend-large-congregations/ | unreachable (403) | Same figures confirmed at NORC: "median congregation had only 70 regular participants ... and an annual budget of $100,000"; average attendee 360 participants and $450,000. |
| takeoff_cost_per_member (explainer) | https://register-of-charities.charitycommission.gov.uk/charity-search/-/charity-details/5056798 | verified (register summary) | Sunday Assembly, 1162995: expenditure about £22.6k (2020), £30.8k, £39.7k, £24.2k, £24.7k (2024). Central charity only. |
| takeoff rows of round 6 | — | not re-checked | Unchanged sources, verified in rounds 4 and 6. |

## Drivers
The top drivers by audit-model's tornado:
1. `$missing_data_discount` (shared);
2. `$mobiliser_share` (shared);
3. takeoff_members (judgment; Stark, the Latter-day Saints, Alcoholics Anonymous);
4. `$discount_rate` (shared);
5. takeoff_given_success (judgment; base rates for new religions).

Next come pledge_share and giving_per_pledger_year (judgments with anchors). On the page, the long-shot setting moves the figure most. What would most improve the model is R7-1's engine fix, so that the page measures the long shot (and its harm tail) rather than a few dozen heavily weighted draws, and then text that states what the settled figures show.
