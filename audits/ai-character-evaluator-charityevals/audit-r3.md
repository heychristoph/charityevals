# Audit: ai-character-evaluator-charityevals, round 3
Result: 7.926e-6 daly/$ = 0.007926 years of healthy life per 1,000 dollars (range 0.000–0.321, 21% of draws at or below zero, as audit-model prints them: the page's; generated/distributions.json is out of date, so the range is audit-model's own run); cause median 1.468 (×0.0054). Verdict: pass.
Model-sha: f2341d825d809bc1d8161423837521bbbc9a49b97b1fd5f2885c958c96980ce2
Rules: 0.7.1
Scope: a scoped verification of the steelman route audit's changes (working tree against HEAD cbffbb50): a new `routes` list (15 entries), seven new or reworded `gaps` entries, `unmodelled_benefits_adj` {0, 0.1, 0.3} → {0.03, 0.2, 0.55} (other evaluators' reuse added at +10%, 3% to 25%), `speedup_harm_share` {−0.2, −0.05, 0} → {−0.3, −0.08, 0} (politicisation added at −3%, 0 to −10%), and the write-up's route table, version and ceiling paragraphs. Nothing else in the model changed (diff of the model without `routes`: only those two rows and `gaps`). The idea, budget (five years, ~$4.08M) and chain are as passed in round 2.
Preflight: pass (no blocking line). Two medium lines and four lows, none from this round's changes: `shared-fact` (team_size_at_scale 4 = ai-first-aid-think-and-do-tank's staff_fte_at_scale 4, a coincidence of two organisations' staff counts) and `peer-mention` (the write-up's unchanged "Neighbouring ideas" sentence naming the misleadingness idea, flagged by a check added after round 2); lows: the routes entry "Harm to liberty ..." has no share, the simulation is out of date, `ai_misuse_cost_share` ×29.6 at its high end (the owner rule's range, as round 2), and the write-up types "40%" for catastrophe_relevant_share. See L1–L3.
Previous round: round 2 had no high or medium (four lows, fixed and restamped 2 Dec 2026).

**What changed, checked.**
- *Result.* 0.007412 → 0.007926 (+6.9%), exactly (1 + 0.20 − 0.08 − 0.04) / (1 + 0.10 − 0.05 − 0.04) = 1.08 / 1.01 from `outcome_total`'s side-effect factor. Nothing else moved.
- *No inflation (principle 2).* Each raised share equals its stated quick estimate: reuse +0.10 (route note +10%, 3% to 25%) added to the old 0.10, and the bounds add up (0 + 0.03 = 0.03; 0.3 + 0.25 = 0.55); politicisation −0.03 (route note −3%, 0 to −10%) added to the old −0.05 (bounds −0.2 − 0.1 = −0.3). No existing parameter was raised; the gain added (+10%) and the harm added (−3%) are both unanchored judgments given the same treatment, and the harm list was searched as widely as the gains (four harm routes against eight good ones).
- *Reuse, counted once.* The developers' training is the modelled change; reuse counts only others' runs "for models this charity doesn't test" (explainer) and as a speed-up, because `power_counterfactual_adj` already assumes AICE and Free Systems reach agents within five years. My own quick estimate of the speed-up: a few models outside the six developers' (Mistral, Qwen, Kimi, GLM) or pre-deployment checkpoints run by UK AISI, a year earlier, against the charity's 15–25 models a year over its years counted: roughly 3%–15%, so 10% sits inside it. The route note's overlap wording ("or earlier than they would") could be read as crediting earlier runs on models the charity already tests, which would be the same change; the explainer's narrower reading is the one applied (L4).
- *Politicisation anchor.* Executive Order 14319, "Preventing Woke AI in the Federal Government", signed 23 July 2025 (Federal Register vol. 90 no. 142, 28 July 2025): verified. It anchors the mechanism, not the −3%, which the row says.
- *Routes against gaps.* Every catch-all and left-out route has its `gaps` entry with matching figures (+10%, +20%, +2%, +3%, −4%, −3%, +103%); the alumni route is left out with `pending` naming .claude/skills/build-cea/templates/proposals/2026-12-03-catastrophic-risk-staff-alumni.md, which exists, and the reason (METR, Redwood, Epoch, MIRI all set `fb_people` 0) is the impact-routes.md section 3 rule, so a route at 40% of the total is correctly left out rather than counted in one idea alone. The shares are consistent: sizes 0.37 + 0.62 + 1.03 + 0.10 + 0.20 + 0.10 + 0.02 + 0.03 + 0.05 + 0.04 + 0.03 = 2.59, and each share is its size over 2.59.
- *Write-up.* The route table matches `routes` (shares rounded); the version paragraph and ceiling paragraph hold (the catch-alls add 20% to a value already below a typical project's cut: ai_evidence_adj 0.4 × counterfactual 0.30). Side effects and "What isn't modelled" name reuse and politicisation. No result typed, no comparison with peers in the new text.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| L1 | low | presentation | write-up "Neighbouring ideas on this site" (unchanged) | Preflight's new `peer-mention` check flags "Misleadingness evaluations test whether models ...". It is a boundary statement, not a comparison of results, but the check asks for the model's own terms. | preflight medium line | Write "Whether models mislead on hard-to-check tasks (truth-seeking) is left out here; Coefficient Giving lists it as a separate initiative" and keep the secret-loyalties and lab-accountability boundaries in the same form. | 0 |
| L2 | low | structure | `team_size_at_scale` | Preflight's `shared-fact` medium: 4 FTE is also typed in ai-first-aid-think-and-do-tank. Different organisations' staff counts, not one figure. | preflight medium line | Add the `shared-fact-pair` waiver in src/engine/normalization-waivers.json: "two different organisations' staff at full size; equal by coincidence". | 0 |
| L3 | low | structure | routes "Harm to liberty from power concentration that kills few people" | No `share` (preflight low); the route is also signed "good" though it is the harm avoided, which is right, but unsized. | impact-routes.md section 5: share omitted only for a route ruled out as not this idea's | Give it a share with the reason it cannot be sized, e.g. 0 with the note "no shared figure; direction up", or move it to `ruled-out` naming the gap. | 0 |
| L4 | low | double-counting (wording) | routes "Other evaluators reuse ..." `overlap` | "only tests others run on models this charity doesn't test, or earlier than they would, count" can be read as also counting earlier runs on the six developers' models, which end in the same developer change already credited. | `unmodelled_benefits_adj` explainer says "only for models this charity doesn't test" | Reword the overlap to "only others' runs on models this charity doesn't test (other developers' or pre-deployment checkpoints), brought forward about a year", and put that one line of arithmetic in the note. | 0 |
| L5 | low | missing-route (list) | routes | Three candidates from my list are not named: users and buyers choosing models on published scores (part of the modelled "publishing results that incentivize developers"), published scenarios entering training data (part of the training-to-the-test harm), and the cheaper chat-only version (the Dictatorship Eval already covers it). None changes a size. | my list below | Add them as ruled-out lines naming the route that holds each. | 0 |
| L6 | low | presentation | write-up "How the model works" | Preflight low: "40%" typed for catastrophe_relevant_share. | preflight | Use {{row:catastrophe_relevant_share}}. | 0 |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| speedup_harm_share (politicisation) | https://www.govinfo.gov/content/pkg/FR-2025-07-28/html/2025-14217.htm (and whitehouse.gov presidential action, 23 July 2025) | verified | Executive Order 14319, "Preventing Woke AI in the Federal Government": federal procurement only of "neutral, nonpartisan" models. Anchors the mechanism; −3% is a judgment, as the row says. |
| unmodelled_benefits_adj (reuse) | none | judgment, no anchor (stated) | The row says "no anchor"; my own quick estimate (3%–15%) brackets 10%. |
| alumni route (GovAI 17%) | GovAI Annual Report 2025 | not fetched | In a left-out route only; moves nothing. To check with the template proposal. |
| Tailwind page | https://coefficientgiving.org/tailwind/initiatives/#ai-character-evaluator | unreachable (403, fetch.sh and WebFetch) | The source's reasons taken from the write-up's quotes and the inventory row, as instructed. |

## Routes
My list, made from the source's reasons (as quoted in the write-up and inventory/ideas-2026-11.md) and the lenses before reading `routes`, with quick estimates as a share of the modelled result:

| Route (my list) | Quick estimate | In the model? | Status |
|---|---|---|---|
| Developers train against the published evaluations ("results that incentivize developers to improve"): power concentration as agents | ~37% of modelled value | yes, modelled | modelled |
| Same, values under autonomy and reflection | ~62% of modelled value | yes, modelled | modelled |
| Other evaluators and AISIs adopt the evaluations ("widely adopted") | +3% to +15% (speed-up, other models only) | catch-all +10% | modelled in catch-all; size holds |
| Governments use them in systemic-risk testing or procurement | +20% if a measure existed; no measure | left-out | holds (no anchor for a chance) |
| Users, buyers and journalists react to published scores | inside the modelled uptake | not named | holds inside modelled route (L5) |
| Funders informed | ~+2% | left-out | holds |
| Staff who go on to other AI-safety jobs | large (+30% to +250% at this model's cut) | left-out, pending family proposal | holds (impact-routes.md section 3) |
| Information value (do agents help power grabs at all) | ~+3% | left-out | holds |
| Everyday character for users | ~+10% | catch-all | holds |
| Harm to liberty short of catastrophe (avoided) | unsized | left-out | holds; no share (L3) |
| Harm: training to the test, false reassurance, less controllable models | −5% | catch-all | holds |
| Harm: published scenarios as a playbook / in training data | −4% | catch-all | holds (training-data part unnamed, L5) |
| Harm: politicisation of values evaluations | −3% | catch-all | holds |
| Version: four traits (spec, truth-seeking too) | ~−20% per dollar | ruled out | holds (others' work) |
| Version: chat-only power evaluation | well below (Dictatorship Eval does it) | not named | holds (L5) |
| Version: values only | +25% per dollar but a different initiative | ruled out | holds |

No route missed at 10% or more; no route of a fifth or more in a catch-all; no change counted twice; no parameter raised past its quick estimate.

## Drivers
1. `ai_catastrophe_chance` (shared slider).
2. `ai_misuse_cost_share` (owner rule's ranged judgment {0, 0, 0.3}; ×29.6 at the high end).
3. `@catastrophe.ai_extinction_cut_per_million` and `ai_catastrophe_cut_per_million` (shared estimates).
4. `mobiliser_share`, `win_years_counted`, `missing_data_discount` (shared).
5. `eval_uptake_adj`, `values_counterfactual_adj`, `power_catastrophe_share` (anchored judgments). The new shares (`unmodelled_benefits_adj`, `speedup_harm_share`) are not top-10 drivers.

What would most improve the model is unchanged from round 2: a shared value for cutting AI-enabled power-concentration risk.

Re-stamped (3 Dec 2026): Value-preserving lows and route-note updates (staff-alumni sizes redone); headline unchanged. Mechanical: headline unchanged, against HEAD.

Re-stamped (3 Dec 2026): Merge of PR 76 (power-catastrophe share read from the shared fact) with PR 81 (routes); no value changes. Mechanical: headline unchanged, against b0e3d9ba.
