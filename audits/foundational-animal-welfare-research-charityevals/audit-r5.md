# Audit: foundational-animal-welfare-research-charityevals, round 5
Result: 2.219e-5 uov/$ = 4.346e-4 years of healthy life per 1,000 dollars. audit-model prints a range of 2.565e-5 – 0.003806 with 0% of draws at or below zero, but that comes from a stale generated/distributions.json. A fresh scratch simulation (src/engine/montecarlo `simulate`, 4,000 draws, current engine) gives 3.6e-5 – 4.7e-3 (0.083× – 10.9× the point), a mean of 2.68× and a median of 0.94×, with no draw at zero. The cause median is 0.001225 (×0.355). Verdict: fix needed. Two new mediums, neither of which changes the result.
Model-sha: 4ed9738d55ddffea431f682571855665e76501bac75fb009d507c4266cbf8326
Rules: 0.8.0
Scope: a scoped verification (round 2 and later) of r4's H1 and M1 and the changes made for them, the shared I11 changes (exploration cost and delay facts, exploration cost in `failure_cost_share`, montecarlo drawing every candidate's inputs) and the sister model animal-welfare-academic-research-charityevals, which reads the new facts/welfare_research.json. Programme and budget as in r4: one regranter over five years, $2.72M at the shared figures, exploring farmed fish and shrimp against chickens and then picking one.
Preflight: pass. The only lows are stale generated files (distributions, usage), which are not findings here. But `scripts/check.ts`, the first half of `npm run check` and so of `npm run build`, fails on this write-up (M2 below).
Previous round: H1 resolved. M1 resolved. Lows: L1, L2 and L5 fixed; L3 partly (HSA named, no figure); L4 mostly (Arthropoda still to check). Lows do not reopen a round.

## Previous round's high and medium

**H1, the team credited only for grants: resolved.** Advice (`supported_project_equivalents`) and outreach (`outreach_project_equivalents`) are now shared rows of the chain. `steered_used_projects` = (both) × `studies_reported_share` × `academic_project_use_share`. It sits inside each `<b>_informed_money` beside the grant term. It takes no not-funded share and no co-funder share, which is correct: the alignment and credit shares are already net. A grant-paid project is counted only as a grant, and the `overlap` note says so. The new route is in `routes` and in the write-up. `fixed_costs_at_scale` says what the team does. The charity's own research is ruled out, with the reason in `routes` and an entry in `gaps`, which is what r4's fix allowed.

At the point there are 1.616 steered used projects. Grant-funded used studies are 1.676 for aqua and 1.117 for chicken. So steered projects are 56% of the weighted spending changed, and chickens rank first (2.358e-5 against 1.894e-5 uov/$).

I re-checked every number the fix rests on in AIM's 2022 sheet (xlsx export, fetched):
- CEA!B45: 40 projects affected; B46: 30% alignment.
- B51: 40 academics reached; B52 and B53: 0.5 × 0.5 take-up.
- B54 and B55: 0.2 alignment over 20 projects.
- B61: $30,000 per project.
- Organisational cost!B3: $100,000 internal research; B4 and B5: $25,000 each for outreach and research services; B7: "Grantamking" $400,000; B10: $600,000 total.

The shared facts' anchors also check out, by their abstracts:
- Madsen and Nielsen 2024: "tend to revert toward their original research interests when the funding expires" (Semantic Scholar, Crossref).
- Mancuso and Broström 2026: "both groups shift their research in the direction of the call at a similar rate" (OpenAlex).
- Freire and Nicol 2019: "13.3% annual growth in AW publications" (Cambridge page).

**M1, different figures for the same concepts: resolved.** Both models read facts/welfare_research.json for the grant per study ($55k, 20k–150k), the grants a year ($400k, 200k–600k, verified above) and the advice and outreach shares. The sister's not-funded share is now 0.47 (0.3–0.75). That is the spending-weighted mix of 0.6 and 0.4: 0.46 at $29M against $65M, 0.47 at $50M.

The `gaps` and `routes` figures for the agnostic fund reproduce:
- $47k per grant-funded used study (0.47 × $1M × 10%).
- $100k per steered project, against $70k (aqua) and $105k (chicken).
- As a third branch at this model's chain: 1.1475M against chicken's 1.1247M of spending changed. That ranks it first by 2.0% and raises the result by +7.8%, so "under a tenth" holds.

## Shared changes (I11)

- `exploration_extra_cost` reads `@new_charity.exploration_extra_cost_desk` ($30k). Desk is right for a grant and research programme.
- `exploration_delay` reads `@new_charity.exploration_delay` (0.25 years), and `wait_discount` = 1.04^−4.25 = 0.846.
- `failure_cost_share` = (130k + 30k + 2 × 640k) / 2.72M = 0.529, so the exploration cost is included.
- The pick mechanics match I11 and welfare-technology-charityevals: `>=` with a relative tolerance for the first branch, and `chicken_pick_weight` = 1 − aqua's, so the weights sum to one. The ranking runs on `<b>_uov_if_picked` through every common step, and the pick weights apply to `informed_money` only. That is equivalent, because every later step is common and linear.
- Wording: the summary, write-up, `pick_accuracy`, `informed_money` and `routes` say the figure weights the branches by the best-guess ranking and that the simulation re-ranks in each draw. None calls the figure the per-draw expected value.
- The montecarlo change is in the scratch run above.
- The write-up's own figures reproduce:
  - mean about 2.7× and median a little below the point: 2.68×, 0.94×;
  - the simulated mean "about a fifth higher" than with a coin toss: pick_accuracy 0.5 gives a mean of 2.224× the point (+20% to +26%, depending on the base);
  - "rose about threefold": 1.428e-4 → 4.346e-4.

## Sister model: animal-welfare-academic-research-charityevals

Before the r4 fix (2176f315~1): 3.326e-5 uov/$ = 6.514e-4 years per $1,000. After: 2.586e-5 uov/$ = 5.065e-4 (−22%). The drop comes from the grant per study going from $40k to $55k (23.3 instead of 32 projects) and the not-funded share from 0.6 to 0.47.

Checks: preflight passes (stale generated files only), and `scripts/check.ts` raises nothing for it. Its route table's shares (about a quarter, a fifth, a quarter, a sixth) match the recomputed project equivalents (8.75, 7.2, 8.96, 5.82 of 30.7, over 1.15 for side effects). Its write-up's "about a fifth, from about 0.00065 to about 0.00051" is correct. No new high or medium.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| M2 | medium | presentation | write-up, "How this model was checked" | **The write-up fails the site's comparison check, so `npm run check` and `npm run build` fail.** L5's new paragraph ends "and chickens now rank first". lint's COMPARISON_PATTERNS (`\branks?\s+(?:first\|last\|…)`) reads this as comparing with other charities. It is a false positive in meaning, since the branches are this model's own, but the check is blocking (lint severity high). The builder's checks (preflight, lint.test, tsc) did not include `scripts/check.ts`. | `npx tsx scripts/check.ts` in a scratch copy exits 1: "✗ writeups/foundational-animal-welfare-research-charityevals.md compares with others ("rank first")". The same check also fails, outside this audit, on animal-movement-growth ("rank last") and global-south-intervention-research ("ranks last"). | Reword to "and chickens are now the better field at the best guesses", then re-run `npx tsx scripts/check.ts`. The summary's "ranked first" and the `routes` note's "rank first" do not trip the check, so they can stay. | none |
| M3 | medium | source | `aqua_share_changed` (and, through the ratio, `chicken_share_changed`) | **A top-5 driver is a judgment with no reference class, and it is a shared concept settled two ways.** L2's fix made `aqua_share_changed` drive both branches. It is now the model's own largest input, 4th in the tornado: 8.7e-5 – 1.3e-3 over 2%–30%. Its only source is AIM's post, whose example says nothing about how much of a decision a study changes. The sister's `share_changed` is the same concept with the same figures (10%, 2%–30%), anchored on Hjort et al. (2021): informing mayors of research raised implementation by 10 percentage points. M1's rule (one figure per concept, in one place) applies to this row too. | Tornado (audit-model). Hjort et al. abstract (OpenAlex), verified: "informing mayors about research on a simple and effective policy ... increases the probability the policy is implemented by 10 percentage points". Sister row `share_changed` {0.02, 0.1, 0.3}. | Add `share_changed` to facts/welfare_research.json at 0.1 (0.02–0.3). Take the sister's source (Hjort et al. 2021, https://doi.org/10.1257/aer.20190830) and explainer, including AIM's 2022 CEA!B26 15% as a same-order cross-check. Have the sister's `share_changed` and this model's `aqua_share_changed` read `@welfare_research.share_changed`. In aqua's explainer, say that farmed fish and shrimp asks, still being formed, sit at the shared figure, and that chickens' fixed asks are the ratio row. | none at the point (same 10%); the reference class is what changes |
| L6 | low | presentation | write-up "Biggest uncertainties"; route table | The write-up gives the steered projects' share three ways. "Biggest uncertainties" says they are "over half the result". The route table says "over two fifths". The `routes` share is 0.45. The underlying figures are 56% of the spending changed, and 49% of the result once the side effects are treated as a route of their own. | Scratch compute: steered share of `informed_money` 0.565. | Write "over half of the spending changed" in "Biggest uncertainties", or "about half" in both places. | none |
| L7 | low | source | `steered_used_projects`; `chicken_studies_not_funded_otherwise` | The steered projects carry no field-specific counterfactual, and they decide the pick. A chicken question has a better chance of being answered by others within the years counted, so the shared alignment and credit shares fit it less well than an aquatic one. Scaling the steered term by each field's not-funded share relative to the shared mix (0.6/0.47 for aqua, 0.4/0.47 for chicken) makes the two branches tie (1.026M against 1.026M). | Scratch compute. | Add a sentence to `steered_used_projects`'s explainer: the alignment and credit shares are taken as equal for the two fields, and field differences in who else would answer the question are not modelled. | −3% if applied |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `@welfare_research.grants_per_year`, `projects_supported_per_year`, `academics_contacted_per_year`, `outreach_takeup_share` (AIM anchor), `outreach_credit_share`, `grant_per_study` (AIM anchor) | https://docs.google.com/spreadsheets/d/1eZ6zKRIERRNOR5ktBqPSJsqJasUJL3-ZAZssmFsZjMc/edit (xlsx export) | verified | B7 400000; B45 40; B46 0.3; B51 40; B52, B53 0.5; B54 0.2; B55 20; B61 30000; B3 100000; B4, B5 25000 |
| `@welfare_research.support_alignment_share` | https://doi.org/10.1093/reseval/rvae015 | verified (abstract via Semantic Scholar and Crossref; publisher 403) | "tend to revert toward their original research interests when the funding expires" |
| `@welfare_research.outreach_takeup_share` | https://doi.org/10.1016/j.respol.2025.105360 | verified (abstract via OpenAlex) | "both groups shift their research in the direction of the call at a similar rate" |
| `@welfare_research.academics_contacted_per_year` | https://doi.org/10.7120/09627286.28.4.465 | verified | "13.3% annual growth in AW publications in the last 50 years" |
| `@welfare_research.grant_per_study` | WAI 2025 and 2026 pages | verified in r4 | unchanged |
| `@welfare_research.academic_project_use_share`, `study_use_share` | https://doi.org/10.1186/s12961-017-0191-y | verified in r1 | unchanged |
| M3's proposed anchor | https://doi.org/10.1257/aer.20190830 | verified (abstract via OpenAlex) | 10 percentage points |

## Drivers
1. `$mobiliser_share` (shared): 1.2e-5 – 4.8e-3.
2. `$win_years_counted` (shared).
3. `$missing_data_discount` (shared).
4. `aqua_share_changed`: a judgment, now driving both branches, with no reference class yet (M3): 8.7e-5 – 1.3e-3.
5. `daly_per_sad` (shared, through the animal-welfare portfolio).
6–7. `chicken_money_informed_per_study_year` and `aqua_money_informed_per_study_year`: judgments on the verified Stray Dog pool.
8–10. `studies_reported_share`, `@welfare_research.academic_project_use_share` and `@welfare_research.grant_per_study`: judgments with reference classes.

What would most improve the model: settle the share of spending changed as one sourced shared figure (M3). The result is ×0.355 of the animal-welfare median, within the band; the steered projects (H1) closed most of r4's gap.
