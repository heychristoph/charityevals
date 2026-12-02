# Audit: government-ai-watchdog-charityevals, round 2
Result: 2.819e-6 daly/$ = 0.002819 years of healthy life per 1,000 dollars (range 0.000–0.02739, 19% of draws at or below zero, as audit-model prints them: the page's); cause median 1.385 (×0.0020). Verdict: pass.
Model-sha: 4923cf6c395d45a3bdcf75f96ba03b3bcfaab2f1f9cab66a55e740fd909cec06
Rules: 0.6.1
Scope: a scoped verification round (audit-cea "Rounds") of round 1's three mediums against the fix commit 0ddf2620 (`git log -p 7bdea6fe..HEAD`), plus anything those fixes broke, including the re-stamp of ai-character-evaluator-charityevals, which now reads the new shared fact. Round 1 had no high. The model is the same idea model: a US watchdog of frontier AI in the military, intelligence agencies and the executive, a dollar of a five-year budget of $4.77M. Lows from round 1 are the builder's and are not re-opened.
Preflight: pass. Its one low line says generated/distributions.json is out of date (run `npx tsx scripts/summaries.ts`). Preflight of ai-character-evaluator-charityevals passes too. It shows two medium lines that this round's changes did not cause, because neither the ai-first-aid model nor ai-character's write-up was touched: a `team_size_at_scale` pair with ai-first-aid-think-and-do-tank-charityevals, and a peer mention in its write-up. It also shows three lows, among them the write-up typing "20%" for `power_catastrophe_share`. `npm run check` passes.
Previous round: M1 resolved; M2 resolved; M3 resolved.

## Previous round

| # | R1 finding | Status | Check |
|---|---|---|---|
| 1 (medium) | Named existing work missed the closest substitutes (I8) | resolved | `ai_counterfactual_adj` = {0.2, 0.4, 0.65}, as asked. The explainer names (6) the Revolving Door Project's federal AI deployment tracker, (7) Tech Inquiry, (8) Public Citizen's GSA request on Grok and (9) The Intercept's records lawsuit for the CDAO contracts. It says these cover "much of the register's contract and model layer" and that none "systematically tracks who can steer the systems or what logging binds them". The low end is "the Revolving Door Project or Tech Inquiry extends its work to steering and logging". The source is now the Revolving Door Project tracker (verified in round 1), and the note carries the Brennan, Tech Inquiry, Intercept and Public Citizen links. The write-up's "Who already works on it" lists the same four, with links, and drops "None keeps a register". The inventory row's "Existing work netted out" matches. |
| 2 (medium) | Credit share cut the same parties as the counterfactual | resolved | `ai_attribution_share_shared` = {0.5, 0.7, 0.9}. The explainer asks one question: "of the resources behind the charity's own disclosures, what share is its own?" It counts as co-producers only reporters who carry its findings, pro bono counsel on its suits and sources inside agencies and companies. It says that groups obtaining the same records on their own "are not here: what they would do anyway is taken out once, in ai_counterfactual_adj". Adopters stay in the mobiliser's share. No party is now cut twice. |
| 3 (medium) | Same concept judged separately in two idea models | resolved | The new shared fact `catastrophe.ai_power_grab_catastrophe_share` is a ranged judgment (0.05 / 0.2 / 0.45, domain share). Its source has a title, URL, retrieval date and note. It has three numbered anchors: Clarke, Carlier and Schuett (checked: the median answers put 10–12.5% on each named scenario, so war and misuse together are a fifth to a quarter); Davidson, Finnveden and Hadshar (page reachable); and the Dictatorship Eval (page reachable). Its explainer says that a model whose work is nearer armed force adds its own step and never a second value. This meets I7 and section 2.7. Both models now read it through `power_catastrophe_share` (`formula: "@catastrophe.ai_power_grab_catastrophe_share"`); grep finds no other model typing the concept. The force argument is now a separate ranged judgment, `force_systems_uplift` {1, 1.25, 2}, anchored on Davidson et al. (autonomous military AI) and Torges, and multiplied in `catastrophe_relevant_share`. 0.2 × 1.25 keeps the old 0.25. The high end chosen was 0.45, not the 0.5 round 1 suggested. That keeps ai-character's range unchanged and stays within the anchors. |

**ai-character-evaluator-charityevals after the re-stamp.** Its `power_catastrophe_share` reads the fact at the same value and range as the judgment it replaced (0.05 / 0.2 / 0.45). The anchors moved into the fact, and the explainer kept them. audits/ai-character-evaluator-charityevals/audit-r2.md is still a pass. Its Model-sha (c2212626…) equals `scripts/audit-receipt.ts`'s current fingerprint. Its re-stamp note reads "headline unchanged, against ead48604", and its Rules line (0.5.11) is a released version. In `npx vitest run src/engine/audit-receipts.test.ts`, its receipt test passes. The only failure was this model's, on round 1's "fix needed", which this round replaces.

**Reconciliation.** 0.003021 × (M1) 0.4/0.5 × (M2) 0.7/0.6 × (M3) 0.2·1.25/0.25 = 0.002820. The lows move nothing on the result's path, and the model's own compute is 0.002819. The write-up's "lowered the result about 7%" is right (−6.7%).

**Nothing the fixes broke.** `force_systems_uplift` is a ranged judgment with domain positive. Its low end of 1 means "force changes nothing", and at the highs the product stays below 1 (0.45 × 2 = 0.9). It sits in the tornado (0.0023–0.0045), not among the top five drivers. The second budget anchor checks on ProPublica: the Surveillance Technology Oversight Project's Form 990 expenses are $16,927, $254,188, $500,371, $773,275 and $876,761 for 2019–2023, averaging about $600,000 in years two to five. The story question, the write-up's "Which part counts", and the explainers of `catastrophe_relevant_share` and `watchdog_uptake_adj` (now "early 2026", Nextgov) are consistent with the rows.

## Findings (this round)

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| L1 | low | presentation | write-up ¶1 | One owner mention is left: "the owner's archived copy could not be fetched here". The model's source titles now say "an archived copy". | writeups/government-ai-watchdog-charityevals.md line 7 | Write "an archived copy could not be fetched here". | 0 |
| L2 | low | presentation | write-up "How this model was checked"; inventory row | "Round 2, a scoped verification, is pending" and "(audit round 2 pending)" go stale with this round. | write-up, inventory/ideas-2026-11.md | Say that round 2 passed. | 0 |
| L3 | low | presentation | generated/distributions.json | The stored simulation is out of date (preflight). | preflight low line | Run `npx tsx scripts/summaries.ts` before merge. | 0 |

Carried from round 1 (lows, the builder's, not re-opened): #9 is a note only. The builder's report lists ai-character's write-up typing "20%" for its round history (the preflight prose low). Both preflight mediums on ai-character-evaluator came before this change, so they are out of this round's scope but due in that model's next round: the `team_size_at_scale` = ai-first-aid `staff_fte_at_scale` shared-fact pair (a shared fact or a waiver), and its write-up naming the Misleadingness evaluations idea.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `@catastrophe.ai_power_grab_catastrophe_share` | https://www.lesswrong.com/posts/WiXePTj7KeEycbiwK/survey-on-ai-existential-risk-scenarios | verified | Each of the five named scenarios takes 10–12.5% on the medians, and "other" takes 20%. War plus misuse is a fifth to a quarter. |
| `@catastrophe.ai_power_grab_catastrophe_share` (source URL), `force_systems_uplift` | https://www.forethought.org/research/ai-enabled-coups-how-a-small-group-could-use-ai-to-seize-power | reachable | A qualitative anchor; no number is taken from it. |
| `@catastrophe.ai_power_grab_catastrophe_share` | https://freesystems.substack.com/p/the-dictatorship-eval | reachable | The kinds of scenario were checked in ai-character round 2. |
| `outside_costs_at_scale`, `team_size_at_scale` | https://projects.propublica.org/nonprofits/organizations/833646415 | verified | The figures match the source title. |
| `ai_counterfactual_adj` | https://therevolvingdoorproject.org/?p=160485 | verified (round 1) | |

## Drivers
1. `ai_catastrophe_chance` (the shared slider): 0.00021–0.028.
2. `@catastrophe.ai_extinction_cut_per_million` (shared): 0.00082–0.023.
3. `mobiliser_share` (shared): 0.00047–0.0094.
4. `win_years_counted` (shared): 0.00061–0.0086.
5. `watchdog_uptake_adj` (this model's judgment): 0.00060–0.0081. The shared power-grab share follows (0.00070–0.0063), then `force_systems_uplift` (0.0023–0.0045).

What would most improve the model is unchanged from round 1: a measured case of a disclosure about security-agency AI that changed how a system is governed, to anchor `watchdog_uptake_adj`.
