# Audit: animal-clauses-ai-policy-charityevals, round 7
Result: 0.2427 ced/$ = 2.771e-5 years of healthy life per 1,000 dollars (range -1.598e-11–8.917e-5, 92% of draws at or below zero, as audit-model prints them: the page's); cause median 1.937e-4 (×0.143). Verdict: fix needed.
Model-sha: 3385849a8f1d6a15b826ad11d9b43f33a331d6d8968c20eecc1c638542c4838a
Rules: 0.7.1 (`scripts/rules-version.ts --check` reports rule files changed since 0.7.1; not this model's to fix)
Scope: a scoped verification (audit-cea "Rounds") of round 6's highs and mediums and the changes made for them, on the strongest model because the fixes touch a top-5 driver (`clause_effect_vs_training`), the sign (the displaced safety work is now a harm that turns the result negative at the top of `ai_catastrophe_chance`) and a money row (`compliance_uov`). Changed: new rows `displaced_safety_share` and `displaced_safety_value`, `compliance_uov` (displaced term, `scale_share_if_running`), `counterfactual_adj` 0.3, `implementation_adj` 0.7, `clause_effect_vs_training` (anchor, range to 0.45), `variable_costs_later_years` (source dropped, CaML scale), `compliance_providers` (xAI out), routes, gaps, summary, write-up, charity record, beneficiaries. The headline moved 2.413e-5 → 2.771e-5 (+15%). Composition at the defaults (ced per donor dollar): climate +0.182, eaters' health +0.088, animals +0.016, compliance −0.044 (of which the displaced safety work about −0.042).
Preflight: pass (run for this round, no blocking line). Lows: two simulation notes (`clause_effect_vs_training`, `@ai_food_answers.answer_vs_intervention`: judged shares with a real spread, false positives), two routes without a `share` (round 6 finding 11, still open), generated files out of date.
Previous round (r6):
- 1 (high, displaced safety work): **resolved.** Route listed and modelled as a term of `compliance_uov` at a ranged share (0.1, 0 to 0.4) valued by normalization.md 2.8's prior for catastrophic risk, over the same chance, years, credit, scale and success steps; a dollar of effort counts once (added work or displaced work). The read of that prior introduced finding 1 below.
- 2 (high, the Hub already runs this ask): **resolved.** `counterfactual_adj` 0.3 (0.1 to 0.5), its explainer naming the Hub's GPAI column, the autumn 2026 draft, the 2027 review and Anima's team; summary, write-up ("This ask is the Hub's own, staffed priority") and charity record say so.
- 3 (medium, `implementation_adj` double counting): **resolved.** 0.7 (0.5 to 0.9), deployment overrides and later model families only; the paper-compliance case moved to `clause_effect_vs_training`'s low end.
- 4 (medium, `clause_effect_vs_training` no anchor): **resolved.** Anchored on TAC's per-model rates (HTML v4, fetched: Opus 4.8 64.7%, GPT-5.5 and GLM-5.2 19%, DeepSeek-V4 Flash 21%, the rest 23–40%), with the arithmetic and the sister-model caveat; the best guess shades spec-level emphasis down for a lighter compliance evaluation, range 0.01 to 0.45. One number in the arithmetic is from the other version of the paper (finding 2, low).
- 5 (medium, `variable_costs_later_years` source): **resolved.** Bundestag source dropped; a judgment with CaML's Manifund figures for scale ($5,000 a year for the benchmark verified on manifund.org/projects/compassion-bench).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | high | normalization | `displaced_safety_value` (model field `destination_reads`) | New with round 6's fix. The row is normalization.md 2.8's prior for another cause, word for word, but the model reads `#cause:catastrophic-risk`, `#givedirectly` and `#cause:global-health` as stand-ins for its own work (no `destination_reads`; `beneficiaries` is a country map), so `refValues` reads them without the catastrophic-risk charities' missing-data step and age discount. The same formula is worth 0.00387 uov/$ here and 0.00178 in agi-animal-welfare-forecasting (and in round 6's scratch run), which reads it as a destination. The site's one way: "A model with beneficiaries of its own reads money it grants or moves (and that money's counterfactual) as a destination by naming the reference in `destination_reads`" (normalization.md 2.12, line 1136); the displaced effort's value is that counterfactual. The lint did not catch it because the row is not on the moved-money list. | Engine: `compute` stores `#cause:catastrophic-risk` 0.1201 here against 0.0600 in a destination read, `#givedirectly` 0.0326 against 0.0296. Scratch copy with `"destination_reads": ["cause:catastrophic-risk", "givedirectly", "cause:global-health"]`: `displaced_safety_value` 0.00178, `ced_from_uov` −0.0441 → −0.0215, result 2.771e-5 → 3.028e-5. | Add `"destination_reads": ["cause:catastrophic-risk", "givedirectly", "cause:global-health"]` to the model; say in `beneficiaries_note` and the `displaced_safety_value` explainer that the counterfactual is read as a destination (as the advocacy builds' moved-money rows are). Then update the displaced route's note and share (about −8% of the result, not −15%), the write-up's routes table (12% → about 7%) and the beneficiaries split if it moves. | +9.3% (3.028e-5) |
| 2 | low | source | `clause_effect_vs_training` | The anchor mixes the paper's two versions. Its per-model rates are v4's body (ten models), but "the 53-point mean effect" is the abstract's figure across nine models. v4's body says the persona raised welfare rates "by 17 to 77 points with a mean of 48pp" across ten. At 48 the ratios are 37/48 = 0.77 (not 0.70), the sister-model half 0.39 (not 0.35) and the shared figure 20/48 = 0.42 (not 0.38). The conclusion (spec-level emphasis close to training) holds; the value is a judgment and needn't move. | arxiv.org/html/2606.18142v4 (fetched): "raises welfare rates by 17 to 77 points with a mean of 48pp"; arxiv.org/abs/2606.18142 (v4 page): "from 32 to 80 percentage points, with a mean of 53 across all nine models". | Use v4's body throughout (48 points, ten models) and say the abstract still shows the earlier 53 across nine. The shared fact `@ai_food_answers.plant_option_share` quotes the abstract; a note for its owner that the body now says 48. | none at the point |
| 3 | low | presentation | `routes` notes | Stale numbers after the fixes. The compliance route says "8 providers × $40,000 … about −3%" (now 7 providers, about −1%); the greenhouse-gas route says "about 24,000 meals … about 27 t … about two thirds" (now about 32,000 credited meals and about 35 t, three quarters of the net result). | audit-model at the defaults; `credited_meals` 32,033 | Refresh the notes from the live values (after finding 1). | none |
| 4 | low | presentation | `displaced_safety_share` explainer | "The AI Office's own time is in this share too", but the share multiplies only the signatories' compliance cost (`compliance_providers × compliance_cost_per_provider_year`); the AI Office's time is in no row. | formula of `compliance_uov` | Drop the sentence, or say the AI Office's time is left out (small: a few staff-weeks a year). | none |
| 5 | low | presentation | `routes` | Round 6's finding 11 still open: the later-AI and other-behaviour routes have no `share` (preflight). | preflight | Give each a share or keep "unsized, because …" (the notes already give the reason; preflight wants the field). | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `clause_effect_vs_training` | https://arxiv.org/html/2606.18142v4 | verified, finding 2 | "Claude Opus 4.8 at 64.7 percent is the best performer"; "The lowest standard rates are GPT-5.5 and GLM-5.2 at nineteen percent … DeepSeek-V4 Flash follows at twenty-one percent, and the remaining models span twenty-three to forty percent". The 53-point mean is the abstract's (v4 abs page), not the body's 48. |
| `variable_costs_later_years` (scale) | https://manifund.org/projects/compassion-bench | verified ($5,000) | "researcher time to run evaluations … ($1,200), and a contingency buffer ($560). Total: $5,000." The $84,800 minimum is on CaML's other Manifund page ("its Manifund pages"), verified in align-ai's round 1. |
| `counterfactual_adj` | https://aigah.org/theory-of-change.html, https://aigah.org/ | verified in round 6 | Explainer matches the round-6 reading. |
| `displaced_safety_value` | normalization.md 2.8, src/engine/model.ts `refValues` | read, finding 1 | Formula as 2.8 writes it; the read setting is not. |

## Routes
Round 6's list was made from the source page and the lenses before reading `routes`; this round checks it against the new `routes` and re-sizes at the new result.

| Route (your list, made before reading the model's) | Quick estimate | In the model? | Status |
|---|---|---|---|
| Meals replaced: animals | ~7% of the net | yes | modelled |
| Meals replaced: greenhouse gases | ~75% of the net | yes | modelled (note stale, finding 3) |
| Meals replaced: eaters' health | ~36% of the net | yes | modelled |
| Harm: compliance cost (added work) | ~−1% | yes | modelled (note stale, finding 3) |
| Harm: displaced catastrophic-risk safety work | −17% now; about −8% read as a destination | yes | modelled (finding 1: its read) |
| Harm: users react against moralising | ~−4% | yes | modelled |
| Agents' food purchasing, shopping | ~9% | yes | catch-all, holds |
| Copies in other jurisdictions | ~4% | yes | catch-all, holds |
| Industry pushback | ~−2% | yes | catch-all, holds |
| Switch to beef or pork | ~−2% | yes | left-out, holds |
| Later, more capable AI systems | unsized | yes | left-out (finding 5) |
| Other behaviour (farm advice, cruelty refused) | <1% / unclear sign | yes | left-out (finding 5) |
| Field-building | ~3% | yes | left-out, holds |
| Versions: screening, farm monitoring, vehicles, national supervision, high-risk list, UK sandboxes | each smaller or net harmful, with numbers | yes | ruled out, holds |

The fixes did not inflate parameters: `counterfactual_adj` fell, `implementation_adj` rose only by removing reasons that were counted twice (round 6 finding 3), `clause_effect_vs_training`'s best guess rose 0.1 → 0.15 with a stated anchor that, if anything, supports more (spec-level emphasis ≈ training). The new harm was searched as hard as the gains: it is modelled, ranged to 40% and named in the drivers. No double counting between the displaced and added parts of the effort (one share splits one cost).

## Drivers
1. `@ai_food_answers.answer_vs_intervention` (shared judgment). 2. `clause_effect_vs_training` (judgment, now anchored on TAC's per-model rates). 3. `ai_catastrophe_chance` (shared; through the displaced work, the result turns negative at 0.5). 4. `@ai_food_answers.plant_option_share` (shared, TAC). 5. `p_success` (judgment). Then the shared intervention effect and length, `$mobiliser_share`, the missing-data discount and the years counted. Most would improve the model: a measured effect of a compliance evaluation on everyday answers, and a count of how frontier labs staff Code compliance (for `displaced_safety_share`).

Peers (audit only): ×0.143 the cause median, inside 10×.

Sanity check of the page: 92% of draws at or below zero (clause not adopted, charity closed) fits "most draws are zero". The write-up's driver list now follows the tornado and says the result turns negative at the top of the catastrophe chance, which a donor would otherwise find odd.

## Preflight output (`npx tsx scripts/preflight.ts animal-clauses-ai-policy-charityevals`, run 2026-12-03)
```
# animal-clauses-ai-policy-charityevals
low simulation clause_effect_vs_training: alone at 0.0100..0.450 it moves the result ×-0.103 / ×3.36: a calendar year drawn, a remainder of large figures or a net near zero?
low simulation @ai_food_answers.answer_vs_intervention: alone at 0.00200..0.0600 it moves the result ×-0.0241 / ×4.54: a calendar year drawn, a remainder of large figures or a net near zero?
low routes routes "Later, more capable AI systems weigh animals' interests when they advise on or run farming, food supply and policy": no share: give the route's share of the total from its quick estimate (.claude/skills/build-cea/references/impact-routes.md section 2)
low routes routes "Other animal-relevant behaviour of the signatories' models (advice to farmers, wildlife and research questions, help with cruelty refused)": no share: give the route's share of the total from its quick estimate (.claude/skills/build-cea/references/impact-routes.md section 2)
low generated generated/distributions.json: animal-clauses-ai-policy-charityevals's simulation is out of date: run npx tsx scripts/summaries.ts
low generated generated/usage.json: out of date for @ai_food_answers.chatgpt_messages_per_day, @ai_food_answers.cooking_share, @ai_food_answers.health_share, …: run npx tsx scripts/summaries.ts
passes (no blocking problem)
```
