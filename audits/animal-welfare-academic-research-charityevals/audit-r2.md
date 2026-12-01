# Audit: animal-welfare-academic-research-charityevals, round 2
Result: 5.763e-8 uov/$ = 2.506e-5 years of healthy life per 1,000 dollars (range 1.209e-6–2.120e-4, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 2.199e-4 (×0.1139). Verdict: pass (no open high or medium).
Model-sha: 1b3771d4de313a03de5eb0b9099a1bcfba7333215d51fe4a90d8db43fa372b93
Rules: 0.5.11
Scope: a scoped verification of round 1's high and three mediums, and of the changes made for them (commit 51c9634d). This round runs at full strength because the fixes touched credit and a top driver's path. The idea is unchanged: Ambitious Impact's 2022 version, with its grant, advice and outreach paths, now with its internal research line as a fourth path ($100,000 a year, Organisational cost!B3, re-fetched). The budget is unchanged: $2.69M over five years.
Preflight: pass (no blocking line). The preflight output is newer than the model file. Its two lows are about generated/ (round 1's low 13, left alone by this run's instructions). audit-model reports one medium, spread: 597,242× joint on the model's own ranges, down from 760,134×. Round 1 checked this as low 14 (nine anchored judgments, none a reflexive ±). The changes did not cause it, and the summary still says "a chain of judgments", so it is not re-opened.
Previous round: 1 (high) resolved; 2 (medium) resolved; 3 (medium) resolved; 4 (medium) resolved.

**Finding 1: resolved under the rules as they stand.** Round 1 proposed multiplying the advice and outreach paths by `mobiliser_share` a second time, citing 2.24's "Chains compound". That fix breaks an invariant. INV-22 (normalization.md section 3) says "Mobilised resources take the mobiliser's share, once". Its test (b) requires the headline at the default, half and a quarter of the share to lie on a straight line, with the models read live held. "Chains compound" describes separate organisations' models read live (a fundraiser credited s of a campaigning charity's s). It does not license s twice inside one model. An invariant outranks a proposed fix, so keeping s once is right. The whole chain (the academics redirected, then the advocates whose spending changes) is mobilised and credited at s once, in `shifted_dollar_value`.

The finding's substance is fixed:
- `outreach_credit_share` now asks the counterfactual question only: the gain over the project the academic would otherwise have run, 0.7 (0.4–0.9). It no longer holds a hand-typed credit split.
- `support_alignment_share` is also a pure counterfactual (usefulness added, net of advice academics get elsewhere).
- The explainers of `supported_project_equivalents`, `outreach_project_equivalents`, `support_alignment_share`, `outreach_credit_share` and `attribution_share_shared` say who is mobilised and where s enters. The write-up says the same.

I also checked 2.24's cost rule ("s applies to the benefit minus the cost of the mobilised resources"). No cost of mobilised resources is left un-netted:
- Advised projects would run anyway, so the advice adds no resources.
- Outreach projects replace another project, so `outreach_credit_share` nets them.
- Advocates' money is netted by `prior_dollar_value`.

Preflight's INV-22 check passes. The tornado's s² shape (6.96e-7 at 5%, 2.784e-4 at 100%) comes from `#cause:animal-welfare` read live, as in every money-moved model, and is not a second s.

**Finding 2: resolved.** `internal_research_per_year` is an estimate of $100,000 (50k–150k), with the source verified: "Internal research 100000". `internal_project_equivalents` uses round 1's formula and is added to `project_equivalents`, so it passes through reporting time, use and the rest of the chain. `research_side_effects` is +15% (0 to +50%), and neither it nor the gaps mention internal research any more. At the defaults the four paths are: grants 15.36, advice 7.2, outreach 8.96, internal 8 project-equivalents (39.52 in all). Internal research is 20% of the value. The result moved ×1.308, which matches the arithmetic (finding 2, ×1.22, and `outreach_credit_share` 0.5 → 0.7 on the outreach path). The new branch raised one point, low 5.

**Finding 3: resolved.** `share_changed` is now anchored on Hjort, Moreira, Rao and Santini (2021), AER. The abstract (re-fetched via OpenAlex) says: "informing mayors about research on a simple and effective policy, taxpayer reminder letters, increases the probability the policy is implemented by 10 percentage points". The model's quote matches. AIM's 15% (CEA!B26) is named as a cross-check of the order of magnitude. The value stays 10% (2–30%).

**Finding 4: resolved.**
- The Food System Research Fund is named in the `studies_not_funded_otherwise` explainer, with its funding paused and its focus on diet change.
- Coefficient Giving's list of research topics is named in `support_alignment_share` and `outreach_takeup_share`.
- The write-up's "Who does similar work" has the wording round 1 proposed.
- The row in inventory/ideas-2026-11.md names both.

The values stay (0.6, 0.15, 0.1), as proposed. Coefficient Giving's page returned HTTP 403 this round. No number rests on it.

**No new high or medium from the changes.** The story's steps, the summary and the write-up all describe the charity's share of credit once. The write-up quotes the result only as `{{result}}`. It compares only with Ambitious Impact's own estimate (the evaluator gap), never with peers.

Effects below are each change made alone in a scratch copy, re-run through audit-model (point estimate 2.506e-5).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | resolved | normalization (credit, 2.24) | `supported_project_equivalents`, `outreach_project_equivalents`, `outreach_credit_share` | Round 1's high. s stays once, as INV-22 requires (see above). `outreach_credit_share` is now the counterfactual only, 0.7 (0.4–0.9). The explainers and write-up are updated. | normalization.md 2.24 and INV-22 (b); preflight pass; model rows. | None. | (applied: outreach path ×1.4) |
| 2 | resolved | missing-adjustment | `internal_research_per_year`, `internal_project_equivalents`, `research_side_effects` | Round 1's medium. The branch is added as proposed, and the side effects are +15%. | AIM sheet Organisational cost!B3 (re-fetched); model rows. | None. | (applied: ×1.22) |
| 3 | resolved | sensitivity | `share_changed` | Round 1's medium. Anchored on Hjort et al. 2021, with AIM's 15% as a cross-check. | OpenAlex abstract (fetched). | None. | none |
| 4 | resolved | missing-adjustment / presentation (I8) | `studies_not_funded_otherwise`, `support_alignment_share`, `outreach_takeup_share`, write-up, idea list | Round 1's medium. Both organisations are named in each place. | Model, write-up, inventory/ideas-2026-11.md. | None. | none |
| 5 | low | plausibility (new branch) | `internal_project_equivalents`, `counterfactual_adj` (explainer) | The charity's own research is valued at `cost_per_study`, but that is a grant that pays only `attribution_share_shared` (80%) of a project's resources. So a full project of the same kind costs `cost_per_study / attribution_share_shared`, $50,000, not $40,000. Separately, the `counterfactual_adj` explainer lists each path's counterfactual except the new one: research others (Welfare Footprint Project, Rethink Priorities, Faunalytics) would have done in the years counted. The row explainer's "nothing funded otherwise" is defensible, since the charity picks the question itself, but it is not stated in `counterfactual_adj`. | Row formulas; scratch runs. | Write `internal_project_equivalents = (years_counted - 1) * later_years_scale_share * internal_research_per_year * attribution_share_shared / cost_per_study`, with the explainer "a full project's resources, of which a grant pays attribution_share_shared". Add to `counterfactual_adj`'s explainer: "the charity's own research picks questions others pass over, so it is counted in full". | ×0.959 (cost per full project). Applying `studies_not_funded_otherwise` too would be ×0.919; both together about ×0.90. I don't propose the second. |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `internal_research_per_year` (new), `fixed_costs_at_scale` explainer | https://docs.google.com/spreadsheets/d/1eZ6zKRIERRNOR5ktBqPSJsqJasUJL3-ZAZssmFsZjMc/export?format=xlsx | verified | Organisational cost!B3 "Internal research 100000"; B4 Outreach 25000; B5 Research Services 25000; B6 Coalition strategy 20000; B7 "Grantamking 400000"; B8 Operational cost 30000; total 600000. |
| `share_changed` | https://doi.org/10.1257/aer.20190830 (record via api.openalex.org) | verified | AER 2021; "increases the probability the policy is implemented by 10 percentage points". |
| `support_alignment_share`, `outreach_takeup_share` (Coefficient Giving's topics list, named, no number) | https://www.openphilanthropy.org/research/social-science-research-topics-for-animal-welfare/ (redirects to coefficientgiving.org) | unreachable (HTTP 403) | Named as context for "net of what academics get elsewhere". No figure rests on it. |
| `studies_not_funded_otherwise` (Food System Research Fund) | https://www.fsrfund.org/ | verified in round 1 | The wording matches round 1's fetch (applications paused, focus on diet change). |
| other rows | as round 1 | not re-checked | Unchanged since round 1, except corrections to explainer text only (lows 5–12). |

## Drivers
The top five, in years per $1,000 at each input's low and high end:

- `$mobiliser_share`: shared, 6.96e-7 to 2.784e-4. Its square shape comes from the destinations, which are read live.
- `$win_years_counted`: shared, 1.30e-6 to 2.23e-4.
- `$missing_data_discount`: shared.
- `chicken_vs_person`: shared, through the animal-welfare portfolio the spending is valued at.
- `money_informed_per_study_year`: judgment, 5.0e-6 to 1.25e-4. Anchored on Stray Dog Institute's verified $259.6M.

Then come `share_changed` (judgment, now anchored on Hjort 2021), `study_use_share` (judgment, Hanney 2017), `studies_reported_share` and `cost_per_study`.

The result sits at ×0.114 the cause median, within the tenfold band. It is beside the family's other research models, as round 1 traced: the same rule for spending changed, and no programme, year or counting rule differs.

**What would most improve the model** (unchanged from round 1): a measured reference class for how much campaign or grant money one used farmed animal welfare study changes, and how often advocates use such studies. A follow-up of ACE's Animal Advocacy Research Fund's or the Food System Research Fund's funded studies would give both.

Re-stamped (1 Dec 2026): Wording after round 2: the model's source URL is its own page (the charity has the AIM import too), the counterfactual explainer says why the charity's own research takes no cut; values unchanged. Mechanical: headline unchanged, against 51c9634d.
