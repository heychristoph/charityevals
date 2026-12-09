# Audit: prosocial-movement-charityevals, round 5
Result: 0.02815 uov/$ = 0.5513 years of healthy life per 1,000 dollars (range 0.07042–3.575, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.3244 (×1.70). Verdict: pass.
Model-sha: 23670c2fb54d03cbfef39d204ba700c62037da895697d8dc390ce6c3d54a5737
Rules: 0.8.0
Scope: unchanged from rounds 1 to 4. This is an idea model (`theoretical`, no `runs`), filed under policy-research-meta, and five years of budget ($2.37M) count against what those years buy. This round is a scoped verification of the builder's changes for round 4's findings. The changes are: the takeoff route's share and `pending`; every other route's share rescaled; the growth route renamed "short of a takeoff"; the takeoff `gaps` entry; the summary sentence; the write-up (Summary paragraph, route table, Biggest uncertainties, What isn't modelled); and a new template proposal, .claude/skills/build-cea/templates/proposals/2026-12-04-idea-movement-takeoff.md. No row or value changed: the diff touches only `summary`, `routes` and `gaps`, and the result is unchanged at 0.5513.
Preflight: pass, no blocking line. It prints one low, the same as round 4: generated/distributions.json is out of date (run `npx tsx scripts/summaries.ts`). A fresh `simulate()` of the working tree gives the stored distribution exactly (same rw, middle 0.6558), so nothing the page shows moves. audit-model prints one low (spread, said in the summary) and no invariant violation.
Previous round:
- **R4-1 (high): resolved.** `routes[2]` now has `share` 0.54, `decision` `left-out`, and `pending` naming the new proposal, which exists. Its note gives idea rule I1 as the reason, and the rules' "one consistent way" as the reason to propose rather than count it. "The share given here" is gone. The other routes' shares are ×0.46 (checked below). The route table's header says "the long shot at its expected value", and the takeoff row reads "left out (long shot, pending a proposal)" and "54% at its expected value". The `gaps` entry has no `share`, because the schema caps it at 1. Its note gives "about 1.3 times the result" instead, which is an acceptable way to carry R4's fix (d). Preflight's routes check (`left-out && share >= 0.2 && !pending`) is satisfied by a real `pending`, not by a lowered share.
- **R4-2 (medium): resolved.** No "6%" remains in the model or write-up; the only hits are unrelated (26% mortality, 9.6% in a quote). Each place now says the default setting weighs the long shot at about a twentieth of its odds and that the page's simulation can't represent it. I checked the twentieth against `riskWeighted` in src/engine/montecarlo.ts, which weighs the top p of draws at p^a. At a = 2 − log10 3 = 1.523 and p = 1/360, that is p^(a−1) = 0.046 of the odds. No text states a percentage the page can't reproduce.
- R4-3 (low): fixed.
  - The Barker wording is now "only a very few claim millions" and "only a very few of the tens of thousands ... claim a million members or more", which matches "a few (but only a very few with any credibility) claiming millions".
  - Alcoholics Anonymous is now "a fellowship without a church" and is no longer called secular.
  - Sunday Assembly is now "shrank from about 70 chapters to 48 by 2019", which matches Wikipedia's "70+ Cities" (2017–18) and 48 in December 2019.
- R4-4 (low): fixed. The note says harms at that scale "would grow with it". The growth route, its gap and the write-up all say "short of a takeoff".
- R4-5 (low, owner note): recorded in the proposal's "Two problems to solve first".

## What changed, checked

**Rescaled shares (verified).** R4's sizes are 85,030 for the takeoff against about 73,100 for the base case (giving 59,967 = 0.82 of it). That makes the takeoff 85,030 / 158,160 = 0.538 of the total, and every other route's share × 0.462. Each rescaled value matches to rounding:

| Route | Base-case share | ×0.46 | Shipped |
|---|---|---|---|
| Giving | 0.82 | 0.377 | 0.377 |
| Careers | 0.11 | 0.051 | 0.051 |
| Growth, short of a takeoff | 0.15 | 0.069 | 0.069 |
| Backlash | 0.05 | 0.023 | 0.023 |
| Norm | 0.04 | 0.018 | 0.018 |
| Copies and the field | 0.03 | 0.014 | 0.014 |
| Children | 0.02 | 0.009 | 0.009 |

The small shares match too: 0.003 → 0.00138, 0.002 → 0.00092, and 1e-4 → 4.6e-5.

The old shares summed to about 1.23 of the result, since the left-out and harm routes are counted by size. Taking section 2's "sum of all routes' absolute sizes" literally gives the takeoff 1.27 / 2.50 = 0.51 rather than 0.54. Either way it is well over a fifth, so the difference doesn't matter.

**Write-up route table (verified, one low).** The table shows:

| Route | Shown | Check |
|---|---|---|
| Giving | 38% | right |
| Takeoff | 54% | right |
| Careers | 5% | right |
| Norm | 2% | right |
| Copies | 1.4% | right |
| Growth | about +7% | right |
| Children | about 1% | right |

The backlash row still prints `{{row:movement_side_harms}}`, which is −5% of the base case. Under the new header that should read about −2% of the total (R5-2).

**The proposal (accurate in substance; two lows).**
- **The route.** The proposal names it right and gives its size: about 1 in 360 = 55.7% × 0.5%, about 3 million members, net of the movement's own cost per member, ×0.51 for the wait, ×0.5 for scale and 30% credit. That comes to about 1.3 times the result, which matches round 4's engine check (85,030 against 66,710 = 1.275). "Within about 40 years" isn't in the shipped model or write-up. It is consistent with the write-up's "about 20 years after the gift" as the average member's wait.
- **The two engine problems.**
  - The risk factor: `riskNode` in src/engine/model.ts divides the stored rw by `anchorOf(d) = d.middle`, the middle of the smooth draws, in which each single event sits at its chance. A long shot counted at its chance therefore raises the divisor. This is stated correctly.
  - The draw count: `simulate()` defaults to 1,000 draws. This is stated correctly too, although "rarely occurs" understates it. On average the event would come up about three times in 1,000 draws, too few to represent it, and the model's seeded draws held none.
  - The figures: I grafted the builder's ten takeoff rows onto a scratch copy and recomputed the page's headline, best guess × risk factor at the default setting:

    | Draws | Version | Headline |
    |---|---|---|
    | 1,000 | Takeoff left out | 0.495 |
    | 1,000 | Takeoff counted | 0.400 |
    | 20,000 | Takeoff left out | 0.494 |
    | 20,000 | Takeoff counted | 0.436 |

    At setting 10 (expected value), the counted version reads 0.81 at 1,000 draws but 2.61 at 20,000. So the proposal's direction ("lowered the page's figure") is right. Its numbers (0.47 to 0.38) are round 4's from a different graft, a few per cent off this reproduction (R5-1).
- **The format.** The title, **What.** and **Why.** follow the folder's other proposals. But it has no **The diff.**, which the folder's README asks for ("what, why, the diff") and which every comparable idea proposal in the folder has (2026-11-29/30 later-years-scale-share, 2026-12-03-research-org-careers-moved). It also doesn't cover ordinary growth after the budget, which round 4's fix (a) asked for (R5-1). Neither is high or medium: the `pending` rule needs a proposal that exists and names the route, and this one does.

**Anything new introduced (none at high or medium).** The new summary sentence and write-up paragraph don't compare the idea with any charity, median or peer. Their numbers match the routes note: 1 in 360; more than double at expected value, which is (66,710 + 85,030) / 66,710 = 2.27; a twentieth of its odds. Barker, Ethical movement and Alcoholics Anonymous are now in the write-up's Sources. One stale line, "Three rounds of independent audit", is R5-3.

**Sanity note (site tooling, no finding for this model).** audit-model's bottom line (0.5513) is computed in a library without stored distributions, so it carries no risk factor. The site's library (src/lib/data.ts) loads generated/distributions.json. At the default long-shot setting it multiplies by rw(1.523) / middle = 0.5887 / 0.6558 = 0.898, so the page's headline reads about 0.495. The audit's Result line follows the skill ("as audit-model prints them"), as in rounds 1 to 4.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| R5-1 | low | structure | .claude/skills/build-cea/templates/proposals/2026-12-04-idea-movement-takeoff.md | (a) The proposal has no concrete diff, so the orchestrator can't apply it as written. (b) It covers the takeoff but not ordinary growth after the budget, which round 4's fix (a) asked it to rule on. (c) Two engine figures are loose. "0.47 to 0.38" doesn't match a reproduction, and "rarely occurs" in 1,000 draws should be "about three times on average, and not at all in this model's seeded draws". | README.md in the folder: "what, why, the diff". The sibling idea proposals each end with **The diff.** A reproduction with the takeoff rows grafted on gives 0.495 → 0.400 at 1,000 draws and 0.494 → 0.436 at 20,000, at the default setting. | Add **The diff.** with three items. (1) idea-rows.json: the takeoff rows, as optional idea rows with their anchors: takeoff_given_success 0.1–0.5–2% (Barker 1999, Alcoholics Anonymous, Ethical movement, Sunday Assembly); takeoff_chance = organisation_success × takeoff_given_success as one single event with the success draw; takeoff_members 1M–3M–20M; takeoff_join_years 10–20–35; value_per_member less later_cost_per_member; takeoff_scale_value 0.3–0.5–0.8; takeoff_credit_share 0.1–0.3–0.6; takeoff_value added to outcome_total. (2) idea-rows.md I1: an exception for a takeoff drawn as one event, with ordinary growth after the budget still left out, and why. (3) The two engine changes, which must land first. Restate the figures as "about a fifth lower at the page's 1,000 draws (0.49 to 0.40), about 12% at 20,000". | none |
| R5-2 | low | presentation | write-up route table, backlash row | The Rough share column still prints `{{row:movement_side_harms}}` (−5%, a share of the base case). The table's header now says shares of a total that counts the long shot, on which it is about −2%. | Header: "shares of the total by the quick estimates, the long shot at its expected value". routes[] backlash share 0.023. | Write "about −2% (−5% of the base case, up to −20%)" in that cell, or keep the row placeholder and add "of the base case". | none |
| R5-3 | low | presentation | write-up, last section | "Three rounds of independent audit" is stale. This is round 5. | audits/prosocial-movement-charityevals/ holds audit-r1 to audit-r5. | Write "Five rounds of independent audit". | none |

## Routes

I didn't re-derive the list this round. The round-1 list and its statuses stand. Round 4's addition, the takeoff, is now in its right state: sized (54% of the total at its expected value), `left-out` under idea rule I1, with `pending` naming a template proposal, and said in the write-up. The growth route is bounded "short of a takeoff", so the two don't overlap.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| takeoff route (base rate) | https://researchonline.lse.ac.uk/id/eprint/11887 | verified (round 4) | The new wording, "only a very few ... claim millions", matches "a few (but only a very few with any credibility) claiming millions". |
| takeoff route | https://en.wikipedia.org/wiki/Alcoholics_Anonymous | verified (round 4) | "a fellowship without a church" replaces "secular"; 2,087,840 members in 2018; founded 1935. |
| takeoff route | https://en.wikipedia.org/wiki/Sunday_Assembly | verified (round 4) | "70+ Cities" (2017–18), 48 in December 2019: "shrank from about 70 to 48" now matches. |
| takeoff route | https://en.wikipedia.org/wiki/Ethical_movement | verified (round 4) | fewer than 10,000 members (2014); "founded in 1876" |
| result (unchanged) | — | not re-checked | No value or source on the result's path changed. |

## Drivers
These are unchanged from rounds 3 and 4: `$mobiliser_share`, `$missing_data_discount`, new_regulars_per_chapter_year, pledge_share and chapters_full_size. All are judgments or shared sliders, and the takeoff sits beside the result. If the proposal is applied, the takeoff's own drivers would be takeoff_given_success and takeoff_members, together with the site's long-shot setting and the engine's treatment of rare single events.
