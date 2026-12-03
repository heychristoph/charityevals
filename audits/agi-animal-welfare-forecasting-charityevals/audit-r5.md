# Audit: agi-animal-welfare-forecasting-charityevals, round 5
Result: -1.180e-6 uov/$ = -2.312e-5 years of healthy life per 1,000 dollars (range -0.001450–0.001101, 48% of draws at or below zero, as audit-model prints them: the page's); cause median 1.676e-4 (×-0.138). Verdict: fix needed.
Model-sha: cf35dcf41025e538344de17ce601389bfbf1b7005250ed5d5c08a281385eee14
Rules: 0.7.1
Scope: a scoped verification (audit-cea "Rounds") of round 4's high and medium and the changes made for them, on the strongest model because they turned the sign and are the two top drivers. Changed: `new_money_side_effect` removed; new moved-money rows `outside_money_amount` ($150,000, 0 to $1M), `outside_new_money_share` (= `@meta.new_money_share`), `outside_prior_value`, `outside_dollar_value`, `outside_money_value`, and the reverse flow `ai_safety_shift_share` (0.2%, 0 to 1%), `ai_safety_dollar_value`, `ai_safety_shift_value`; `moved_value`'s formula; routes, gaps, summary, write-up. The headline moved 3.497e-5 → -2.312e-5. At the defaults, before the success step (units of value): animal spending changed +3.23 (with side effects, less the 0.2% moved out), reverse flow +13.68, outside money -19.43; net -2.52 × success 0.812 = -2.04.
Preflight: pass (run for this round, no blocking line). Lows: five simulation notes (a net of two large flows near zero: true, and the summary says so), one route without a `share` (round 4 finding 4, still open), generated files out of date.
Previous round (r4):
- 1 (high, outside money valued as a gain only): **resolved.** `outside_dollar_value` is normalization.md 2.8's net formula as written, `s × (new × V + (1 − new) × (V − V_before))`, with V the animal portfolio (`moved_dollar_value`), V_before the 2.8 prior for another cause (`@meta.prior_vs_cash × #givedirectly / #cause:global-health × #cause:catastrophic-risk` = 0.00178), `new` the shared 0.5 and `s` the mobiliser's share; it sits outside the `(1 + …)` side-effect multiplier, takes the missing-data and success steps, and the summary, routes, gaps and write-up give the new sign.
- 2 (medium, reverse flow not listed): **resolved.** Listed and modelled by 2.8's rule for money all shifted, `s × (V − V_before)` with V = `#cause:catastrophic-risk` (the destination's cause, 0.0600) and V_before the shared animal prior written out as `prior_dollar_value` is; the same evidence and missing-data steps as the rest of the spending changed.

Both flows, checked against 2.8 as written: the formulas match the doc's net and shifted rows term by term; every reference is read as a destination (`beneficiaries: "destinations"`), as 2.8 requires. Not double counted: the reverse flow is `informed_money × ai_safety_shift_share` and the animal part is multiplied by `(1 − ai_safety_shift_share)`; the outside money is from donors outside `movement_spending` (the explainer and the write-up say so), and the side-effect shares multiply only the animal part. The new findings are about the two amounts, not the rule.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | sensitivity | `outside_money_amount`, `ai_safety_shift_share` | New with round 4's fixes. The two top drivers of the tornado set the sign, and both are judgments "with no anchor". Each default sits next to its break-even. At 0.2% the result is zero at about $131,000 of outside money (default $150,000). At $150,000 it is zero at about 0.237% (default 0.2%). So the published sign rests on the second digit of two unanchored guesses. They are also not on one footing. The reverse flow is cut to "donors who set both budgets themselves", because large funders "set each cause's budget apart". The outside flow is not cut the same way, though its funders set budgets apart too. Anchors exist. (a) An AI-safety and longtermist funder already gives animal work $2–4M a year: the Survival and Flourishing Fund's Animal Welfare theme round, "particularly interested in the intersection of AI and animal welfare". The explainer's "the donors of the AI x Animals funds so far are mostly animal funders already" misses this. (b) For the reverse flow: the share of the informed money held by donors who fund both causes, times how often such donors move their top cause towards AI risk. The EA Survey's cause-change questions count this (2019: of those who changed their top cause, a majority moved toward long-term future and catastrophic risk; not fetched here, the forum refused the connection). | Scratch runs on copies: `outside_money_amount` 130,000 → +7.0e-7; 25,000 → +1.26e-4; 0 → +1.55e-4; `ai_safety_shift_share` 0.0024 → +2.0e-6. SFF 2026 round announcement (lesswrong.com/posts/LHrFPojhy9kKvuaiL, fetched): "We estimate that $2-4MM in funding will be distributed in association with this round"; "particularly interested in the intersection of AI and animal welfare". | Anchor both on one footing and state the arithmetic. (a) `outside_money_amount`: SFF's animal round, about $15M over the five years, times the share the charity's scenarios add or redirect (a judged 1% gives today's $150,000; say so), plus other outside funders if any are named. Apply the same "budgets set apart" test as the reverse flow: say how much of SFF's round size depends on grantees' scenarios rather than the founder's split across rounds. (b) `ai_safety_shift_share`: the share of the informed money from individual donors and small foundations that fund both causes (Stray Dog Institute's funding-source breakdown, already the source of `movement_spending`'s concentration), times a switching rate from the EA Survey's cause-change data, as a share of the spending changed. Keep both ranges at least as wide as now. In the summary, say the sign turns near the defaults (as the write-up's "a small difference between two large flows" already implies), not only "both rest on judgments with no anchor". | sign; the result moves from −2.3e-5 to +1.6e-4 over (a)'s range and to +4.8e-4 over (b)'s |
| 2 | low | presentation | routes "Harm: AI-safety and longtermist funders…" / write-up table | The table's shares (53% and 37%) are each flow's share of the gross magnitudes, while the write-up's "Rough share" column reads as a share of the total. Readers cannot tell a −19 flow from a +14 one. | routes vs moved_value components | Give the signed size beside the share ("−19 units of value", "+14"), as the notes already do. | none |
| 3 | low | structure | `ai_safety_dollar_value` | Writes the shared animal prior out by hand instead of reading the `prior_dollar_value` row. It is equal now, but would drift if the row changes. | formula | Use `mobiliser_share * (#cause:catastrophic-risk - prior_dollar_value)`. | none |
| 4 | low | presentation | routes "Path-dependent long-run decisions" | Round 4 finding 4 still open: no `share` (preflight). | preflight | Add the field or keep the "unsized, because" note in the form preflight reads. | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `outside_money_amount` (anchor proposed) | https://www.lesswrong.com/posts/LHrFPojhy9kKvuaiL/sff-2026-s-process-grant-round-application-announcement | verified (finding 1) | Animal Welfare theme round $2–4M, "particularly interested in the intersection of AI and animal welfare". |
| `outside_prior_value`, `ai_safety_dollar_value`, `outside_dollar_value` | docs/normalization.md 2.8 | read: match | Net and shifted formulas, the prior for another cause; destinations read live (`refValues`, beneficiaries "destinations"). |
| `ai_safety_shift_share` (anchor proposed) | https://forum.effectivealtruism.org/posts/8hExrLibTEgyzaDxW/ea-survey-2019-series-cause-prioritization | unreachable here (HTTP 429, mirror reset) | The search snippet: of respondents who changed cause, 54% moved toward the long-term future and catastrophic risk; the builder should fetch it. |

## Routes
Round 4's list was made from the source page and the lenses before reading `routes`; this round re-sizes it at the new result.

| Route (your list, made before reading the model's) | Quick estimate | In the model? | Status |
|---|---|---|---|
| Movement spending shifted to robust strategies | +3.2 uov before success | yes | modelled |
| AI-safety and longtermist funders give to animal work | −19.4 uov (half shifted from catastrophic risk) | yes | modelled, by 2.8 (finding 1: amount) |
| Animal funders move money to general AI-safety work | +13.7 uov at 0.2% | yes | modelled, by 2.8 (finding 1: share) |
| Scenarios read by labs and policymakers; responses prepared | ~+10% of the animal part | yes | catch-all, holds |
| Wild-animal funders informed | ~+4% of the animal part | yes | catch-all, holds |
| Careers into AI × animals work | ~+0.24 uov | yes | left-out, holds |
| Path-dependent decisions (space governance) | unsized | yes | left-out (finding 4) |
| Use after year five | excluded by I1 | yes | ruled out, holds |
| Harm: wrong-way shifts | inside `evidence_adj` | yes | ruled out as separate, holds |
| Harm: demoralising scenarios, leaders' time | ~−1% of the animal part | yes | catch-all, holds |
| Versions: tournament only; report for labs | smaller / counted elsewhere | yes | ruled out, holds |

The fixes did not inflate parameters: the outside amount is unchanged ($150,000), and its value now follows the shared rule. The reverse flow is new and small in dollars (about $2,500). The harm side got the same search: the outside flow is now the largest harm and is modelled.

## Drivers
1. `outside_money_amount` (judgment, no anchor: finding 1). 2. `ai_safety_shift_share` (judgment, no anchor: finding 1). 3. `share_changed` (judgment with named evidence). 4. `@meta.prior_vs_cash` (shared). 5. `ai_catastrophe_chance` (shared). Then `share_informed`, `$chicken_vs_person`, `@meta.new_money_share`, `evidence_adj`. Most would improve the model: anchoring the two cross-cause amounts on one footing (finding 1).

Peers (audit only): negative, so outside the cause's band. The gap is traced: the shared rule values an ordinary catastrophic-risk dollar about 70× an animal-welfare dollar and the catastrophic-risk portfolio about 2,300×, so small cross-cause amounts outweigh the movement's own shifted money.

Sanity check of the page: a donor sees a small negative figure with draws on both sides of zero (48% at or below). The summary says why: the money AI-safety funders give is half taken from a cause the site values far higher. It should also say the sign turns near the defaults (finding 1).

## Preflight output (`npx tsx scripts/preflight.ts agi-animal-welfare-forecasting-charityevals`, run 2026-12-03)
```
# agi-animal-welfare-forecasting-charityevals
low simulation outside_money_amount: alone at 0.00..1.00e+6 it moves the result ×-6.73 / ×44.8: a calendar year drawn, a remainder of large figures or a net near zero?
low simulation ai_safety_shift_share: alone at 0.00..0.0100 it moves the result ×6.44 / ×-20.8: a calendar year drawn, a remainder of large figures or a net near zero?
low simulation @meta.prior_vs_cash: alone at 0.00..3.00 it moves the result ×-7.00 / ×17.0: a calendar year drawn, a remainder of large figures or a net near zero?
low simulation share_changed: alone at 0.00500..0.0800 it moves the result ×6.04 / ×-19.2: a calendar year drawn, a remainder of large figures or a net near zero?
low simulation share_informed: alone at 0.0500..0.300 it moves the result ×4.92 / ×-9.09: a calendar year drawn, a remainder of large figures or a net near zero?
low routes routes "Path-dependent long-run decisions (space governance, animals in AI systems' values)": no share: give the route's share of the total from its quick estimate (.claude/skills/build-cea/references/impact-routes.md section 2)
low generated generated/distributions.json: agi-animal-welfare-forecasting-charityevals's simulation is out of date: run npx tsx scripts/summaries.ts
low generated generated/usage.json: out of date for @meta.new_money_share: run npx tsx scripts/summaries.ts
passes (no blocking problem)
```
