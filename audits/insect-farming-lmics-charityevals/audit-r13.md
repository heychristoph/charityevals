# Audit: insect-farming-lmics-charityevals, round 13 (re-verification of rules sads-v2 and broiler-breeders)
(Made on main's version of the model, before the explore-then-pick rebuild merged into it; round 11 on main, renumbered.)

Result: 3.943 ced/$ = 0.02333 years of healthy life per 1,000 dollars (range 0.000 - 0.3872, 22% of draws at zero or below). Unchanged by the fix (text only): larvae 3.953, wild fish -0.0226, people net +0.0133 ced/$.
Verdict: fail
Model-sha: 60c132ffcfa310a1f21b3b2d4308f447892f8ddc62932ce0ea7c904504df0ee2
Rules: 0.11.1
Scope: the fix of df130819 (summary, the result's text, write-up lines 3, 17-35, 46, money-effects bullet and results paragraph); each typed number checked against the engine rows.
Preflight: one blocking line, `routes`, identical on main (the routes list is untouched by the fix); no new blocking line.
Previous round: round 10. Finding 1 (medium, text said net harm / two draws in three): mostly resolved. Checked: larvae/subsidy 3.953/0.0271 = 146 ("well over a hundred"), larvae/farmers' loss 3.953/0.0138 = 286 ("nearly three hundred"), wild fish 0.57% ("about half a per cent"), 22% of draws ("one in five", the charity closing), sign threshold: larvae at 3.953 x w/0.039 must exceed the money terms' 0.0093 net, so w about 0.009% of a chicken ("about 0.01%"). The summary, write-up and result text now agree. One stale text remains (finding 1). Finding 2 (medium, far-above explanation): resolved; the summary says why (about 100 SADs a dollar, a black soldier fly's welfare range).

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | text | the people-effect row's explainer (`ced_from_uov`'s group, "The people side of slowing insect farming...", model line 859) | Still says "At the default weight of a chicken against a person it decides the sign of the result: positive in expectation, through the small chance of a subsidy avoided, and negative in the draws where none was coming." False now (and was at main): the people terms are under 1% of the larvae's term (0.013 against 3.953), the result is positive in every draw where the charity runs, and the draws at or below zero are the charity's closing. It contradicts the corrected summary on the same page. | Replace the last sentence with "At the default weight of a chicken against a person it is under 1% of the larvae's term: positive in expectation, through the small chance of a subsidy avoided; the sign of the result holds unless a black soldier fly weighs under about 0.01% of a chicken." | Text only |
| 2 | low | text | summary and write-up | "that welfare range spans a hundredfold" / "which spans a hundredfold": the shared range runs 0.0015 to 0.59, about 400-fold. | "spans several hundredfold (0.15% to 59% of a chicken's)". | Text only |
| 3 | low | text | write-up line 59 (build history) | "found the effect on people ... though it decides the result at the default weights": history, now read as a present claim. | Add "(at the weights of that round)". | Text only |
| 4 | low | mechanical | routes | `routes` blocking line, identical on main. | Routes list as in round 10's note. | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| (none) | - | - | Scoped round: no source or number changed. |

## Drivers
Unchanged: `@welfare_ranges.black_soldier_fly_vs_chicken`, `sads_per_farmed_bsf_larva`, `mobiliser_share`, `win_years_counted`, `share_production_slowed`.
