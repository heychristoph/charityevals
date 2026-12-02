# Audit: animal-clauses-ai-policy-charityevals, round 4
Result: −5.935 ced/$ = −0.000678 years of healthy life per 1,000 dollars (range −0.001730 – 0.000, 100% of draws at or below zero, as audit-model prints them: the page's); cause median 0.000220 (×−3.1). Verdict: pass.
Model-sha: 5c24ee24bda8560fe127e80b0551cede04bb35780a2c910e4dc8665d8cad06f0
Rules: 0.6.3
Scope: unchanged from rounds 1 to 3 (idea model; a new policy group in Germany asking that the authorities AI-screen the footage under the slaughterhouse camera duty passed 5 November 2026; budget $1.602M over five years). Scoped verification of round 3's one medium and of the builder's fix commit 2c2e7986 (model `summary`, write-up lead, first drivers bullet and audit-history paragraph). The commit changes text only: the result is unchanged (−0.0006776, as in rounds 2 and 3).
Preflight: pass (no blocking line; run 23:12, after the fix commit at 23:08). One low: generated/distributions.json out of date (open since round 1, a low).
Previous round:
- 1 (medium, the sign-turn text: slider range misstated, threshold tied to one animal weight, Animal-focused gain credited to the wrong setting): **resolved**. The summary, the write-up lead and the drivers bullet now carry round 3's wording, and each statement checks against assumptions/default.json and round 3's engine evaluation (the model's numbers are unchanged, so those evaluations still hold): (a) the text no longer says the slider stops at 1/1,400; it now says the studies behind the default reach at most 1/1,400, which is `chicken_vs_person.value.high` 0.00071429; (b) the threshold is stated on the product of the two weights, "about 4,000 times the defaults'" (round 3: product at the threshold about 4.4e-4 against the defaults' 1.14e-7, ×3,860); at the default value of a day, two-fifths of a person (0.387; "a person as about 2.6 chickens"); at the slider's top value of a day (`daly_per_sad` slider high 0.0274), "about a sixtieth" (0.0161 = 1/62); (c) the Animal-focused set is described by what drives its gain: "values a day of an animal's suffering about eleven times the default" (0.0122 / 0.0011416 = 10.7) "and a chicken at a third of a person" (`chicken_vs_person` 0.332 in the set); the write-up's "also counts more years of a won rule" is gone. The Rethink Priorities sentence ("about one and a half times", at the default value of a day) is kept and still right (round 3: 1.50). No new high or medium came in with the fix.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | write-up "What drives the result", first bullet ("at the highest value of a day, a chicken at about a sixtieth") | "The highest value of a day" means the slider's top (240 hours, `daly_per_sad` slider high 0.0274), not the top of the default's range (0.0027, about 24 hours), at which the threshold would be about a sixth of a person; a reader could take either. | assumptions/default.json `daly_per_sad`: `value.high` 0.0027, `slider.high` 0.0274; round 3's bisection: threshold 0.0161 at 0.0274. | Replace "at the highest value of a day" with "at the slider's highest value of a day (240 hours of healthy life)". | None (text). |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| Animal-focused value set (the text's claims) | assumptions/default.json (`animal-focused`) | verified | `chicken_vs_person` 0.332, `daly_per_sad` 0.0122 (10.7 × the default 0.0011416). |
| `chicken_vs_person` (the text's "at most 1/1,400") | assumptions/default.json | verified | `value.high` 0.00071429 = 1/1,400; the explainer says the studies range from 1,400 to 120,000. |
| `daly_per_sad` slider top (the text's "highest value of a day") | assumptions/default.json | verified | `slider.high` 0.0274 (240 hours); finding 1 on the wording. |

No external source changed in the fix commit, so none was re-fetched.

## Drivers
Unchanged from rounds 2 and 3 (the fix commit moved no number): 1. `$mobiliser_share` (shared), 2. `$win_years_counted` (shared), 3. `p_success` (judgment with a base rate), 4. `$missing_data_discount` (shared), 5. `@slaughter_cctv.ai_screening_cost_eur_per_plant_year` (shared judgment with a reference class). What would most improve the model is unchanged: any measurement of whether camera footage, screened or not, reduces breaches at slaughter, and a published price for screening slaughterhouse footage at a German plant's scale.

Re-stamped (2 Dec 2026), rule pain-weights-2026: 2026 SADs weight hurtful pain at 0.245 and annoying at 0.057 of disabling pain (AIM's v2 pain scaling), not the unsourced tenth and hundredth; judgments restated from their hours by pain level. Mechanical: headline -0.0006776 → -0.0006775 (+0.0083%), 17 rows changed, against the tree before the rule.
