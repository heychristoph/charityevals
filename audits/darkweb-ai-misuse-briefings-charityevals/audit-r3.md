# Audit: darkweb-ai-misuse-briefings-charityevals, round 3
Result: 4.814e-5 daly/$ = 0.04814 years of healthy life per 1,000 dollars (range 0.000–0.5438, 20% of draws at or below zero, as audit-model prints them). Verdict: pass.
Verdict: pass
Model-sha: cda53046b67b9b6edc4d4535cf1c04d10e575c9877e29c0d8bac3634caff2cdd
Rules: 0.10.1
Scope: scoped verification of round 2's fixes (idea model, alternative to the public series; scope unchanged).
Preflight: pass (no blocking line); low: stale generated/distributions.json.
Previous round: r2 medium 1 (open_weight_counterfactual above the public version's): resolved. Best 0.05 (0.02–0.2) now below the public 0.07; the explainer says "the public version: 7%, 3% to 20%; lower here because the readers run such evaluations themselves"; route note says "5% against 20%"; result 0.0583 to 0.0481 as predicted (-17%). r2 medium 2 (stale typed results): resolved. Alumni note and write-up carry no typed pair ("many times"); the alternative route says "about twice this variant's result per dollar" (0.1000 / 0.04814 = 2.08, correct).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | route "Alternative version: the owner's public open series", share 1.0 | The share is coherent with the pair's other end: both siblings use the alternative's difference over this model's own result (public model's briefings route: 1 - 0.0481/0.1000 = 0.52; here the public result is 2.08 times this one, 1.08 above, which the schema caps at 1). The note states the ratio in words, so no figure is lost, but it does not say the 1.0 is a cap. | schema `share` max 1; both route notes | Add "(1.08 of this model's result, capped at 1)" to the note. | none |

## Checks of the fixes
- No sign of new inconsistency: misuse_counterfactual 9% (3–30%) against the public 20% stays ordered, as its explainer says; harm figures (-9% against -24%) unchanged; alumni 2.5 people typed equals live fb_staff_people 2.51; cap binds (23%).
- Staff-alumni rule intact. fb_staff_years_per_person token fixed.

## Sources checked
None touched.

## Drivers
As r2.

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main into the reform-speedup branch: the model reads @reform_speedup for its kind instead of the removed win_years_counted slider. Mechanical: headline unchanged, 1 row changed, against 61efceb0.
