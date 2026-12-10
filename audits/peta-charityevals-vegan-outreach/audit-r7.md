# Audit: peta-charityevals-vegan-outreach, round 7 (scoped verification of rule cattle-transport)
Result: 0.029 ced/$ = 0.0001716 years of healthy life per 1,000 dollars (range 0.00002814 – 0.001091, 0% of draws at or below zero, as audit-model prints them); cause median 0.001863 (×0.092). Verdict: fix needed.
Model-sha: 6d4840f40a0f80acb440680b8c0e067da76b8f912a4ce5aca7af2ac172c85d50
Rules: 0.17.0
Scope: only what rule cattle-transport changed for this model: `git diff b9ee19a5..HEAD` on the model is the rule's edit alone (`sads_pig` loses the dairy servings and is relabelled pigs and other mammals; new `sads_cattle` = mixed meals × `meal_sads_share_cattle` + all dairy servings; new `ced_cattle` at `@aim_sads.cattle_2024` and `@welfare_ranges.cattle_vs_chicken`; `ced_per_donor_dollar`, the story's step and `output.species` add cattle). The write-up is unchanged. Headline 0.0001812 → 0.0001716 (-5.3%).
Preflight: one blocking line (no gaps list), pre-existing (round 6) and untouched by the rule.
Previous round (r6): pass, no open high or medium.

Checks:
1. The move is the rule's: the plant-milk branch's dairy serving falls 69% (0.01091 → 0.003431, now at the cattle weight 0.586 and range 1.48 instead of the pig's 0.633 and 1.55), the mixed meals 3.4%; nothing else in the model changed. No dairy in both the pig and the cattle rows.
2. Applied as it says: yes for the model's rows. Two shared issues touch it slightly (rule audit, inventory/rule-changes/cattle-transport-audit-r1.md): the dairy blend taken at the cow-year rather than the life (finding 2: dairy serving +20%, this model +0.5% in a scratch copy, 0.0001716 → 0.0001725) and the lives-added cattle term (finding 1: no visible effect here).
3. Text: one row explainer is stale (below). The summary ("the fish, chickens, pigs and cows not raised") and write-up stay right.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | presentation | `mlk_sads_per_serving` explainer | Stale and now wrong: "The site's one figure for a dairy serving (about 250 ml of milk, a latte's worth), our judgment in 2024 SADs counted as pigs and other mammals." The serving is now built from the shared cattle figures and counted as cattle (`sads_cattle`, `ced_cattle`), and it is this model's largest animal term. | Model row text; the rule's `sads_cattle` formula. | "The site's one figure for a dairy serving (about 250 ml of milk, a latte's worth): a dairy cow's life, her calves sold and their journeys over her milk (sad_factors.sads_per_dairy_meal_replaced), stored at the 2024 cattle weight and counted as cattle." | Text only |
| 2 | low | normalization | shared `sads_per_dairy_meal_replaced` | The geometric middle with AIM's dairy cow is taken per milking year, not over the life AIM publishes (rule audit finding 2). | Scratch copy with the serving at 0.00413: 0.0001716 → 0.0001725. | The shared fix; no edit to this model. | +0.5% |
