# Audit: animal-movement-growth-charityevals, round 5
Result: 4.434e-5 uov/$ = 8.684e-4 years of healthy life per 1,000 dollars (headlines 0.000868353; range 2.274e-4–0.003011, 0% of draws at or below zero, as audit-model prints them from generated/distributions.json, which is stale for this model and is not flagged); cause median 0.001225 (×0.71). Unchanged from the builder's figure after round 4 (−1.8% from round 4's 8.846e-4: the exploration's shared cost and delay).
Verdict: **pass**: no high or medium open.
Model-sha: e0351a3da5eeebe70e73b3569e70bb95df402c7eb2d3159c9d92267c54663df9
Rules: 0.8.0
Scope: round 5, a scoped verification of commit 17d4f9f8 (the rebuild as explore-then-pick: candidate (a) funded generic entry roles, candidate (b) funded fundraising roles) and of the shared changes since round 4: the exploration cost and delay read from `@new_charity.exploration_extra_cost_desk` and `@new_charity.exploration_delay`, `failure_cost_share` includes the exploration, and the simulation's handling of candidates ranked last. Every new row was checked: `fr_funds_raised_per_role_dollar`, `fr_supervision_share`, `fr_funds_raised`, `fr_work_value`, `moved_value`, `money_moved`, the pick rows, `outcome_total`, and the two `_if_picked` rows. The routes, gaps, summary and write-up were checked against the model at its best guesses. The rows that are unchanged since round 3 were not re-audited.
Preflight: pass (/tmp/reaudit/amg-preflight.txt). Two lows, not this model's: generated/distributions.json and generated/usage.json are stale. audit-model: lint and invariants clean. The INV-22 waivers ("once", "once moved_dollar_net_value") were checked: only (b) is mobilised, so the pick swaps when the mobiliser's share halves, and the reasons hold.
Previous round: #1 (high, a stronger version missing: funded fundraising roles): **resolved**. #2 (medium, one version kept against I11): **resolved**.

## Previous highs and mediums

**#1 (high): resolved.** Candidate (b) is built as round 4 asked. It has the same roles and pay, and funds raised per role dollar of 1.7 (0.5 to 5). The value runs through the shared `moved_dollar_net_value` (INV-12 clean). The wait is the generic roles' wait plus the exploration delay, and the branch takes the same missing-data and success steps. Round 4 sized (b) at 2.36× the model, or 1.23× with the pilot halved. The fix comes out level (1.006×) for two reasons:
- **The halving.** The fix takes 1.7 for the pilot's 3.4. That falls in round 4's own suggested best of "perhaps 1.5 to 2 after regression for one pilot of eight", and the reasons are stated: one pilot, AAC's own forecast, less eager hosts at scale.
- **The supervision netting.** Supervision time is netted at 10% of pay. That is what makes the comparison fair, because `placement_productivity` (0.4) already nets a newcomer's 10–25% supervision. Without the netting, (b) would be 1.26× (a) per role dollar, and the result +15.9%. Round 4's scratch sizing left the netting out, and round 4 was wrong to.

Re-fetched on 2026-12-04:
- AAC's five-year post (forum-bots mirror; the main site returned 429): "8 new people … resulting in 4 permanent new positions … $407,000 raised for organisations … The future value expectation is approximately $270.000 of counterfactual funds raised by these individuals during their placements", and the table row "Work Placement 0.6 $407,160 5:1 4 0". Verified.
- The grant (longtermwiki, redirected to /organizations/cea/grants/IMIZAR_-2l): "A 3 month FTE work placement for 8 fundraising professionals … $80K … Jul 2022". Verified.
- I8 still holds. AAC's home page (fetched) lists a job board, advising, career paths and an online course. "Work placement" appears only in one participant's testimonial, and no current placement programme is offered.

**#2 (medium): resolved.** The idea is now the exploration and its pick:
- `exploration_extra_cost` reads `@new_charity.exploration_extra_cost_desk` ($30,000), which is right for a talent programme per I11. It is in `total_expenses` and in `failure_cost_share`: (130,000 + 30,000 + 2 × 712,000) / 3,008,000 = 0.5266, as the model computes.
- `exploration_delay` (0.25) is added to all three waits: the placement wait, the fundraising branch's wait and the careers wait.
- The pick weights follow I11's two-candidate form, with ties going to the first. Check at the best guesses: 0.7 × 4.4415e-5 + 0.3 × 4.4161e-5 = 4.4339e-5, equal to `uov_per_donor_dollar`.
- The two branches are never added. `outcome_total` = w_a·(a) + w_b·(b) + the careers, and since the weights sum to 1 this equals the weighted sum of the two whole candidates.
- The simulation change (inputs of a candidate ranked last are drawn) has no effect here. With two candidates, neither carries a weight of 0.

## Fundraising branch: the brief's two questions

- **Is netting the hosts' supervision time right?** Yes. The time is a cost of the charity's own delivery (the role it funds), taken from the host's other work. Netting it at the host's dollar, with no mobiliser's share, treats it exactly as the generic branch's productivity figure does. One alternative was considered and not taken: taking the cost at the mobiliser's share in (b) alone, treating it as part of the donors' mobilised good under normalization.md 2.24. That would raise the result about 11% (fr_work_value 121.9 → 143.1), but the host's time is not a cost of the donors' money, and it would treat the same cost two ways in the two branches. So this is a note, not a finding.
- **Is the money moved counted once?** Yes:
  - The money reaches the output only through `fr_work_value`, which `moved_value` and `fr_uov_if_picked` each read once (`moved_value` is pick-weighted).
  - `money_moved` and `moved_per_dollar` are for reading only, off the output path. INV-12 and the DONOR_MONEY rule are clean, and `donor_cost_share` reads only `cost_total`.
  - The fundraiser's work during the role is counted only as money raised, never also at the host's dollar.
  - After the role, a fundraiser who stays is counted only by the shared career step (forgone pay), not by money raised. The money such a fundraiser goes on raising is left out and is in `gaps` ("Better work by better hires").
  - AAC's "counterfactual" (money the host would not otherwise have raised) and `new_money_share` (money the donor would not otherwise have given) are different questions, so neither is applied twice.

Other checks of the new branch at the best guesses:
- Funds raised: $2,448,000. Net per role dollar: 1.7 × 0.2956 V − 0.1 V = 0.4025 V, against the generic roles' 0.4 V.
- The write-up's "at the low end the generic roles are picked" is right (fr at 0.5 → 0.048 V).
- The write-up's "about two and a half times at the high end" is right (tornado 0.002215, 2.55×).
- The route shares (0.55, 0.23, 0.075) match the modelled split (64% / 27% / 9%) scaled to a total that includes the left-out routes.
- The summary, the `pick_accuracy` and `uov_per_donor_dollar` explainers and the write-up all say the figure weights the candidates as the best guesses rank them. None calls it the expected value of the per-draw pick.

## Findings

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | write-up "How the model works", "The pick" | "That re-ranking also ranks on shared values the exploration can't learn (the mobiliser's share, the portfolio's result)": the simulation draws neither of those. Sliders (`source: "assumption"`) are filtered out of the draws (src/engine/montecarlo.ts line 96), and live results of other models are not leaves. The portfolio's result also scales both candidates almost equally. The shared figure that is drawn and that separates the two candidates is `@meta.new_money_share`, which only (b) reads. | montecarlo.ts `topDrivers` filter; uncertainty.ts leaves. | Reword: "That re-ranking also ranks on shared figures the exploration can't learn, such as the share of money moved that is new, a small upward lean that is accepted." | none |
| 2 | low | source / units | `fr_funds_raised_per_role_dollar` | The ratio is anchored on AAC's grant, about $40,000 a year of role (the explainer says so in `placement_years`), but applied to `new_job_pay` ($50,000). That assumes the money raised scales with pay. Two effects partly offset this: AAC's $80,000 may also have covered some of its own staff time (the table puts 0.6 FTE on the programme, at a 5:1 multiplier on about $81,000), which would raise the per-pay-dollar figure, and the judgment is ranged 0.5 to 5. Within the range. | AAC table; longtermwiki grant; model rows. | Add one clause to the explainer: "per dollar of pay, assuming money raised scales with what the role pays (AAC's roles paid about $40,000 a year, these $50,000)". | none |
| 3 | low | presentation | summary vs write-up | The summary says the range spans "about tenfold" and the write-up "more than tenfold". The page's range (stale) is about 13×. | audit-model range. | Use one phrase in both, e.g. "more than tenfold", and re-check it once the simulation is rerun. | none |

## Notes for the owner (not findings)
- The page figure weights the candidates by the best-guess ranking. With two candidates nearly level (1.006×) and wide independent ranges, the simulation's mean will sit noticeably above the figure. Whether the page shows that exploration gain is the owner decision already raised, and it is not re-raised here.
- `prior_dollar_value` (an ordinary animal charity at about 3% of the portfolio's dollar) means money a fundraiser shifts from another vetted animal charity counts at about 97% of V. That is the shared rule (normalization.md 2.8), not this model's.

## Sources checked
| Row / claim | URL | Status | Note |
|---|---|---|---|
| `fr_funds_raised_per_role_dollar`: $407,000 raised, about $270,000 counterfactual, 8 placed, 4 permanent; table 5:1 | https://forum.effectivealtruism.org/posts/bC4MmaRQ6ybXKvqav/five-years-of-animal-advocacy-careers-our-journey-to-impact (fetched via forum-bots mirror; main site 429) | verified | Quotes word for word. |
| AAC fundraising placements grant: $80,000, July 2022, 8 fundraising professionals, 3 months FTE | https://www.longtermwiki.com/grants/IMIZAR_-2l | verified | "A 3 month FTE work placement for 8 fundraising professionals in Effective Animal Advocacy organisations … $80K … Jul 2022". |
| Placements not repeated (I8) | https://www.animaladvocacycareers.org/ | verified | The current offer is a job board, advising, career paths and a course; placements appear only in a testimonial. |
| Shared facts: `@new_charity.exploration_extra_cost_desk` 30,000, `exploration_delay` 0.25, `pick_accuracy` 0.7 | facts/new_charity.json | read | Read as the shared facts, the desk variant right for a talent programme. |

## Drivers
At the best guesses, from the tornado:
1. Shared `$missing_data_discount`, `$mobiliser_share`, `$win_years_counted`, `$daly_per_sad` and `$chicken_vs_person`.
2. Then the model's own judgments: `fr_funds_raised_per_role_dollar` (6.6e-4 to 2.2e-3, one pilot of eight as its reference class), `apprentices_per_year`, `placement_productivity` (anchored on measured ramp-up times) and `new_job_pay` (Faunalytics).

What would most improve the model: a second measured run of funded fundraising placements (funds raised per pay dollar, counterfactual, at hosts not hand-picked).

Re-stamped (4 Dec 2026): Name-only change: the short name the Ideas page lists the idea by (at most 45 characters, main's rule), chosen to cover every version the model explores; no formula, value or other text changed. Mechanical: headline unchanged, against HEAD.
