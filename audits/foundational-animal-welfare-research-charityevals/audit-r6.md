# Audit: foundational-animal-welfare-research-charityevals, round 6
Result: 2.219e-5 uov/$ = 4.346e-4 years of healthy life per 1,000 dollars, the same as r5. audit-model prints a range of 2.565e-5 – 0.003806 with 0% of draws at or below zero, but that comes from the stale generated/distributions.json. A fresh scratch simulation (src/engine/montecarlo `simulate`, 4,000 draws, current engine and facts) gives 0.083× – 10.87× the point, a mean of 2.678× and a median of 0.94×, with no draw at zero. That is identical to r5. Cause median 0.001225 (×0.355). Verdict: pass.
Model-sha: 140ad7cff81dc80650e15ae18d4a50f7e5f1ef478be497f6618e1217e981b123
Rules: 0.8.0
Scope: a scoped verification of r5's M2 and M3 and of the changes made for them in af24c701:
- the write-up;
- facts/welfare_research.json `share_changed`;
- this model's `aqua_share_changed`;
- the sister model's `share_changed` (animal-welfare-academic-research-charityevals);
- the new INV-4 waiver in src/engine/normalization-waivers.json.

The programme and budget are unchanged from r5.
Preflight: pass. The only lines are two lows for stale generated files (distributions, usage), which are not findings. headlines.ts: 0.000434571.
Previous round: M2 resolved. M3 resolved. r5 had no high.

## Previous round's mediums

**M2, the write-up failed the site's comparison check: resolved.** "and chickens now rank first" now reads "and chickens are now the better field at the best guesses". `npx tsx scripts/check.ts` raises nothing for this write-up or for the sister's. It still exits 1, but only on two other models' write-ups:
- animal-movement-growth-charityevals ("rank last");
- global-south-intervention-research-charityevals ("ranks last").

Those are outside this audit. r5 already named them, and their own audits should fix them.

**M3, `aqua_share_changed` was a top-5 judgment with no reference class, settled two ways: resolved.** facts/welfare_research.json has a new fact, `share_changed`:
- value 0.1 (0.02–0.3), a share-domain judgment;
- its source is Hjort, Moreira, Rao and Santini (2021);
- its explainer names AIM's 2022 CEA!B26 15% as a same-order cross-check.

This model's `aqua_share_changed` and the sister's `share_changed` both read `@welfare_research.share_changed` by formula, with short explainers that point to the fact. `chicken_share_changed` is still `aqua_share_changed × chicken_vs_aqua_share_changed`, so the two fields still draw one question. Aqua's explainer says the field sits at the shared figure, with chickens as the ratio. The tornado now lists `@welfare_research.share_changed` 4th (8.691e-5 – 0.001304), with the same span as r5's own row.

I fetched the anchor (OpenAlex abstract of https://doi.org/10.1257/aer.20190830): "informing mayors about research on a simple and effective policy, taxpayer reminder letters, increases the probability the policy is implemented by 10 percentage points". Verified.

## Did the fixes introduce anything?

- **Numbers.** The point is unchanged in both models: this one 2.219e-5, the sister 2.586e-5 (check.ts). The values, domain and range are the same, and the simulated distribution is identical to r5's. So the write-up's figures still hold: the result, "about 2.7 times", "a median a little below it" and the agnostic-fund comparison with its 10% changed.
- **No double counting or sign change.** The fact replaces a typed value one-for-one, and it is read once in each branch's chain (`aqua_informed_money`, and `chicken_informed_money` through the ratio).
- **The new INV-4 waiver** (`study_use_share = @welfare_research.share_changed`) is a correct false positive. `study_use_share` (0.3, 0.1–0.5) is the share of studies whose results change some decision. The fact is the share of a decision's spending that a used study changes. Only the 0.3 numbers coincide.
- **Pick mechanics** are untouched.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| L8 | low | presentation | write-up "Sources" | The write-up's source list does not include the new anchor of a top-5 driver (Hjort et al. 2021). r5's model row cited only AIM's post, which is still listed. | grep of the write-up: no "Hjort" or "mayor". | Add "Hjort, Moreira, Rao and Santini (2021), [How Research Affects Policy](https://doi.org/10.1257/aer.20190830): how much research shifts a decision-maker's choices." | none |
| L9 | low | presentation | facts/welfare_research.json `share_changed` | Unlike its sibling facts (e.g. `academic_project_use_share`), the explainer does not name the models that read it. | facts file. | Append "Read by animal-welfare-academic-research-charityevals and foundational-animal-welfare-research-charityevals, so the two give one figure for one question." | none |

r5's L6 and L7 are lows and remain the builder's to fix. They do not reopen the round.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `@welfare_research.share_changed` | https://doi.org/10.1257/aer.20190830 | verified (OpenAlex abstract) | "increases the probability the policy is implemented by 10 percentage points" |

## Drivers
1. `$mobiliser_share` (shared)
2. `$win_years_counted` (shared)
3. `$missing_data_discount` (shared)
4. `@welfare_research.share_changed`: a shared judgment, now with a reference class (Hjort et al. 2021, AIM's 15%).
5. `daly_per_sad` (shared)

Unchanged from r5 otherwise. What would most improve the model is a measured study of how much campaign or funder spending a used animal welfare study redirects.

Re-stamped (4 Dec 2026): Name-only change: the short name the Ideas page lists the idea by (at most 45 characters, main's rule), chosen to cover every version the model explores; no formula, value or other text changed. Mechanical: headline unchanged, against HEAD.
