# Audit: horizon-institute-for-public-service-charityevals, round 3
Result: 1.128e-3 daly/$ = 1.128 years of healthy life per 1,000 dollars (range 0.102–7.87, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.737 (×1.53). Verdict: pass.
Model-sha: 1b5c0f84df4732ae1e3e61832ab944989130497a8b5b10823024e2728f3fcf28
Rules: 0.8.0
Scope: unchanged from rounds 1 and 2. All of Horizon's 2024 programme spending, $4,827,290 (the Tech Policy Fellowship $4,466,368 and written content $360,922), from the 2024 Form 990, in one field-building branch. The career guides are in `unmodelled_benefits_adj`.
Preflight: pass. The one low line, generated/distributions.json being stale, is expected before merge.
Previous round: 1 (medium, displacement route's `pending` pointer) resolved. Lows 2, 3 and 4 fixed. No high was open.

Round-2 findings, checked against commit 32937efb:
- **1 resolved.** A new proposal, .claude/skills/build-cea/templates/proposals/2026-12-03-catastrophic-risk-field-building-displacement.md, covers the family. The route's `pending` names it, and so do the gaps note, the write-up's routes table and its "What isn't modelled" list. The site text no longer cites the 2026-11-30 careers proposal (grep finds no "2026-11-30" or "careers proposal" in the model or write-up). This meets impact-routes.md section 3, "One consistent way still wins": the route stays `left-out` with its size and `pending`, and the write-up says so. Checked against the repo:
  - Its formulas match the template. `fb_work_dollars` is `fb_people * fb_share_working * pv_annuity_due(1, $discount_rate, fb_work_years) * @catastrophe.cost_per_work_year`. `fb_deaths_averted`, `fb_future_dalys` and the fb term of `future_animal_harm` each read `fb_work_dollars / 1e6 * fb_credit_share`.
  - The alumni stream only. Horizon and MATS add a term to `fb_deaths_averted` and `fb_future_dalys` (`fb_placement_dollars`, `fb_research_dollars`), and the proposal puts the factor on the `fb_work_dollars` term only. That is right: the during-programme streams fill no role that someone else would otherwise have filled.
  - Its list of models matches the family. All nine catastrophic-risk models with `fb_people` > 0 or a non-zero `fb_cost_share` are named: CAIS, CSR, GovAI, Horizon, IAPS, JHCHS, MATS, Ploughshares and Sentinel.
  - Its claim that no `fb_counterfactual_adj` nets displacement holds. CAIS, CSR, IAPS, MATS, Ploughshares and Sentinel all ask only about substitute programmes or people who would have entered anyway. GovAI and JHCHS have no such row. Horizon's explainer now points to the gap.
  - Its default reads `@meta.career_added_work_share_default`, the fact the 2026-11-30 proposal adds (its diff, step 1). If that proposal is applied first, the new one says to add the fact itself, with the careers proposal's anchors.
  - The files it names exist: src/engine/templates.ts, the two test files, scripts/rule-change.ts, references/families/catastrophic-risk.md, and build-cea's scripts/gen-templates.py, the same path the other proposals and build-cea SKILL.md use.
  - The −21% size in the notes holds. Round 2 ran the alumni stream × 0.7 and got 1.128 → 0.895.
- **2 fixed.** The summary now names "how much a typical dollar of pandemic work cuts the risk (the shared figure)" among the biggest swings. That is the tornado's 5th, `@catastrophe.bio_catastrophe_cut_per_million`, 0.75–4.95. The stand-in gap reads "fb_evidence_adj 1, 0.6 to 1.6", which matches the row. `fb_share_working`'s explainer now points to the displacement gap.
- **3 fixed.** The guides route note quotes "helped hundreds of people pivot into public service" and "more than 150,000 unique visitors since launching in late 2023", both verified in round 1 (finding 6's evidence). The backlash note drops the Washington Examiner. The privately paid staff note says Horizon "takes no government or corporate funds (about-us page)", verified in round 1. No "Examiner", "refuses gifts", "over 150 people" or "117 of them" is left in route notes or the write-up. The 117 left in `fb_people`'s source quote is Horizon's own count of fellows, which is correct.
- **4 fixed.** The route shares sum to 1.005, rounding only. Displacement is 0.14, under a fifth. The write-up's "Rough share" column is now one unit, with displacement at 14% and "about −21% of the result" in its "Why" cell.
- **Result**: unchanged at 1.128 (0.102–7.87). The commit changes text and `routes[].share` only. No row's value or formula moved, so the tornado and drivers are round 2's.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | structure | proposal 2026-12-03-catastrophic-risk-field-building-displacement.md, step 4 (last bullet) | The proposal lists two idea models with `fb_people` 0 as taking the row "with no effect". But every catastrophic-risk model carries the template's fb rows and formulas: 43 models, 34 of them with `fb_people` 0 (1day-sooner, metr, cepi…). Step 2 keeps templates.ts in step, and it lists `fb_*` rows among the family's required rows (templates.ts line 322). If `fb_added_work_share` is added there, all 43 models need the row, not 11. | `grep -l '"fb_people"' models/catastrophic-risk/*.json` returns 43 files. The formulas of 1day-sooner and metr read `fb_work_dollars / 1e6 * fb_credit_share` like the template's. | Replace that bullet with "Every other catastrophic-risk model (`fb_people` 0) takes the row and the formula change with no effect on its result; apply it to all of them in the same rule-change script." | none |
| 2 | low | presentation | same proposal, "Where it applies", first bullet | "Its value share is already net of what the host would have done" is true of Horizon's placements, but not of MATS's `fb_research_value_share`. That row is net of the research scholars would have done anyway that winter, and there is no host. The conclusion holds either way: work during the programme fills no role. | MATS `fb_research_value_share` explainer: "net of the research some would have done anyway that winter". | Write "Its value share is already net of what would have been done without it (the host office's own work for Horizon, the scholars' own research for MATS), and it fills no role that someone else would have filled." | none |
| 3 | low | presentation | `gaps` "Displacing the people…" | The gap's `share` is 0.2 while its note and the route say −21% (round 2 sized it from the 1.128 → 0.895 run). | gaps entry: `share: 0.2`, note "About −21% of the result". | Set `share` to 0.21. | none |

Checked and fine:
- The new `pending` file exists at the path named in the route. The staff-alumni route's `pending` (2026-12-03-catastrophic-risk-staff-alumni.md) is unchanged and also exists.
- Displacement is still left out at 0.14 of all routes, under a fifth. The family rule (impact-routes.md section 3) applies, with the proposal covering the whole family.
- Write-up: no comparison with other charities, medians or peers. The result and ranges are live. The new sentence under "What isn't modelled" says which way the result moves and that a proposal would add the step to every model of the family at once.
- No new number enters the result, and no new source was added: every quote moved into route notes was verified in round 1.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `routes` guides note | https://horizonpublicservice.org/building-government-capacity-for-the-ai-era/, https://horizonpublicservice.org/horizons-2025-year-in-review/ | verified (round 1) | "helped hundreds of people pivot into public service"; "more than 150,000 unique visitors since launching in late 2023". |
| `routes` privately paid staff note | https://horizonpublicservice.org/about-us/ | verified (round 1) | "we do not accept government or corporate funds". |
| proposal formulas | .claude/skills/build-cea/templates/catastrophic-risk.json | verified | `fb_work_dollars`, `fb_deaths_averted`, `fb_future_dalys` and `future_animal_harm` as quoted. |
| proposal default | .claude/skills/build-cea/templates/proposals/2026-11-30-career-added-work-share.md | verified | Its diff, step 1, adds `facts/meta.json: career_added_work_share_default`. |

## Drivers
Round 2's drivers are unchanged, because no value moved:
1. `$mobiliser_share` (shared slider): 0.19–3.76.
2. `$win_years_counted` (shared slider): 0.24–3.44.
3. `$missing_data_discount` (shared slider): 0.23–2.26.
4. `@next_dollar.horizon_institute_for_public_service` (estimate from sourced reserves): 0.39–2.61.
5. `@catastrophe.bio_catastrophe_cut_per_million` (shared estimate): 0.75–4.95.

The model's own judgments come next: `fb_evidence_adj` 0.68–1.81 and `fb_share_working` 0.66–1.65. Two things would most improve the model. One is Horizon's own survey of what fellows would have done without the fellowship, to anchor `fb_share_working`. The other is a topic breakdown of the biosecurity fellows' work, for `fb_bio_relevant_share`. Applying the displacement proposal family-wide would lower this model by about a fifth, along with the other field-building models.

Re-stamped (3 Dec 2026): Round-3 lows: displacement gap share 0.2 to 0.21 (matches its note); proposal wording only. Mechanical: headline unchanged, against 32937efb.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline unchanged, 1 row changed, against the tree before the rule.
