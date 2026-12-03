# Audit: agi-animal-welfare-forecasting-charityevals, round 8
Result: -5.736e-6 uov/$ = -1.123e-4 years of healthy life per 1,000 dollars (range -0.001550–8.868e-4, 55% of draws at or below zero, as audit-model prints them: the page's); cause median 1.676e-4 (×-0.67). Verdict: pass.
Model-sha: 090c7adadc843d40f2ad544af4993d148c28dfd7608a2961370bd3080c3ca92a
Rules: 0.7.1
Scope: a scoped verification (audit-cea "Rounds") of round 7's medium and the changes made for it, plus a check that the summary, write-up, routes and story match the model.

What changed:
- The story is split into the three flows and asks the inputs that set the sign.
- "Biggest uncertainties" gained a bullet on the money between causes.
- SFF's 2025 by-cause figures are cited in the explainers of `outside_share_from_scenarios` and `sff_animal_round_per_year`.

No value changed, and the headline is unchanged at −1.123e-4.

Preflight: pass (run for this round, no blocking line). Lows: five simulation notes (a net of large flows: true, and the summary says so), and generated files out of date. `npx tsx scripts/story.ts <id> --check`: "story holds".

Previous round (r7):
- 1 (medium, the story gave the movement's changed money the negative value of the SFF flow): **resolved.**
  - The sentence now names the $732 changed per $1,000 and the AI-safety funders' money drawn into animal work, "which the site counts as a loss".
  - The steps split `result` by each flow's share of the net:
    - the movement's money changed: +2.97e-5, positive as in the model;
    - plus the part moved to AI safety: +1.02e-4;
    - less the SFF money: −2.44e-4;
    - which sums to −1.123e-4.
  - The minus step's double negative evaluates correctly at the defaults, and `story.ts --check` holds at every value set.
  - The five questions are the outside share, dual funders, cause change, `share_changed` and `share_informed`. Those are five of the top six in the tornado; the sixth is the shared `@meta.prior_vs_cash`, which is not the builder's to ask.
- Lows 2–3: done.
  - "Biggest uncertainties" now names the three cross-cause judgments and where the sign turns (about half the outside share, or twice the reverse flow).
  - Both explainers cite the mirror's 2025 figures, which I checked in round 7: $34.2M in total, $29.4M of it AI, no animal line. They draw the right inference: a new round, sized by the founder, and later rounds possibly smaller.

Match check:
- The summary's "harm is about twice the gains" holds: 26.5 against 14.3 before the success step.
- The routes' signed sizes and shares (+3.2 at 7%, −27 at 65%, +11 at 27%) match the live values.
- The write-up's "Money between causes" matches the formulas (rule 2.8 for a grantmaker's money all shifted).

No new high, medium or low.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `outside_share_from_scenarios`, `sff_animal_round_per_year` (context) | https://ea.greaterwrong.com/posts/vhw6R5P52qJr6opou/sff-2025-funding-by-cause-area-usd34-million-to-ai-86-bio-7 | verified in round 7 | AI $29,395,475; bio $2,566,500; other catastrophic risk $161,000; Various $2,108,975; total $34.2M; no animal category. Quoted correctly. |

## Routes
Unchanged from round 7: the movement's shifted money +3.2 (7%), the SFF money −26.5 (65%), the reverse flow +11.1 (27%), and catch-alls of 1% or less. All have the right signs, and none is counted twice.

## Drivers
1. `outside_share_from_scenarios` (judgment). 2. `@meta.prior_vs_cash` (shared). 3. `share_changed` (judgment). 4. `dual_funder_share` (judgment). 5. `cause_change_share` (judgment). All are labelled, and the write-up names them as the main uncertainty.

Peers (audit only): negative, ×−0.67 the cause median. Traced, as in rounds 6–7, to the shared rule valuing a catastrophic-risk dollar far above an animal-welfare dollar. Round 6's note to the owner on rule 2.8 stands.

## Preflight output (`npx tsx scripts/preflight.ts agi-animal-welfare-forecasting-charityevals`, run 2026-12-03)
```
# agi-animal-welfare-forecasting-charityevals
low simulation outside_share_from_scenarios: alone at 0.00100..0.0500 it moves the result ×-0.954 / ×9.69: a calendar year drawn, a remainder of large figures or a net near zero?
low simulation @meta.prior_vs_cash: alone at 0.00..3.00 it moves the result ×-1.21 / ×5.42: a calendar year drawn, a remainder of large figures or a net near zero?
low simulation share_changed: alone at 0.00500..0.0800 it moves the result ×1.88 / ×-2.51: a calendar year drawn, a remainder of large figures or a net near zero?
low simulation sff_animal_round_per_year: alone at 1.00e+6..4.00e+6 it moves the result ×-0.448 / ×1.72: a calendar year drawn, a remainder of large figures or a net near zero?
low simulation cause_change_share: alone at 0.0200..0.300 it moves the result ×1.73 / ×-0.813: a calendar year drawn, a remainder of large figures or a net near zero?
low generated generated/distributions.json: agi-animal-welfare-forecasting-charityevals's simulation is out of date: run npx tsx scripts/summaries.ts
passes (no blocking problem)
```
