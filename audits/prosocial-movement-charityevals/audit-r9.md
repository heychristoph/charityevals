# Audit: prosocial-movement-charityevals, round 9
Result: 0.1364 uov/$ = 2.672 years of healthy life per 1,000 dollars (range 0.4109–21.68, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.3366 (×7.94). Verdict: pass.
Model-sha: f71b1ed286220e3714a296bcaf69afac74b4c20c1d55d52376cc06a4d97ea1a3
Rules: 0.11.4
Scope: unchanged from rounds 1 to 8 (an idea model, `theoretical`, five years of budget, $2.37M). This round is a scoped verification of round 8's R8-1 to R8-3 and of what changed for them, on branch claude/prosocial-takeoff-179638970113675 at ea097a55 (clean tree):
- the engine (src/engine/montecarlo.ts, PR 120, merged into this branch; rules 0.11.4): `RARE_SHARE` 0.5, `RARE_STORED_DRAWS` 100,000 in `simulate()`, the rare event's chance read from the rows `headlineAndRows` returns (`p.rowsRead`), the anchor's middle from the first 10,000 draws; `RARE_DRAWS` 10,000 kept for `simulateInSteps`;
- the regenerated generated/distributions.json entry;
- the text: the model summary, the write-up's summary paragraph, tornado paragraph and round-8 line, the proposal 2026-12-04-idea-movement-takeoff.md (**Why.**, the engine paragraph, diff items 1 and 3);
- the model JSON changed only in the summary and one route note (see R9-2).

Preflight: pass, no blocking line. One low: "simulation is out of date". This is R7-3's false positive: a fresh `simulate()` with every stored simulation loaded reproduces the stored entry exactly (`middle` 0.6773, `mean` 1.899, `zero` 0.0003409, `rw` at power 2 −0.003225). audit-model prints no invariant violation.
Previous round:
- R8-1 (medium): resolved. See "The engine" and the table below.
- R8-2 (medium): resolved. Every restated sentence holds across ten seeds within its "about"; the stored seed sits near the middle. Wording lows remain (R9-1, R9-3, R9-4).
- R8-3 (low): resolved. Diff item 3 now reads "volunteer-run groups to about half the average US congregation attendee's cost for a three-year member, NORC's National Congregations Study", which matches the row's explainer.
- R7-3 (low, site code): carried. scripts/preflight.ts line 191 still compares `simulate()` with the stored entry, which `storedDistribution()` extends with `judgment` and `points`.

## What changed, checked

**The engine (correct, unbiased).**
- **Stratification.** A rare key's uniform draw falls below p0 in half the draws, uniform on [0, p0), so its density there is 0.5 / p0. The weights `p0 / RARE_SHARE` and `(1 − p0) / (1 − RARE_SHARE)` are the right importance weights for any `RARE_SHARE`. The stratum uses its own stream (`rareRandom`), so the inputs' stream, and the first 10,000 draws, are the same as before.
- **The chance from the headline's rows.** `headRows` returns `v` from the same `run()` that `compute()` reads, and the rare ids are in `rowsRead`. I ran an instrumented copy that compared `compute()` with `rows` for every rare id: no mismatch in 3,000 draws. One side effect is in R9-5.
- **The anchor from the first 10,000 draws.** The smooth draws with the long shot missed are independent and do not depend on the stratum, so the first 10,000 are an unbiased subsample, and unweighted quantiles are right. The stored seed's middle is 0.6773 (first 10,000) against 0.6681 (all 100,000), 1.4%. Across ten seeds it runs 0.650 to 0.675.
- **Unbiased.** The mean multiple agrees across ten seeds (1.82 to 1.92), and so does the expected-value figure (10.4 to 11.0). A copy of the old engine (`compute()` for the chance, the anchor over every draw) gives 0.368 / −0.009 / 10.8 on the stored seed, against the new engine's 0.361 / −0.010 / 10.7.
- **Where it applies.** `simulate()` raises any model with a rare key to 100,000 draws, `storedDistribution()` included. `simulateInSteps()` keeps 10,000 (R9-6).

**Page figure: best guess × risk factor, years of healthy life per $1,000, measured as the site does.** Every model's stored simulation in generated/distributions.json is loaded, and only this model's entry is replaced by the fresh simulation. Seeds vary by the model id's hash. Without the takeoff means `+ takeoff_value` removed from outcome_total, with no rare key, so 1,000 draws, the site's stored size.

| Draws, seeds | Setting 1 | Setting 3 (default) | Setting 10 |
|---|---|---|---|
| Stored entry (= fresh, seed 0, 100,000 draws) | −0.0098 | 0.361 | 10.7 |
| 100,000 draws, 10 seeds (0–9) | −0.051 to 0.012 (mean −0.029) | 0.328 to 0.388 (mean 0.347, SD 5.5%; nine within ±6% of the mean, one +12%) | 10.4 to 11.0 (mean 10.8) |
| Without the takeoff, 6 seeds (0–5) | 0.269 to 0.285 (mean 0.278) | 0.452 to 0.480 (mean 0.468; stored seed 0.464) | 1.14 to 1.22 (mean 1.18) |
| Model page re-simulated at the reader's setting, 10,000 draws (seed 0 is the page's; seeds 1, 2) | −0.026; 0.090; −0.063 | 0.340; 0.453; 0.318 | 10.6; 10.6; 10.5 |

The builder's site-style figures reproduce exactly: 0.361 / −0.010 / 10.7 with the takeoff, 0.464 / 0.276 / 1.17 without it (seed 0).

**Settled.** The stored default is 4% above the ten-seed mean, setting 1 is within 0.02 of it, and setting 10 within 1%. Round 8's spread at the stored size was 0.15 to 0.50.

**The text against the seeds.**
- "lowers the figure by about a fifth": the stored seed gives 22%; across the seeds it ranges from 17% to 30%, mean 26% (R9-3).
- "takes the figure to about zero" (setting 1): −0.05 to 0.01, against 0.28 without the takeoff. It holds.
- "multiplies the expected-value figure about ninefold": 10.4 to 11.0 against 1.14 to 1.22, 8.5 to 9.6 times. It holds.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| R9-1 | low | presentation | write-up, summary paragraph | The paragraph still says the long shot "is drawn as one event (in a tenth of the simulated worlds, weighted back to its chance)". Since 0.11.4 it is half. | src/engine/montecarlo.ts `RARE_SHARE = 0.5`; docs/normalization.md 2.18 | Write "(in half of the simulated worlds, weighted back to its chance)". | none |
| R9-2 | low | presentation | routes, the ruled-out "drop the diet" route note | The note was changed from "by about a quarter each" to "by about a fifth each", but it kept "about 1.6 times the result". 1.25² ≈ 1.56, while 1.2² = 1.44. This looks like a stray replacement; the route is outside round 8's findings. | `git diff 7ab15599 HEAD -- models/` | Restore "by about a quarter each". | none |
| R9-3 | low | presentation | model summary; write-up summary paragraph; proposal **Why.**; round-8 line; inventory/rule-changes/rare-long-shots.md | "About a fifth" is the stored seed's 22%; the ten seeds' mean is 26%.<br><br>"Six simulations agree within about 5%" (write-up) and "settle it within about 5%" (montecarlo.ts comment) are the SD measured site-style: one seed in ten is 12% off.<br><br>The rule log's "six seeds give 0.36 to 0.40" was measured with this model's simulation alone; site-style, ten seeds give 0.33 to 0.39. | The table above. | Write "by a fifth to a quarter" in the summary, the write-up and the proposal.<br><br>In the round-8 line write "agree within about a tenth".<br><br>In the rule log write "ten seeds give 0.33 to 0.39 with every stored simulation loaded". | none |
| R9-4 | low | presentation | write-up, summary paragraph | Two multiples follow each other: "At its expected value it multiplies the best guess by about five" and "At its expected value it multiplies the figure about ninefold". A reader can't tell which is which. The second is the page figure at the expected-value setting against the figure without the long shot (10.7 / 1.17). It is larger because the takeoff's payoff, a product of wide judgments, averages more over the draws than at its inputs' best guesses. | The table above; best guess 2.672 against 0.552 without the takeoff. | Write: "At the expected-value setting the page figure is about nine times what it would be without the long shot, more than the best guess's fivefold because its payoff averages more over the uncertain inputs than at their best guesses." | none |
| R9-5 | low | structure (site code) | src/engine/montecarlo.ts `rowsRead` | The speed-up is not behaviour-neutral, though the commit describes it as one. `chance()` serves every event on a rare key. organisation_success (`@meta.success_chance_new_org`, range 0.50 to 0.63) is neither in `inputs` nor in `rowsRead`, so it is now drawn at its best guess (0.557) instead of its drawn chance. This matches 2.18's "other events still read their chance at its best guess", and the takeoff still implies success in every draw. | Copies of the engine at 3,000 draws, seed 0: mean 1.903 (old) against 1.904 (new); `rw` at power 2 −0.0325 against −0.0328. The rare ids' chances are identical. | Record it in the 0.11.4 line of inventory/rule-changes/rare-long-shots.md: "a likely event sharing a rare key now reads its best-guess chance, as other events do".<br><br>Alternatively, add `...events.filter((e) => e.key in rare && e.p >= RARE).map((e) => e.id)` to `rowsRead`, to keep the old draws. | under 1% |
| R9-6 | low | plausibility (site code) | src/components/ModelView.tsx line 33; src/lib/live-distribution.ts | On the model page, the long-shot setting counts as an override, so moving it re-simulates at 10,000 draws (`RARE_DRAWS`). The page's seed happens to agree with the stored figures, but at 10,000 draws other seeds spread widely (default 0.32 to 0.45). A reader who moves any other slider gets a figure with that noise, and the model page at setting 1 (−0.026) differs slightly from the Ideas page, which reads the stored entry (−0.010). | The table above (the last row). | In ModelView, don't re-simulate when `long_shot_value` is the only override, as the rankings do, so the page and the Ideas page agree. | none on the stored figure |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| — | — | not re-checked | No source or sourced value changed since round 8. R8-3 was the proposal's wording of takeoff_cost_per_member's anchor, checked against the row's explainer (NORC page verified in round 8). |

## Drivers
The tornado is unchanged in order from round 8:
1. `$missing_data_discount` (shared);
2. `$mobiliser_share` (shared);
3. takeoff_members (judgment);
4. `$discount_rate` (shared);
5. takeoff_given_success (judgment).

On the page, the long-shot setting moves the figure most: about −0.03 at setting 1, 0.35 at the default, 10.8 at the expected value, settled.

What would most improve the model now is wording, not numbers (R9-1, R9-3, R9-4). The engine's remaining noise is about 5% between seeds at the stored size, and the stored seed is 4% from the settled mean.

Re-stamped (9 Dec 2026): round 9's wording lows: the drop-the-diet route note restored to 'a quarter each', the summary says the default figure falls by a fifth to a quarter. Mechanical: headline unchanged, against ea097a55.
