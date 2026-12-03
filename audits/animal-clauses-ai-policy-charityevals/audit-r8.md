# Audit: animal-clauses-ai-policy-charityevals, round 8
Result: 0.2653 ced/$ = 3.028e-5 years of healthy life per 1,000 dollars (range 1.063e-11–1.814e-4, 91% of draws at or below zero, as audit-model prints them: the page's); cause median 1.676e-4 (×0.18). Verdict: pass.
Model-sha: 3ea5b52274a6af3cb1e94dd6c3a424148c07e8f39d5a2c707f4764f3e6996169
Rules: 0.7.1
Scope: a scoped verification (audit-cea "Rounds") of round 7's high and the changes made for it. It runs on the strongest model because the fix touches the harm that sets the sign at the top of `ai_catastrophe_chance`. Changed: the model field `destination_reads` (`cause:catastrophic-risk`, `givedirectly`, `cause:global-health`); the explainers of `displaced_safety_value`, `displaced_safety_share` and `beneficiaries_note`; the `clause_effect_vs_training` explainer (v4's 48 points); route notes and shares; write-up. The headline moved from 2.771e-5 to 3.028e-5 (+9.3%), as round 7's scratch run predicted.
Preflight: pass (run for this round, no blocking line). Lows: two simulation notes (`clause_effect_vs_training`, `@ai_food_answers.answer_vs_intervention`: judged shares with a real spread, false positives, as in round 7), generated files out of date. The routes without a `share` (round 6 finding 11, round 7 finding 5) are gone.
Previous round (r7):
- 1 (high, displaced safety work's prior read as a stand-in): **resolved.** `destination_reads` names the three references. They are the model's only `#` reads (checked with grep), so nothing else changes. The engine reads them with the destinations' missing-data and age steps (src/engine/model.ts, `destination_reads`). The composition matches round 7's scratch copy: the displaced term is about −0.022 ced per donor dollar, about −8% of the net. The beneficiaries note, the row's explainer, the displaced route (6%, "about −7%") and the write-up ("read as a destination as moved money is") say so.
- Lows 2–5: done. The anchor uses v4's body throughout (48 points; 0.77, 0.39, 0.42) and notes the abstract's 53. Route notes are refreshed (7 providers, about −1%; about 32,000 meals, 34 t, two thirds of the net). The AI Office's time is said to be left out. Every route now has a `share`.

No new high or medium. The fix changes how three live references are read and touches no parameter, so it cannot have inflated one. It raised the result by halving a harm to the value the shared rule gives every other model that reads the same prior (0.00178 units of value per dollar, as in agi-animal-welfare-forecasting). The harms' search is unchanged from round 7, which passed it.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | `routes` "Harm: the evaluation displaces signatories' and the AI Office's catastrophic-risk safety work" | The route's title still names the AI Office's work, while its note and the row's explainer now leave the Office's time out. | routes; `displaced_safety_share` explainer | Drop "and the AI Office's" from the title, here and in the write-up's routes table. | none |
| 2 | low | presentation | routes "The same replaced meals cut greenhouse gases" | `share` 0.52 (a share of the routes' gross magnitudes) sits beside the note's "two thirds of the net result". The two read as conflicting. | routes | Say in the note which base the share uses, as the agi model's routes now do with signed sizes. | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `displaced_safety_value` (read setting) | docs/normalization.md 2.8 and 2.12; src/engine/model.ts | read: matches | Read as a destination via `destination_reads`, as the advocacy builds' moved-money rows are. |
| `clause_effect_vs_training` | https://arxiv.org/html/2606.18142v4 | verified in round 7 | Explainer now uses the body's "mean of 48pp" with the ratios recomputed (37/48 = 0.77; half 0.39; 20/48 = 0.42). |

## Routes
Round 6's list was made from the source page and the lenses before reading `routes`. Round 7 re-sized it. This round checks the shares after the fix.

| Route (your list, made before reading the model's) | Quick estimate | In the model? | Status |
|---|---|---|---|
| Meals replaced: animals | ~6% of the net | yes | modelled |
| Meals replaced: greenhouse gases | ~69% of the net | yes | modelled (low 2) |
| Meals replaced: eaters' health | ~33% of the net | yes | modelled |
| Harm: compliance cost (added work) | ~−1% | yes | modelled |
| Harm: displaced catastrophic-risk safety work | ~−8% | yes | modelled (low 1) |
| Harm: users react against moralising | ~−4% | yes | modelled |
| Agents' food purchasing, shopping | ~10% | yes | catch-all, holds |
| Copies in other jurisdictions | ~5% | yes | catch-all, holds |
| Industry pushback | ~−2% | yes | catch-all, holds |
| Switch to beef or pork | ~−2% | yes | left-out, holds |
| Later, more capable AI systems | unsized (shared years question) | yes | left-out, holds |
| Other behaviour (farm advice, cruelty refused) | ~1%, sign unclear | yes | left-out, holds |
| Field-building | ~3% | yes | left-out, holds |
| Versions: screening, farm monitoring, vehicles, national supervision, high-risk list, UK sandboxes | each smaller or net harmful | yes | ruled out, holds |

## Drivers
1. `clause_effect_vs_training` (judgment, anchored on TAC's per-model rates). 2. `@ai_food_answers.answer_vs_intervention` (shared judgment). 3. `$mobiliser_share` (shared). 4. `p_success` (judgment). 5. `@ai_food_answers.plant_option_share` (shared, TAC). Then the years counted, the shared intervention length, the missing-data discount, the shared effect on meat eaten and the health figure per kg. What would most improve the model: a measured effect of a compliance evaluation on everyday answers.

Peers (audit only): ×0.18 the cause median, inside 10×.

Sanity check of the page: 91% of draws at or below zero (clause not adopted, charity closed) fits "most draws are zero". The write-up says the result turns slightly negative at the low end of the clause's effect. The tornado agrees (−2.7e-7 at 1%).

## Preflight output (`npx tsx scripts/preflight.ts animal-clauses-ai-policy-charityevals`, run 2026-12-03)
```
# animal-clauses-ai-policy-charityevals
low simulation clause_effect_vs_training: alone at 0.0100..0.450 it moves the result ×-0.00901 / ×3.16: a calendar year drawn, a remainder of large figures or a net near zero?
low simulation @ai_food_answers.answer_vs_intervention: alone at 0.00200..0.0600 it moves the result ×0.0631 / ×4.24: a calendar year drawn, a remainder of large figures or a net near zero?
low generated generated/distributions.json: animal-clauses-ai-policy-charityevals's simulation is out of date: run npx tsx scripts/summaries.ts
low generated generated/usage.json: out of date for @ai_food_answers.chatgpt_messages_per_day, @ai_food_answers.cooking_share, @ai_food_answers.health_share, …: run npx tsx scripts/summaries.ts
passes (no blocking problem)
```

Re-stamped (3 Dec 2026): Value-preserving lows of the passing round fixed (route title and note wording); headline as the round printed it (3.028e-5). Mechanical: headline unchanged, against HEAD.

Re-stamped (3 Dec 2026): Each open share now multiplies its own messages rather than dividing one out (0/0 at a 0% open share; Codex review); headline unchanged. Mechanical: headline unchanged, 3 rows changed, against HEAD~1.
