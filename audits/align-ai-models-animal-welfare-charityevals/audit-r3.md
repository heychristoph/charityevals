# Audit: align-ai-models-animal-welfare-charityevals, round 3
Result: 0.01674 ced/$ = 1.911e-6 years of healthy life per 1,000 dollars (range 4.095e-12–2.099e-5, 75% of draws at or below zero, as audit-model prints them: the page's); cause median 2.199e-4 (×0.0087). Verdict: pass.
Model-sha: fe363b639eb367b2cfa93f2906a8f6f3f339a1375769c7c39b00520cddcbde2f
Rules: 0.5.11
Scope: scoped verification (round 3) of the idea model after the builder's fix commit d554fd11: round 2's two mediums and the rows changed for them (`diet_open_request_share` added; `diet_vs_cooking_effect` re-scoped; `reference_food_messages_per_year` formula; `implementation_adj` re-scoped and re-valued), the lows' changes (`oz_per_meal`, `backlash_adj` and `developer_turn_away_side_effect` sources, `story.questions.share_reached`, write-up wording). Programme unchanged (an idea, no accounts; charities/align-ai-models-animal-welfare.json has no `spending` or `lines`).
Preflight: pass (two lows only: `share_reached`'s ×0.1/×5 swing, a judged share's real spread, not a year or remainder; generated/distributions.json out of date, run `npx tsx scripts/summaries.ts`). audit-model: ×0.0087 the cause median, the row traced in rounds 1 and 2 (reach per dollar, 0.39 meals a year per dollar, and `adoption_chance` ×0.3); not a separate error.
Previous round:
- 1 (medium, diet open share folded into `diet_vs_cooking_effect`): **resolved**. `diet_open_request_share` (share, judgment 0.7, 0.4–0.9, anchored on the classifier's health example, quote re-verified in round 2) is its own row; `diet_vs_cooking_effect` now answers only the strength of a changed open diet answer (label and explainer say so, 0.5, 0.2–1); the reach formula multiplies the diet branch by `diet_open_request_share / open_request_share`, which cancels exactly against `share_answers_changed = open_request_share × plant_option_share` in the same draw, so the diet branch's changed answers are `diet_open_request_share × plant_option_share` as intended (no new domain or division problem: `open_request_share` ≥ 0.1). The explainer of `reference_food_messages_per_year` and the write-up's Reach bullet state it. Effect with finding 2 and low 6: 1.231e-6 → 1.911e-6 (+55%; ×1.70 diet, ×1.14 delivery, ×0.80 ounces = ×1.55, as round 2 predicted).
- 2 (medium, report-without-training cut twice): **resolved**. `implementation_adj`'s explainer assigns that case to `adoption_chance` and keeps only later model families and open-weight apps' overrides; 0.8 (0.5–0.95) with each end a named scenario; `adoption_chance`'s label ("trains on its environment and reports the evaluation") unchanged, so one question per row.

Round 2's lows (not re-opened): 3 (write-up "at best" wording), 4 (`backlash_adj` now cites Carfora et al. 2022, verified below; `developer_turn_away_side_effect` stated as unsourced judgment), 5 (story question) and 6 (`oz_per_meal` 5 oz, 3–8, for all animal products) fixed.

No new high or medium from the changes. Diet advice now weighs about 1.8× cooking in the reach (0.057 × 0.2 × 0.5 × 0.7/0.25 = 1.6% of messages, against cooking's 0.9%), each factor a ranged judgment with its anchor; none of the changed rows is a top-5 driver (tornado top 5 unchanged).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | `open_request_share` label; write-up "Answers and meals" bullet | Both still say "{{row:open_request_share}} of food messages leave the dish open", but the row now applies to cooking messages only; diet messages have their own open share (70%), and the reach is in cooking-message equivalents. | `open_request_share` label "Share of food messages that leave the dish open"; write-up line 21; `diet_open_request_share`. | Label: "Share of cooking messages that leave the dish open (meal ideas, plans, 'what can I make')"; write-up: "{{row:open_request_share}} of cooking messages leave the dish open (meal ideas, plans; diet messages counted above at their own open share)". | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| diet_open_request_share | https://www.nber.org/papers/w34255 (Appendix A, p. 47) | verified (round 2) | "Quiero perder peso, ¿cómo empiezo?" among the Health, Fitness, Beauty or Self Care examples; the 0.7 is a judgment |
| backlash_adj | https://doi.org/10.1080/17524032.2022.2062019 (abstract via OpenAlex; Crossref confirms title, authors Carfora, Zeiske, van der Werff, Steg, Catellani, 2022) | verified | "197 volunteers participated in a one-month messaging intervention through a chatbot ... environmental only messages were even counterproductive in receivers with a relatively strong intrinsic motivation" |
| oz_per_meal | https://idph.illinois.gov/HealthWellness/ServingSizeMisconceptions_Protien.pdf | verified (round 2) | "3 Ounces Poultry or Meat"; the 5 oz for meat plus dairy and eggs is a stated judgment |
| implementation_adj | (judgment, source unchanged) | not re-fetched | text change only |

## Drivers
Top inputs (tornado): `chicken_vs_person` (shared slider), `share_reached` (judgment, anchored on the field's record), `@welfare_ranges.fish_vs_chicken` (shared), `answer_vs_intervention` (judgment, anchored on three named studies), `mobiliser_share` (shared); then `sads_per_meal_replaced`, `win_years_counted`, `daly_per_sad`, `missing_data_discount` (shared) and `plant_option_share` (judgment, TAC). What would most improve the model: a measured split of chat food and diet requests into named and open ones (a public chat log such as WildChat), and any study that counts meals changed by an assistant's suggestion.

Spread: the model's own ranges, shared figures at their best, span 2.7e-13 to 0.43; the summary says the result is mostly uncertainty.

Peers (audit only, never site text): ×0.0087 the cause median; the rows are reach per dollar and the adoption chance, as in rounds 1 and 2; the changes this round raise it by +55%, each piece checked against its own reasoning, none set toward a peer.

Sanity check of the page: 75% of draws at zero (closing, then no adoption) matches "most draws are zero" in the summary and write-up; the range's top (2.1e-5) is the adoption-and-large-reach case. Nothing else a donor would find odd.

Re-stamped (1 Dec 2026): round 3 low fixed: open_request_share label and write-up wording (cooking messages); values unchanged. Mechanical: headline unchanged, against d554fd11.
