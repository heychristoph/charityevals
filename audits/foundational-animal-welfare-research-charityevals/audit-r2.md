# Audit: foundational-animal-welfare-research-charityevals, round 2
Result: 1.297e-8 uov/$ = 5.641e-6 years of healthy life per 1,000 dollars (range 2.105e-7–4.971e-5, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 1.517e-4 (×0.0372). Verdict: pass (no open high or medium).
Model-sha: 963c2b047bfd44474c00bfe4cb0018412f7f6e7c1397d5340aba40363721477c
Rules: 0.5.4
Scope: a scoped verification round (audit-cea "Round 2 and later", idea models). It checks round 1's four mediums, the rows changed for them (commit ea8f88fa against cd6b9588), the new shared fact `new_charity.later_years_scale_share`, and anything those changes broke. Untouched rows are not re-audited. The programme is unchanged: a new charity that re-grants milestone-gated funding to academic labs for 1–2-year welfare studies of farmed fish and shrimp. It is valued as the spending its results change, on policy-research-meta's money-moved rows.
Preflight: pass (no blocking line). The r2 run postdates the model's last edit. It has two lows: the simulation is missing from generated/distributions.json, and usage.json is out of date. The `shared-fact` medium of round 1 is gone. audit-model reports far-below (×0.0372 the median), traced under Drivers, and the spread low.
Previous round:
- 1 (medium, `evidence_adj` / `research_side_effects`): **resolved**. `evidence_adj` is 0.7 (0.4–0.9), a judgment naming the validity question. The wrong-way harm is out of the side effects, now +15% (0 to +50%), the same as rethink-priorities-charityevals.
- 2 (medium, `studies_not_funded_otherwise`, I8): **resolved**. The row is 0.6 (0.4–0.9), and the explainer names Coefficient Giving's Stirling and TCRS grants, its capture-and-slaughter RFP, and Shrimp Welfare Project's Reading grant. "Mostly for a few European species" is dropped. The write-up and the idea list now say that no organisation re-grants farmed aquatic welfare science as its main work, while others fund some studies.
- 3 (medium, `money_informed_per_study_year` source): **resolved**. The source is now Stray Dog Institute's page, with a verbatim quote, and the dead FAF link is removed. The value is $0.7M (0.15–4M), anchored on 11% of $259.6M spread over species and practices. RP's $3M per decision is a cross-check. One wording slip is low finding 1.
- 4 (medium, `later_years_scale_share` shared-fact pair): **resolved**. facts/new_charity.json has `later_years_scale_share` (0.6/0.8/1, judgment, AIM template B21:B22). This model, juvenile-fish-welfare-charityevals and idea-rows.json all read `@new_charity.later_years_scale_share`, and lint.ts flags a typed one. The value is unchanged, so the result does not move.

**The result's move is fully explained.** 1.468e-5 → 5.641e-6 is ×0.384. The three changes multiply to exactly that: evidence 0.7 × side effects 1.15/1.10 (= ×0.732), × not funded otherwise 0.6/0.8 (= ×0.75), × spending per study 0.7/1.0 (= ×0.70). Nothing else moved.

**What the fixes could have broken (checked, no finding):**
- *Double counting.* `evidence_adj` reaches the output once: in `informed_money_value`, word for word INV-12's form. It also sits in `total_adj`, which multiplies only `downstream_value` (0 here). The wrong-way risk is now only in `evidence_adj`, and the side-effects explainer says so. `studies_not_funded_otherwise` is the one I8 row; `counterfactual_adj` stays 1. Later funding is left to `$win_years_counted` (2.9), as the explainer says. No co-funder is cut twice: universities are in `attribution_share_shared`, mobilised campaigners and funders in `mobiliser_share`.
- *The I4 success form.* This is a money-moved idea, so the shared meta step stands alone. `organisation_success = @meta.success_chance_new_org` (single_event), `failure_money_share = @meta.failure_money_share`, and `failure_cost_share` covers the first `@meta.failure_years_run` years. The model has no `scale_share_if_running` or `survival_chance`, and 0% zero draws is expected. `evidence_adj` asks whether the studies' findings are right, not whether the charity gets going, so it is not a second success cut. I6 allows it as a named validity question about a study whose effect is used.
- *Ranges.* Every changed range has its domain and is anchored. The side effects' low end of 0 matches RP's.
- *Story and write-up.* The steps now say "(in today's dollars, the grant's share)". The write-up's figures are all `{{row:…}}` or `{{result}}`, with no comparison with peers or charities.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | source | `money_informed_per_study_year` (explainer) | The explainer says "farmed aquatic animals get 11% of the farmed animal movement's $259.6M a year, about $29M". The source's 11% covers all aquatic animals, wild-caught as well as farmed. | Stray Dog Institute (fetched): "Aquatic animals received 11% of all in-scope spending, mostly from European organizations. Farmed aquatic animals received substantially more spending than wild-caught ones." | Write "aquatic animals, mostly farmed, get 11% … about $29M, a little less for farmed ones". The best guess of "a few per cent of it" stands. | none (the row is a judgment) |
| 2 | low | presentation | `evidence_adj` (explainer) | The explainer says 0.7 is "the figure the site uses for every model of research and advice that change spending". Not every model uses it: ambitious-impact-charityevals and rethink-priorities-charityevals-cross-cause use 0.6, and the climate policy models 0.8. | audit-model's canonical-row table. | Name the anchor instead: "as rethink-priorities-charityevals' row (0.7, 0.4–0.9) and the other models of advice that changes animal-welfare or donors' spending (ACE, 80,000 Hours, Longview)". | none |
| 3 | low | presentation | `story` step 4 | The step "after the charity's share of the credit and the chance it fails" does not mention the two other cuts in that factor, the evidence step (0.7) and the missing-data discount (0.5). | Story steps; `informed_money_value` formula. | Write "after the share of the gain that is real, the missing-data discount, the charity's share of the credit and the chance it fails". | none |
| 4 | low | presentation | repository rules release | The merge of feature/idea-skill changed `.claude/skills/audit-cea/SKILL.md` and `src/engine/lint.ts` with no rules release. `npx vitest run src` fails "has a rules release for the rules and audit skill as they are now" (rules sha d8d5bef2… against 0.5.4's 5de054fc…). | vitest run, 2026-11-30. | On feature/idea-skill, run `npx tsx scripts/rules-version.ts patch --note "Idea models: later_years_scale_share is a shared fact; the two success forms stated once"`, then merge again. This receipt's `Rules: 0.5.4` stays a released version. | none |
| 5 | low | presentation | generated/, write-up "How this model was checked" | Round 1's low 6 is still open by design. Until `npx tsx scripts/summaries.ts` runs, browser-models tests fail: both idea models are missing from the browser set, and the facts check fails. The write-up says round 1's lows "are fixed too", but this one is not, and round 2 is not named. | vitest: browser-models.test.ts, 3 failures; preflight lows. | Run summaries.ts before the commit. Say in the checked section that round 2 verified the four fixes and passed. Quote only live figures. | page figure (stored simulation), as round 1 noted |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `money_informed_per_study_year` | https://straydoginstitute.org/state-of-the-movement-2024 | verified | "reaching $259.6 million annually across 211 organizations in 50 countries"; "Aquatic animals received 11% of all in-scope spending". Farmed and wild-caught aquatic animals are both in the 11% (finding 1). |
| `studies_not_funded_otherwise` | https://www.globalseafood.org/advocate/university-of-stirlings-new-grant-aims-to-advance-fish-welfare-and-responsible-aquaculture-in-southeast-asia/ | verified | "supported by a $2.7 million grant from Open Philanthropy"; "farmed fish in Indonesia, Thailand, and Vietnam" |
| `studies_not_funded_otherwise` (explainer) | https://www.globalseafood.org/advocate/tcrs-secures-grant-to-advance-farmed-fish-welfare-research/ | verified | "a two-year grant totaling $1.1 million from Coefficient Giving"; stunning and slaughter research |
| `studies_not_funded_otherwise` (explainer) | https://weareaquaculture.com/news/sustainability/us-fund-commits-7m-for-improving-fish-welfare-at-capture-and-slaughter | verified | "approximately 7 million U.S. dollars"; "proposals from … universities". Part of it is for wild-caught fish, which the 0.6 already allows for. |
| `studies_not_funded_otherwise` (explainer) | https://research.reading.ac.uk/agrifood-futures/shrimp-minds-and-welfare-to-be-researched-at-reading/ | verified | "funded by a grant of £53,256 from Shrimp Welfare Project" |
| `evidence_adj` | rethink-priorities-charityevals `evidence_adj` (0.7, 0.4–0.9) | verified | Peers' values from audit-model (finding 2) |
| `later_years_scale_share` | facts/new_charity.json (AIM template Main CEA!B21:B22) | read correctly | The same anchor and value as round 1's typed row; checked in round 1 |
| `studies_reported_share`, `share_changed`, `variable_costs_later_years`, `cost_per_study` | AIM post; WAI 2025 and 2026 grants | verified in round 1 | Quotes now verbatim; only the notes changed |

## Drivers
These are the top inputs (years per $1,000 at each input's low and high end):

1. `mobiliser_share`: shared, 1.6e-7 to 6.3e-5.
2. `$win_years_counted`: shared, 2.9e-7 to 5.0e-5.
3. `$missing_data_discount`: shared.
4. `chicken_vs_person`: shared.
5. `money_informed_per_study_year`: judgment, 1.2e-6 to 3.2e-5. It is now anchored on a verified source, with RP's per-decision figure as a cross-check.

`share_changed`, `cost_per_study` and `study_use_share` follow, all judgments.

**The far-below flag (×0.0372 the cause median) is supported.** It is the same chain as in round 1, now cut further by three things: the evidence step, which every peer that changes spending carries; other funders of the same studies, named and sourced; and a lower, sourced spending per study. rethink-priorities-charityevals sits at 2.25e-5. This model is ×0.25 of that, explained by `studies_not_funded_otherwise` 0.6, the two-year wait, and only half the studies reporting in time (I1). No programme, year or counting rule differs from the site's.

**What would most improve the model:** a follow-up of a few funded farmed fish welfare studies that records the campaigns or grants they changed. That would give a reference class for `money_informed_per_study_year` and `share_changed`.

Re-stamped (30 Nov 2026): Audit round 2 wording lows: value-preserving explainer, story and write-up text. Mechanical: headline unchanged, against ea8f88fa.
