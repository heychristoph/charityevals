# Audit: agi-animal-welfare-forecasting-charityevals, round 6
Result: 5.830e-7 uov/$ = 1.142e-5 years of healthy life per 1,000 dollars (range -7.096e-4–8.644e-4, 40% of draws at or below zero, as audit-model prints them: the page's); cause median 1.676e-4 (×0.068). Verdict: fix needed.
Model-sha: 8983088e0da362754a749eab76bc0f1702a243ec7ddbc447b4176c785cf737c9
Rules: 0.7.1
Scope: a scoped verification (audit-cea "Rounds") of round 5's medium and the changes made for it. It runs on the strongest model because the fixes set the sign and are the top drivers. What changed:
- `outside_money_amount` is now `sff_animal_round_per_year` ($3M; SFF's 2026 announcement) × `years_used_discounted` × `outside_share_from_scenarios` (1%, judged), about $100,000.
- `ai_safety_shift_share` is now `dual_funder_share` (3%, judged) × `cause_change_share` (10%, "anchored loosely" on the EA Survey) × `toward_risk_share` (54%, EA Survey 2019) = 0.16%.
- Routes, summary and write-up were updated to match.

The headline moved from −2.312e-5 to +1.142e-5. At the defaults, in healthy years per $1,000 after every step (scratch runs zeroing each flow): the movement's own shifted money with side effects is +2.98e-5, the reverse flow +1.02e-4, the outside money −1.20e-4.
Preflight: pass (run for this round, no blocking line). Lows: five simulation notes (a net of large flows near zero: true, and the summary says so), generated files out of date.
Previous round (r5):
- 1 (medium, the two cross-cause amounts unanchored, on different footings): **partly resolved.**
  - Resolved: both flows now face the same "budgets set apart" test. The SFF round size is verified (below). `toward_risk_share` is verified. The summary says the sign turns within about a tenth of either default, which checks out: the outside flow breaks even at ×1.10 and the reverse flow at ×0.88.
  - Not resolved: two of the four new factors are still bare judgments, and a third rests on a proxy that measures something else (finding 2).
  - New with the fix: the outside money is described as taken from SFF's AI-safety rounds, yet half of it is valued as new money (finding 1, which reverses the sign).
- Lows 2–4 (signed sizes in the table, `ai_safety_dollar_value` writing the prior out, path-dependent route `share`): 2 and 4 done; 3 kept, with a reason that holds (INV-12 allows only the shared rows to read `prior_dollar_value` in a sum).

The owner asked whether each link is a best guess with an anchor, and whether the two flows' signs are right.
- **Signs:** right. A scenario report on AGI and animals plausibly draws AI-safety money toward AI × animals work. It also plausibly moves a few dual donors toward AI safety: the EA Survey reports that among those who started in animal welfare, "Reducing risks from AI is the most common top priority today".
- **Values:** both flows follow 2.8 as written. The destination of the reverse flow is the catastrophic-risk portfolio. The source of the outside money is valued as an ordinary catastrophic-risk charity. That asymmetry is the rule (2.8: before is "an ordinary charity of that cause"), so it is a note for the owner, not a finding. It is also why 0.16% of the shifted money cancels a flow 50 times its size in dollars: the reverse flow's dollar (about $2,100 of it) is worth about 66 times the outside flow's net loss per dollar (about $100,000 of it). Of that factor, 33× is the portfolio against an ordinary charity, and 2× is the half counted as new.
- **The links:** finding 1 is a misapplied shared rule. Finding 2 is a set of bare or mismatched judgments.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | high | normalization | `outside_new_money_share` (in `outside_dollar_value`) | New with round 5's fix. The outside money is now defined as money the scenarios move to SFF's animal round "from SFF's AI-safety rounds" (row label). Its explainer adds that "SFF's founder sets each round's size across causes". That is a grantmaker's money shifted between causes. Normalization.md 2.8 says "Money all shifted (a grantmaker's) earns `shifted_dollar_value = mobiliser_share × (moved_dollar_value − prior_dollar_value)`". The model instead reads the shared new-money share (50%), meant for donors' gifts, and counts half the flow at the full value of animal work. The write-up says both things in one sentence: "the scenarios add … from SFF's other rounds … The shared share of it that is new money, 50%". The sign turns on this. With the rule as written, the harm doubles (−1.20e-4 → −2.44e-4) and the result is clearly negative. | normalization.md 2.8; `outside_share_from_scenarios` label and explainer; write-up "Money between causes". Scratch copy with `outside_new_money_share` = 0: 1.142e-5 → −1.123e-4, 55% of draws at or below zero. | Value the flow as money all shifted: `outside_dollar_value = mobiliser_share * (moved_dollar_value - outside_prior_value)`, dropping `outside_new_money_share`. Or keep the net formula with a sourced new share, for instance if SFF's total giving rose with its animal round; nothing found says so. Update the summary ("half taken from their own cause" becomes "taken from their own cause"), the routes' signed sizes and shares, the write-up's table and "How this model was checked". Also say that the flows no longer nearly cancel: the harm is about twice the gains, and the sign turns only at about half the outside share (0.54%) or twice the reverse flow. | sign: 1.142e-5 → −1.123e-4 |
| 2 | medium | sensitivity | `outside_share_from_scenarios`, `dual_funder_share`, `cause_change_share` | Round 5's finding 1, partly open. These are the 1st, 4th and 5th inputs of the tornado, and they set the sign. (a) `outside_share_from_scenarios` (1%) has no reference class. (b) `dual_funder_share` (3%) is bare, though round 5's fix named a source for it: Stray Dog Institute's funding-source breakdown, already cited for the movement's concentration. (c) `cause_change_share` (10%) is "anchored loosely" on a statistic that measures something else. The EA Survey's 42% who "changed their cause area focus since they joined" is a background yearly rate of people changing their top priority. It is not the share of the spending changes a scenario report causes that go to another cause. The survey also gives little time signal: changers had been in EA 3.6 years on average, against 3.2 for non-changers. The tenth matches the yearly rate only by construction. | Tornado: outside share 0.1%–5% → +1.20e-4 to −4.69e-4; dual funders 1%–10% → −5.6e-5 to +2.49e-4; cause change 2%–30% → −7.0e-5 to +2.15e-4. EA Survey 2019 (fetched through ea.greaterwrong.com): "42% of EAs have changed their cause area focus since they joined the movement"; "a majority (54%) moved towards the Long Term Future"; "Those who changed cause had been in EA on average 3.6 years"; the Forum itself returned HTTP 429. | (b) Build `dual_funder_share` from Stray Dog Institute's breakdown of farmed-animal funding by source: the share from individual donors and small foundations, times the share of those known to also fund AI safety (the Navigation Fund and others named in SFF's or Navigation's grant lists). (c) Relabel the 10% a judgment, with the survey as context only. Better, anchor it on the share of a funder's strategy changes that cross causes: for instance, how much of Coefficient Giving's or Navigation's farmed-animal reallocations went to other causes in a reported year. (a) Say how SFF's animal round size has moved between 2025 and 2026, and what reasons SFF gives. That is the only reference for how far grantees' work moves a round's size. Keep the ranges at least as wide as now. In the summary, say the result is a difference of flows whose sign rests on these judgments. | sign, over each range (above) |
| 3 | low | presentation | write-up "What drives the result" | "(both judgments with no anchor)" contradicts the same write-up's "both are now anchored loosely" in "How this model was checked", and the summary. | write-up lines on drivers and checks | After finding 2, say which factor is sourced (SFF's round size, the 54%) and which are judged. | none |
| 4 | low | presentation | routes, write-up table | The signed sizes (−13 and +11 units of value) and the shares (47%, 40%) will change with finding 1. | routes | Refresh them from the live values after the fix. | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `sff_animal_round_per_year` | https://www.lesswrong.com/posts/LHrFPojhy9kKvuaiL/sff-2026-s-process-grant-round-application-announcement | verified in round 5 | "$2-4MM"; "particularly interested in the intersection of AI and animal welfare". The $1M low is a judgment (later rounds smaller). |
| `toward_risk_share` | https://ea.greaterwrong.com/posts/8hExrLibTEgyzaDxW/ea-survey-2019-series-cause-prioritization | verified (mirror; the Forum returned 429) | "a majority (54%) moved towards the Long Term Future/Catastrophic and Existential Risk Reduction" (of those who changed cause). |
| `cause_change_share` (context) | same | verified, mismatched (finding 2) | "42% of EAs have changed their cause area focus since they joined"; changers 3.6 years in EA, non-changers 3.2. |
| `outside_dollar_value` | docs/normalization.md 2.8 | read: misapplied (finding 1) | "Money all shifted (a grantmaker's) earns shifted_dollar_value". |
| `dual_funder_share`, `outside_share_from_scenarios` | (judgments) | — | Bare (finding 2). |

## Routes
Round 4's list was made from the source page and the lenses before reading `routes`; this round re-sizes it at the current result, in healthy years per $1,000 after every step.

| Route (your list, made before reading the model's) | Quick estimate | In the model? | Status |
|---|---|---|---|
| Movement spending shifted to robust strategies (with side effects) | +2.98e-5 | yes | modelled |
| AI-safety funders give to animal work (SFF round) | −1.20e-4 now; −2.44e-4 as money all shifted | yes | modelled; finding 1 |
| Dual donors move money to general AI-safety work | +1.02e-4 at 0.16% | yes | modelled; finding 2 |
| Scenarios read by labs and policymakers | ~+10% of the animal part | yes | catch-all, holds |
| Wild-animal funders informed | ~+4% of the animal part | yes | catch-all, holds |
| Careers into AI × animals work | ~+10% of the animal part | yes | left-out, holds |
| Path-dependent decisions | unsized | yes | left-out, holds |
| Use after year five | excluded by I1 | yes | ruled out, holds |
| Harm: wrong-way shifts | inside `evidence_adj` | yes | ruled out as separate, holds |
| Harm: demoralising scenarios, leaders' time | ~−1% of the animal part | yes | catch-all, holds |
| Versions: tournament only; report for labs | smaller / counted elsewhere | yes | ruled out, holds |

**Did the fix inflate?** Not by raising a parameter. The outside amount fell from $150,000 to about $100,000, and the reverse share from 0.2% to 0.16%. But the sign turned positive only because the outside money, now defined as shifted from SFF's AI-safety rounds, kept the 50% new-money share (finding 1). The two flows are not double counted: the reverse flow is the dual donors' share of `informed_money`, taken out of the animal part. SFF's money inside its round, moved among animal grantees, is in the spending changed, and only what is added to the round's size is in the outside flow. The harms got the same search: the outside flow is the largest term and is modelled.

## Drivers
1. `outside_share_from_scenarios` (judgment, no reference class: finding 2). 2. `share_changed` (judgment with named evidence). 3. `@meta.prior_vs_cash` (shared). 4. `dual_funder_share` (judgment, bare: finding 2). 5. `cause_change_share` (judgment, mismatched proxy: finding 2). Then `share_informed`, `$chicken_vs_person`, `ai_catastrophe_chance` (shared), `evidence_adj`, `sff_animal_round_per_year` (sourced). What would most improve the model: the money-all-shifted rule (finding 1), and a sourced dual-funder share (finding 2).

Peers (audit only): ×0.068 the cause median now, under a tenth; negative after finding 1. The gap is traced: the shared rule values the catastrophic-risk portfolio about 2,300× an animal-welfare dollar and an ordinary catastrophic-risk dollar about 70×. Small cross-cause amounts therefore outweigh the movement's own shifted money.

Note for the owner (not a finding): 2.8 values money leaving a cause at an ordinary charity of that cause. Money entering a cause with no named recipient is valued at the cause's ranked portfolio. For a sophisticated funder like SFF, whose AI-safety grants are among those that define that portfolio, this asymmetry favours the reverse flow by about 33× per dollar. A rule for "a named grantmaker's own counterfactual" would settle it.

Sanity check of the page: a donor sees a small positive figure with 40% of draws at or below zero, which the summary explains. After finding 1 it is negative, with about 55% of draws at or below zero. The summary must then say why: the money an AI-safety funder moves to animal work is taken from a cause the site values far higher.

## Preflight output (`npx tsx scripts/preflight.ts agi-animal-welfare-forecasting-charityevals`, run 2026-12-03)
```
# agi-animal-welfare-forecasting-charityevals
low simulation outside_share_from_scenarios: alone at 0.00100..0.0500 it moves the result ×10.5 / ×-41.1: a calendar year drawn, a remainder of large figures or a net near zero?
low simulation @meta.prior_vs_cash: alone at 0.00..3.00 it moves the result ×11.9 / ×-20.8: a calendar year drawn, a remainder of large figures or a net near zero?
low simulation share_changed: alone at 0.00500..0.0800 it moves the result ×-7.65 / ×35.6: a calendar year drawn, a remainder of large figures or a net near zero?
low simulation cause_change_share: alone at 0.0200..0.300 it moves the result ×-6.14 / ×18.8: a calendar year drawn, a remainder of large figures or a net near zero?
low simulation share_informed: alone at 0.0500..0.300 it moves the result ×-5.72 / ×18.3: a calendar year drawn, a remainder of large figures or a net near zero?
low generated generated/distributions.json: agi-animal-welfare-forecasting-charityevals's simulation is out of date: run npx tsx scripts/summaries.ts
low generated generated/usage.json: out of date for @meta.new_money_share: run npx tsx scripts/summaries.ts
passes (no blocking problem)
```
