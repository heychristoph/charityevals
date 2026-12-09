# Audit: prosocial-movement-charityevals, round 6
Result: 0.06332 uov/$ = 1.240 years of healthy life per 1,000 dollars (range 0.1279–6.479, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.3244 (×3.82). Verdict: fix needed.
Model-sha: 5ebeb764b978907c3fee8ba5229e79a0046df3d7334b24aedd3aa0e58512b2de
Rules: 0.8.5
Scope: unchanged from rounds 1 to 5. This is an idea model (`theoretical`, no `runs`) filed under policy-research-meta, with five years of budget ($2.37M) counted against what those years buy. This round is a scoped verification of the owner's decision to count the long shot (the movement takes off into a mass movement of a million members or more) in the result, now that the engine draws rare events by stratifying (rule rare-long-shots, docs/normalization.md 2.18). The changes in scope:
- the new section `takeoff` and its ten rows, with `takeoff_value` added to `outcome_total`;
- `organisation_success` drawn `{with: "movement"}`;
- the route set to `modelled`, with every other route's and gap's share rescaled and a new gap;
- the summary, the story sentence and the write-up (summary paragraph, route table, How the model works, tornado, Biggest uncertainties, What isn't modelled).

The best guess goes from 0.5514 to 1.240. The proposal file is unchanged since commit c78d0df6.
Preflight: pass, no blocking line. One low: generated/distributions.json is out of date for this model (run `npx tsx scripts/summaries.ts`). audit-model prints no invariant violation.
Previous round: round 5 had no high or medium. Its three lows were fixed:
- R5-1: the proposal now has **The diff.** and an **Ordinary growth.** paragraph, and its figures are restated.
- R5-2: the backlash cell reads "about −2%".
- R5-3: the write-up says "Five rounds".

## What changed, checked

**Formulas and units (verified, except R6-1 and R6-2).** I recomputed every takeoff row by hand at the defaults:
- takeoff_chance = 0.5574 × 0.005 = 0.002787 (1 in 359);
- value_per_member = (62,773 + 8,076) / (591 × 0.8167) = 146.8 uov;
- later_cost_per_member = 25,000 / 15 × 0.01633 × 0.3 = 8.16 uov;
- takeoff_wait_discount = 1.03^−17 = 0.513;
- takeoff_value = 0.002787 × 3,000,000 × 138.6 × 0.513 × 0.5 × 0.3 = 89,243 uov, about 56% of outcome_total.

Every term is in units of value per person or per world. The takeoff passes through `(1 + unmodelled_benefits_adj)`, so the backlash share grows with it, as the gap says.

**Double counting with the giving and careers branches (none found).** The takeoff counts members who join after year five, and the base case counts those who join in years one to five. value_per_member removes the success step it divides out, so success enters the takeoff once, through takeoff_chance. The extra wait is net of the base case's `join_wait_years`. Ordinary growth short of a takeoff stays left out, so nothing overlaps it.

**One event drawn with organisation_success (verified).** Both rows carry key "movement". The key's least chance (0.0028) is under `RARE`, so its uniform draw is stratified, and a takeoff (u < 0.0028) always falls in a success world (u < 0.557). In every hit draw the success step reads 1, so value_per_member is the success world's value.

**Judgments, ranges and anchors.**

| Row | Range | Anchor | Status |
|---|---|---|---|
| takeoff_given_success | 0.1–0.5–2% | Barker 1999, the Latter-day Saints and other million-member religions, Alcoholics Anonymous, Ethical Culture, Sunday Assembly, Stark | Sound. The source note still says "to check against the chapter", although round 4 verified the passage (low, R6-5). |
| takeoff_members | 1M–3M–20M | Deseret News on Stark (1984) | Verified this round (below). |
| takeoff_join_years | 10–20–35 | Alcoholics Anonymous (2,087,840 members in 2018, from 1935) | Fine. |
| takeoff_scale_value | 30–50–80% | Reasoned from GiveWell's yearly money moved. My arithmetic: 1M × 30% × $6,500 × 30% ≈ $585M a year, which checks. | The 50% has no reference class and no source field. Not a top-10 driver (low, R6-5). |
| takeoff_credit_share | 10–30–60% | None | R6-2. |

**Round 4's wording fixes (carried over).**
- The takeoff_given_success explainer and the write-up say "only a very few claim a million members or more" / "only a very few claim millions".
- Alcoholics Anonymous is "a fellowship without a church".
- Sunday Assembly "shrank from about 70 chapters to 48 by 2019".

**The owner's decision, as recorded.**
- The model records it honestly. The `takeoff` section's explainer says counting the takeoff departs on purpose from I1, calls it "the owner's decision, December 2026", and names the proposal.
- The write-up says the departure is on purpose but not whose decision it is.
- The proposal now contradicts the model (R6-4). Its **Why.** still ends "so the model keeps the route left out, with its size, and `pending` this file". Its "Two problems to solve first" are described as open, and its diff item 1 (the engine) as to do. The engine change has landed (rules 0.8.5). Its one-consistent-way argument against counting the takeoff in one idea alone is not answered anywhere. Ideas are never ranked, which would answer it.
- Neither idea-rows.md I1 nor normalization.md section 5 notes the exception. Rule text is the owner's to change, so I leave that as a note.

**Shares, gaps, summary, story, write-up.**
- The tornado in the write-up matches audit-model in order and to two figures on all seven inputs:
  - mobiliser_share 0.2047–4.378;
  - missing_data_discount 0.2091–2.588;
  - takeoff_members 0.7810–5.143;
  - discount_rate 3.552–0.5654;
  - pledge_share 0.4844–2.374;
  - takeoff_given_success 0.6891–3.306;
  - giving_per_pledger_year 0.7169–2.199.
- The other routes' and gaps' shares are their round-5 values × 0.445, checked row by row.
- The takeoff itself is shown as 0.57 (57% in the route table). The model gives 1 − 0.5514 / 1.240 = 0.555, and the routes' own ×0.445 implies the same (low, R6-5).
- The summary's and write-up's "more than doubles the best guess" (1.240 / 0.5514 = 2.25) and the story's "about as much again" (1.25×) check.
- The summary's "counts at a small part of its odds" for the default setting checks: at a ≈ 1.52, a weight of p^a counts about p^0.52 ≈ 5% of its odds.
- Stale or loose wording is collected in R6-5:
  - "Beside it is a long shot" (summary and write-up) reads as left out.
  - What isn't modelled still gives growth as "about 15% more", which is of the base case. It is about 7% of the result.
  - The write-up doesn't say that at the most cautious setting the long shot lowers the figure slightly (below).

## Page figure on the new engine

I computed the page's headline, best guess × the risk factor (src/engine/model.ts `riskNode`), from a fresh `simulate()` of the working tree. My scratch library holds the non-grant models only, so its best guesses run about 5% above audit-model's: 1.300 against 1.240, and 0.577 against 0.551 without the takeoff. The ratios are what matter. Three versions of the model share the same draws:
- **No takeoff**: as before the change.
- **Payoff nil**: the change with `takeoff_value` × 0. Its draws and stratification are identical to the working tree's.
- **Counted**: the working tree.

| Setting | Draws | No takeoff | Payoff nil | Counted |
|---|---|---|---|---|
| 1 | 1,000 | 0.377 | 0.355 | 0.356 |
| 1 | 10,000 | 0.373 | 0.366 | 0.367 |
| 1 | 40,000 | 0.370 | 0.372 | 0.357 |
| 3 (default) | 1,000 | 0.522 | 0.486 | 0.586 |
| 3 (default) | 10,000 | 0.516 | 0.505 | 0.561 |
| 3 (default) | 40,000 | 0.511 | 0.513 | 0.550 |
| 10 (expected value) | 1,000 | 0.928 | 0.840 | 5.76 |
| 10 (expected value) | 10,000 | 0.911 | 0.881 | 3.54 |
| 10 (expected value) | 40,000 | 0.895 | 0.901 | 3.22 |

What the table shows:
- **The structure is unbiased.** "Payoff nil" converges on "No takeoff" (40,000 draws: 0.513 against 0.511, 0.372 against 0.370). Stratifying the key and anchoring on the failure branch don't bias the base case. The anchor uses the failure branch because organisation_success shares the rare key and is missed with it; at 40,000 draws its middle is 0.653 against 0.658.
- **At the default the long shot adds about 7%** (0.513 → 0.550 at 40,000 draws, same draws). At the page's 1,000 draws it adds about 20% (0.486 → 0.586). The builder's 0.472 → 0.533 (+13%) mixes that with a change of draws. The direction is right, and half the size is sampling noise.
- **At setting 1 the long shot lowers the figure by about 4%** with the same draws at 40,000 (0.372 → 0.357). This is genuine, not noise, contrary to "within the 1,000-draw noise" in the change list. In about 3% of takeoff worlds the members' giving does less good than the movement's running cost (value_per_member < later_cost_per_member at the joint low ends). There a takeoff is a large net harm: the counted version has 0.0075% of draws at or below zero, against none without it. The most cautious setting weighs harm most (2.18). So this long shot is not purely positive, and "never lowers it" doesn't apply. This is fine as modelled; the write-up should say it (R6-5).
- **At the expected-value setting the page figure is set by sampling noise** (R6-3). It reads 5.76 at the page's 1,000 draws against 3.22 at 40,000. About 100 draws land in the takeoff stratum, and the payoff is a product of ten wide judgments and shared settings with a long right tail.
- **The engine fixes the takeoff's chance at its best guess.** `drawInto` takes an event's chance as `inputs[e.id] ?? e.p`. takeoff_chance is a formula, so it is never in `inputs`, and the drawn takeoff_given_success (0.1–2%, the sixth driver) never reaches the draw. Its mean over the stated range is about 1.41 × 0.5% (split log-normal, σ 0.98 below and 0.84 above). The page therefore weighs the takeoff about 1.41^1.52 ≈ 1.7× too little at the default, and 1.41× too little at expected value.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| R6-1 | medium | normalization | takeoff_value | The takeoff's expected value is charged the full budget, while the rest of the result is charged the expected budget. `success_adj` takes the expected value of benefits and costs alike: (p + (1 − p) × failure_money_share) / (p + (1 − p) × failure_cost_share). value_per_member divides all of success_adj out, cost denominator included, and takeoff_value multiplies only by the chance. The takeoff thus multiplies a benefit by the chance and charges every year's cost, which is the error the site removed from CEARCH (normalization.md 2.8: "CEARCH used to multiply benefits by the chance and charge all five years of costs"). | The expected cost share is 0.5574 + 0.4426 × 0.5274 = 0.791. src/engine/moved-money.ts `SUCCESS_ADJUSTMENT_FORMULA` describes it as "value over both branches, benefits and costs alike". | Divide takeoff_value by the expected cost share: append `/ (organisation_success + (1 - organisation_success) * failure_cost_share)`. Alternatively, add a row `takeoff_cost_share` with that formula and an explainer citing 2.8, and divide by it. Update the routes note, the route table's 57% and the summary's "more than doubles". | Best guess 1.240 → 1.422 (+15%; scratch copy through audit-model). |
| R6-2 | medium | normalization | takeoff_credit_share | The founding years' credit is a typed 30% judgment with no anchor. It blends four questions:<br>(a) later leaders (the later movement's own running cost, already netted);<br>(b) members' unpaid work (a co-funder resource, which by 2.24 shares credit only through `$resource_shares`, off by default, as in this model's `donor_cost_share`);<br>(c) luck (already in takeoff_chance);<br>(d) a similar movement taking off in its place (a counterfactual).<br>Section 2.24 splits these into two cuts, "never the same one twice". A movement the founding budget starts and others later fund is mobilised, like "the charities an incubator started", and "chains compound: each layer splits only the share it received": s of the later movement's s, net of its running costs. The 30% happens to equal the default s, but the reader's mobiliser slider doesn't reach this layer (at s = 1 the founders still get 30%), and the replacement counterfactual is hidden in it. It is the tenth driver (0.78–1.93). | normalization.md 2.24 (the table of classes; "Two cuts, never the same one twice"; "Chains compound"; "Costs. s applies to the benefit minus the cost of the mobilised resources ... an incubated organisation's running costs"). The explainer names no reference class. | Delete takeoff_credit_share. Add `takeoff_counterfactual_adj`, a ranged judgment of the chance that no similar movement takes off in its place within the period, anchored on the base rates already in takeoff_given_success (few attempts, a 0.1–2% success rate among those that survive five years). Set `takeoff_value = takeoff_chance * takeoff_members * (mobiliser_share * value_per_member - later_cost_per_member) * takeoff_wait_discount * takeoff_scale_value * takeoff_counterfactual_adj`. later_cost_per_member already carries the outer s, and value_per_member the inner one. Leave members' unpaid time to `$resource_shares`, as in the base case. Update the write-up's long-shot bullet ("30% of the credit to the founding years"), the routes note and the route table. | With a counterfactual of 0.8 (illustrative), 1.240 → 1.023 (−17%); at 1.0, 1.141 (−8%). Combined with R6-1 at 0.8: 1.148. |
| R6-3 | medium | plausibility | the simulation of the takeoff (site code, src/engine/montecarlo.ts) | The page figure for this model doesn't yet behave sensibly at the expected-value setting, and is noisy at the default. (a) At the page's 1,000 draws the long shot's contribution rests on about 100 stratum draws of a long-tailed payoff: at setting 10 the page reads 5.76 against 3.22 at 40,000 draws (+79%), and at the default its increment is about 20% against about 7%. (b) A formula single event's chance is not drawn: `q = inputs[e.id] ?? e.p` reads the best guess for takeoff_chance, so takeoff_given_success's range (the sixth driver) is missing from the page's range and the risk weighting. That understates the long shot about 1.7× at the default. | The table above (same draws; the "Payoff nil" column isolates the payoff). montecarlo.ts `drawInto`: `const x = (u[e.key] ??= p.random()), q = inputs[e.id] ?? e.p`. | Engine, then re-simulate and re-measure this page:<br>(a) read each event's chance from the draw's own rows (ask `headlineAndRows` for the event rows, use `rows[e.id]`). The stratified uniform draw stays unbiased for any drawn chance, because the weights belong to u.<br>(b) store the simulation of a model with a rare key at 20,000 draws or more in scripts/summaries.ts (40,000 took about a minute here), or give the stratum more draws, so its contribution settles within a few per cent. The page keeps the stored shape until the reader edits.<br>Record the change as a rule change, since it moves the two AIM models' page figures too. | Best guess none. Page figure at the default: about −6% from (b) and about +5% from (a); at setting 10, about −45% from (b) and +30–40% on the takeoff part from (a). |
| R6-4 | low | presentation | .claude/skills/build-cea/templates/proposals/2026-12-04-idea-movement-takeoff.md | The record of the decision contradicts the model. **Why.** ends "so the model keeps the route left out ... and `pending` this file". "Two problems to solve first" are described as open, and diff item 1 as to do, though both landed in PR 101 (rules 0.8.5). The write-up doesn't say whose decision the departure from I1 is. | The model's `routes[2]` is `modelled` with no `pending`. audits/versions.json 0.8.5. | Rewrite **Why.**: "The owner chose (4 December 2026) to count it in prosocial-movement-charityevals now, ahead of this proposal: ideas are shown on the Ideas page and never ranked, so counting it in one idea doesn't rank that idea for a counting rule; this file proposes the same for every membership or pledge idea." Mark the engine problems and diff item 1 done (rules 0.8.5, rare-long-shots). Fold in R6-1 and R6-2 if they are fixed. In the write-up, write "Counting it, the owner's decision, departs on purpose from ...". | none |
| R6-5 | low | presentation | summary, write-up, routes, gaps, rows | Six smaller points:<br>(a) "Beside it is a long shot" (summary and write-up) reads as left out. Write "Within it is a long shot".<br>(b) The takeoff's share is 0.57 and 57%; the model gives 0.555 (56%).<br>(c) What isn't modelled says growth is "about 15% more". Write "about 7% more (15% of the base case)".<br>(d) Add a sentence that at the most cautious setting the long shot lowers the figure slightly, because in a few takeoff worlds the movement's running costs exceed the good its members' giving does.<br>(e) takeoff_given_success's source note "to check against the chapter" is stale. Write "verified (round 4): 'a few (but only a very few with any credibility) claiming millions'". takeoff_scale_value needs a reference class: GiveWell's funding bar against its top charities' cost-effectiveness is one.<br>(f) later_cost_per_member leaves out the central team and overhead (× `overhead_ratio`, 1.25), and takeoff_scale_value scales the cost as well as the value. The scale step belongs on value_per_member only. | Rows and text as quoted. | As in each point. | Under 5% together. |

## Routes

I didn't re-derive the list. Round 1's list and round 4's addition stand. The takeoff is now `modelled` with its rows. Ordinary growth short of a takeoff stays `left-out` (about 7% of the result). The new gap covers the takeoff's diet, wellbeing, longevity and activism (0.3%). Two parts of the takeoff are not routes but are named in R6-2 and R6-5: the counterfactual that a similar movement takes off instead, and the takeoff's net-harm worlds. No route is double counted (see above).

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| takeoff_members | https://www.deseret.com/2011/1/24/20169091/14-million-mormons-and-counting | verified | "The other was a low estimate: By 2080 there will be 63,939,000 members of the LDS Church"; high estimate 267,452,000; prediction made in 1984. |
| takeoff_given_success | https://researchonline.lse.ac.uk/id/eprint/11887 | verified (round 4) | Wording now "only a very few"; the row's source note is stale (R6-5e). |
| takeoff_join_years, explainers | https://en.wikipedia.org/wiki/Alcoholics_Anonymous | verified (round 4) | 2,087,840 members in 2018; founded 1935. |
| explainers | https://en.wikipedia.org/wiki/Sunday_Assembly, https://en.wikipedia.org/wiki/Ethical_movement | verified (round 4) | 70+ → 48 by 2019; fewer than 10,000 members. |
| rest of the result | — | not re-checked | No value or source outside the takeoff section changed. |

## Drivers
The top drivers by audit-model's tornado:
1. `$mobiliser_share` (shared setting);
2. `$missing_data_discount` (shared setting);
3. takeoff_members (judgment; Stark's projections, the Latter-day Saints, Alcoholics Anonymous);
4. `$discount_rate` (shared);
5. pledge_share (judgment; tithing and pledge-group base rates).

takeoff_given_success (judgment; base rates for new religions) is sixth, and takeoff_credit_share tenth (R6-2).

On the page, the long-shot setting moves the figure most: 0.36 to 3.2 between settings 1 and 10 at 40,000 draws. The most useful improvements are R6-1, R6-2 and the engine fixes in R6-3, so that the page figure measures the long shot rather than 100 draws of it.
