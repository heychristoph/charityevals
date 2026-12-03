# Audit: agi-animal-welfare-forecasting-charityevals, round 7
Result: -5.736e-6 uov/$ = -1.123e-4 years of healthy life per 1,000 dollars (range -0.001550–8.868e-4, 55% of draws at or below zero, as audit-model prints them: the page's); cause median 1.676e-4 (×-0.67). Verdict: fix needed.
Model-sha: 2169a0c549f19a273a34e74e91fc89d3df18e4b3a225d14594fb53263e034555
Rules: 0.7.1
Scope: a scoped verification (audit-cea "Rounds") of round 6's high and medium and the changes made for them. It runs on the strongest model because the fix set the sign. What changed:
- `outside_dollar_value` is now `mobiliser_share * (moved_dollar_value - outside_prior_value)`.
- `outside_new_money_share` is removed. No reference to it remains in the model or the write-up.
- `dual_funder_share`, `cause_change_share` and `outside_share_from_scenarios` keep their values and ranges, relabelled as judgments with reasoning.
- The summary, routes and write-up were updated.

Flows at the defaults, in units of value before the success step (scratch runs), against round 6's figures:

| Flow | Round 7 | Round 6 |
|---|---|---|
| The movement's shifted money, with side effects | +3.24 | — |
| The reverse flow to AI safety | +11.08 | — |
| The outside money | −26.53 | about −13 |

Net −12.2, × 0.812 success = −9.92 = `outcome_total`.

Preflight: pass (run for this round, no blocking line). Lows: five simulation notes (a net of large flows: true, and the summary says so), and generated files out of date.

Previous round (r6):
- 1 (high, outside money valued half as new money): **resolved.** The formula is normalization.md 2.8's for "Money all shifted (a grantmaker's)", read word for word. `outside_prior_value` is the shared ordinary-charity prior for the cause it leaves (catastrophic risk). `moved_dollar_value` is the animal portfolio. The headline equals round 6's scratch result, −1.123e-4. The summary's claims check out:
  - "the harm is about twice the gains": 26.5 against 14.3, ×1.85;
  - "turns only at about half the outside share": at 0.54% the result is −1.3e-7, about zero;
  - "or twice the reverse flow": it needs +23.3 against +11.1, ×2.1.
- 2 (medium, three bare judgments): **resolved on the rule for judgments with no anchor.** Each is labelled a judgment with its reasoning:
  - `cause_change_share` now treats the EA Survey as context only, as round 6 asked.
  - `dual_funder_share` says Stray Dog Institute's report gives no breakdown by source. Verified below: the survey collects only total revenue and expenses.
  - `outside_share_from_scenarios` says SFF's 2025 round size could not be read.

  My own search found SFF's 2025 funding by cause (mirror reachable): AI $29.4M, bio $2.6M, other catastrophic risk $0.16M and "Various" $2.1M, with no animal line. Nothing there shows grantees moving a round's size, so the judgment stands. The summary names all three as what the sign rests on, as does "What drives the result". Leftovers are in findings 2 and 3.
- Lows 3–4 (drivers wording, signed sizes in routes): done. The routes now show +3.2 (7%), −27 (65%) and +11 (27%), matching the live values.

Shading check: none. Since the sign turned negative, no judgment moved: the outside share stays 1%, dual funders 3%, cause change 10%, and the SFF round $3M. The fix doubled the harm exactly as the rule says.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | presentation (story) | `story` | The story tells a different result from the model's. Its sentence is "$1,000 … would change how $732 of the animal movement's money is spent". The next step multiplies that by `result / (1000 * moved_per_dollar)`, captioned "years of healthy life per dollar changed, for the gain over where it would have gone". So the page says each dollar of the movement's spending changed does harm. In the model, that money's gain is positive (+3.2). The sign comes from SFF's money taken from catastrophic-risk work (−26.5), which the story never mentions. Its questions also skip the inputs that set the sign: `movement_spending`, `evidence_adj` and `organisation_success` are asked, while `outside_share_from_scenarios`, `dual_funder_share` and `cause_change_share`, three of the top five in the tornado, are not. docs/story.md: questions are "the 3–7 inputs that move the result most"; "where several channels add up … split the last total with + ops". New with the sign change. | Scratch runs: +3.24, +11.08 and −26.53 before the success step; `moved_per_dollar` 0.732. Tornado order: the outside share, `prior_vs_cash`, `share_changed`, dual funders, cause change. | Split the last total into three + ops, each a share of `result`: the movement's money changed (`informed_money_value * (1 - ai_safety_shift_share) * (1 + research_side_effects + wild_animal_funders_side_effect)`); the AI-safety funders' money moved to animal work (`outside_money_value`), "a harm: taken from catastrophic-risk work"; and the movement's money moved to AI safety (`ai_safety_shift_value`). Each is over their sum × `result`. Add to the sentence: "…and draw about **{1000 * outside_money_amount / cost_total\|$}** of AI-safety funders' money into animal work, which the site counts as a loss". Ask `outside_share_from_scenarios`, `dual_funder_share`, `cause_change_share`, `share_changed` and `share_informed`. | none (wording) |
| 2 | low | presentation | write-up "Biggest uncertainties" | The three cross-cause judgments that set the sign appear in the summary and "What drives the result", but not under "Biggest uncertainties", which lists only the money changed, the shift's direction and AGI-conditional value. | write-up | Add a bullet: "Which way the money between causes goes", naming the share of SFF's round the scenarios add, the donors who fund both causes and how often they change cause. Say that the sign turns at about half the first or twice the reverse flow. | none |
| 3 | low | source | `outside_share_from_scenarios` explainer | It says SFF's 2025 round size "could not be read here". The breakdown is reachable through the mirror, https://ea.greaterwrong.com/posts/vhw6R5P52qJr6opou/: $34.2M in total, of which AI $29.4M, bio $2.6M, other catastrophic risk $0.16M and "Various" $2.1M, with no animal line. A 2026 animal round of $2–4M is new at that scale. That supports the judgment that the founder sets round sizes and that later rounds may be smaller (the $1M low). | the mirror page (fetched) | Cite it in the explainer of `outside_share_from_scenarios` and `sff_animal_round_per_year`. | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `outside_dollar_value` | docs/normalization.md 2.8 (line 655) | read: applied as written | "Money all shifted (a grantmaker's) earns shifted_dollar_value = mobiliser_share × (moved_dollar_value − prior_dollar_value)". |
| `dual_funder_share` (the no-anchor claim) | https://straydoginstitute.org/state-of-the-movement-2024 and its full-report PDF | verified | The report's "Data Gathered" lists total revenue and total expenses only. It gives no breakdown by funding source, so the claim holds. |
| `outside_share_from_scenarios` (context) | https://ea.greaterwrong.com/posts/vhw6R5P52qJr6opou/sff-2025-funding-by-cause-area-usd34-million-to-ai-86-bio-7 | reachable (finding 3) | AI $29,395,475; bio $2,566,500; other catastrophic risk $161,000; Various $2,108,975; no animal category. |
| `sff_animal_round_per_year` | https://www.lesswrong.com/posts/LHrFPojhy9kKvuaiL/sff-2026-s-process-grant-round-application-announcement | verified in round 5 | "$2-4MM". |
| `toward_risk_share` | https://ea.greaterwrong.com/posts/8hExrLibTEgyzaDxW/ea-survey-2019-series-cause-prioritization | verified in round 6 | "a majority (54%) moved towards the Long Term Future". |

## Routes
Round 4's list was made from the source page and the lenses before reading `routes`. This round re-sizes it at the current result, in units of value before the success step.

| Route (your list, made before reading the model's) | Quick estimate | In the model? | Status |
|---|---|---|---|
| Movement spending shifted to robust strategies (with side effects) | +3.2 (7%) | yes | modelled |
| AI-safety funders give to animal work (SFF round), all shifted | −26.5 (65%) | yes | modelled; r6 finding 1 resolved |
| Dual donors move money to general AI-safety work | +11.1 (27%) | yes | modelled |
| Scenarios read by labs and policymakers | +10% of the animal part | yes | catch-all, holds |
| Wild-animal funders informed | +4% of the animal part | yes | catch-all, holds |
| Careers into AI × animals work | +10% of the animal part | yes | left-out, holds |
| Path-dependent decisions | unsized | yes | left-out, holds |
| Use after year five | excluded by I1 | yes | ruled out, holds |
| Harm: wrong-way shifts | inside `evidence_adj` | yes | ruled out as separate, holds |
| Harm: demoralising scenarios, leaders' time | ~−1% of the animal part | yes | catch-all, holds |
| Versions: tournament only; report for labs | smaller / counted elsewhere | yes | ruled out, holds |

Signs are right: the outside flow is a harm (money leaves a cause valued far above animal work), and the reverse flow is a gain. They are not double counted. The reverse flow's dollars are taken out of the animal part (`1 - ai_safety_shift_share`), and the outside money is SFF's round size, not shifts inside it. The shares are each flow's absolute size over the sum, so they add to about 100% with the catch-alls.

## Drivers
1. `outside_share_from_scenarios` (judgment, labelled; no reference class found). 2. `@meta.prior_vs_cash` (shared). 3. `share_changed` (judgment with named evidence). 4. `dual_funder_share` (judgment; the no-anchor claim verified). 5. `cause_change_share` (judgment; the survey as context only). Then `share_informed`, `sff_animal_round_per_year` (sourced), `$chicken_vs_person`, `$mobiliser_share`, `ai_catastrophe_chance` (shared). What would most improve the model: any record of a grantmaker resizing a cause round after a grantee's report.

Peers (audit only): negative, ×−0.67 the cause median. Traced, as in round 6: the shared rule values an ordinary catastrophic-risk dollar far above an animal-welfare dollar, so a $100,000 cross-cause flow outweighs $1.3M of the movement's shifted money. Owner's note from round 6 stands (2.8 values money leaving a cause at an ordinary charity of that cause).

Sanity check of the page: a donor sees a negative figure with 55% of draws at or below zero. The summary says why (the AI-safety money taken from a cause the site values higher) and where the sign turns. The story says otherwise (finding 1).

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
