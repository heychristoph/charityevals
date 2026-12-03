# Audit: ai-first-aid-think-and-do-tank-charityevals, round 4
Result: 0.03003 uov/$ = 0.5881 years of healthy life per 1,000 dollars (range 0.000–5.793, 20% of draws at or below zero, as audit-model prints them: the page's); cause median 0.3333 (×1.76). Verdict: pass.
Model-sha: 9801f4fbbd2aa6d24be5574eaabcaf1c3e0ae50f26174f378987b3476102b9c5
Rules: 0.7.1
Scope: an idea with no accounts: our AI-first, London version (UK aid) of the first sub-bullet of the Coefficient Giving incubation RFP's first bullet, "think and do tanks" that push for more cost-effective aid with practical, off-the-shelf proposals worked through each stage of the decision. The RFP page returns HTTP 403 to scripts; the idea's text was taken from inventory/ideas-2026-11.md lines 113-131 (which also record that the bullet's other sub-bullets are not modelled) and the write-up's quote. This round fully audits what changed after the steelman route audit (diffed against the round-3 model, sha a5900197…, kept in /home/user/wt-pr76): one new row, `ue_budget_wide_rules` (+5%, rules adopted for every new business case), added in `outcome_total`; explainers of `rule_gain_vs_cash`, `rule_gain_per_dollar` and `value_per_unit_year` now say the rules counted are development-programme rules valued as income; a `routes` list (11); summary and write-up updated. No value changed except the new row.
Preflight: pass (no blocking line). Output:
```
# ai-first-aid-think-and-do-tank-charityevals
medium shared-fact staff_fte_at_scale: "Staff once at full size (full-time equivalents)" = 4 is typed into ai-character-evaluator-charityevals too (team_size_at_scale): one figure belongs in a shared fact (facts/*.json, with its source and range) that both read; if they are different quantities, a waiver in src/engine/normalization-waivers.json, "shared-fact-pair": { "ai-character-evaluator-charityevals team_size_at_scale = ai-first-aid-think-and-do-tank-charityevals staff_fte_at_scale": "<why they differ>" }
low generated generated/distributions.json: ai-first-aid-think-and-do-tank-charityevals's simulation is out of date: run npx tsx scripts/summaries.ts
passes (no blocking problem)
```
Previous round: round 3 (rule income-wellbeing-anchor) passed with no high or medium; rounds 1-2 resolved theirs. Result moves 0.5614 → 0.5881 (+5%): the shares on the chain go from 1.05 to 1.10.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | units | `ue_budget_wide_rules` | The budget-wide rule is sized on one year's cohort of new business cases (about £500M of yearly spending in cash-benchmarkable sectors) as if that were the spending under the rule in every year counted. A rule on every new business case covers each new cohort as it starts, so the spending under it grows by about £500M a year while programmes run four to six years: about £1.5bn a year on average over five years counted, and the full £2.6bn (30% of £8.7bn) at steady state. The share is about three times too small. | Explainer: £8.7bn programme aid ÷ 4-6 years = £1.7bn of new business cases a year × 30% = £500M; one rule worth about $0.21M a year against about $0.5M for an adopted proposal's redirect, +10% if all rules were budget-wide, half: +5%. Cohorts 1-5 average 3 × £500M. Scratch: +15% in place of +5% gives 0.5881 → 0.6416. | Size the covered spending as the cohorts accumulate (about £1.5bn a year over the years counted, £0.5bn to £3bn), giving about +15% (0 to +45%) at half of rules budget-wide; or keep +5% and say the share counts only the first cohort, as a deliberate floor, which the site's best-guess rule doesn't allow. Update the route's and gap's sizes and the write-up's "about 5%". | +9% (still under a fifth: 0.15 / 1.20 = 12.5% of the result) |
| 2 | low | missing-route | `routes` (platform reforms) | Ruled out because it is "the separate benchmarking idea's subject"; another idea's existence doesn't make a route not this one's (each model counts its own effect, and if both ran they would share it). Conditions the UK attaches to its own Global Fund and Gavi pledges are UK aid decisions this group would work on. Small: the UK's share of the platforms' money is a few percent. | Route note; gap "Reforms of how the Global Fund, Gavi and the development banks spend their own money". | Make it `left-out` with its size (about +2%, the UK's pledge share × the platforms' reform value) and the note "if both ideas ran they would share it". | none |
| 3 | low | presentation | `routes` (leverage and funging) | `ruled-out` with `share: 0.0` and "taken to net to zero": that is a sized judgment (left-out at 0), not a mechanism that doesn't hold. | Route entry. | Mark it `left-out`, share about 0, "either way". | none |
| 4 | low | normalization | `staff_fte_at_scale` (preflight medium) | The shared-fact pair is with ai-character-evaluator-charityevals's `team_size_at_scale`, another organisation's team that is also 4; this round didn't change the row. | Preflight line above. | Add the waiver in src/engine/normalization-waivers.json: "different organisations' team sizes, each from its own plan". | none |
| 5 | low | presentation | generated data | Stale simulation (preflight low). | Preflight. | Run `npx tsx scripts/summaries.ts` at merge. | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `ue_budget_wide_rules` | none on the row (NAO 2025-26 cited in the explainer) | judgment, no direct anchor (said so) | Arithmetic: £500M × 1.26 $/£ × 0.000335 uov per dollar ≈ 211,000 uov a year per budget-wide rule; an average adopted proposal (70% redirects of £10M at 0.0728, 30% one-programme rules) ≈ 640,000; 0.3 × 211 / 640 = +10% if every rule were budget-wide; half: +5%. Matches the explainer. The cohort point is #1. |
| Idea | https://coefficientgiving.org/funds/effective-giving-and-careers/request-for-proposals-incubation/#program-team-ideas | unreachable (403) | Text from inventory/ideas-2026-11.md lines 113-131 and the write-up's quote. |

## Routes
My list, made from the RFP sub-bullet and the lenses before reading `routes`:

| Route (your list, made before reading the model's) | Quick estimate | In the model? | Status |
|---|---|---|---|
| The Foreign Office and ministers redirect aid to global health funds, cash and proven programmes | almost all the modelled value | branch | modelled |
| Rules on one programme (cash benchmarking, best buys, unit costs) | 0.3% of the modelled value | in the branch | modelled |
| Budget-wide rules on every new business case | +15% once cohorts accumulate | catch-all +5% | catch-all, sized low (#1) |
| Rules on health programmes (cost per life saved on health business cases) | +3% | left out | left-out |
| Other donors copy UK proposals; open data reused | +8% | catch-all | catch-all |
| Defend the aid budget or health lines from cuts | +4% | left out | left-out (not the idea) |
| UK pledge conditions on the Global Fund and Gavi | +2% | ruled out | should be left-out (#2) |
| Staff move into government posts | +1.5% | left out | left-out |
| Leverage of US matching money; funging by other donors | ~0 | ruled out | should be left-out at 0 (#3) |
| Version: Germany or the EU | no clear gain per dollar | ruled out | ruled out; reason holds |
| Harm: "more for less" eases cuts; AI error costs credibility | −3% | catch-all | catch-all |
| Harm: programmes defunded by a redirect | the origin's value subtracted in `redirect_gain_per_dollar` | modelled | modelled |

Counted once: the budget-wide rule money excludes programmes a redirect already moves, and the one-programme rules are the branch's, as the overlap note says; health-programme rules are left out, so nothing is valued both as income and as health. No steelman inflation: no existing value changed, and the builder halved the steelman audit's +10%.

Write-up and summary against the model: the summary and write-up match the model; the routes table's shares match `routes`; live tokens; no comparison with other charities.

Peers: ×1.76 of the cause median.

## Drivers
1. `shift_per_adoption_gbp` £10M (£2M–£40M), judgment (rounds 1-2).
2. `mobiliser_share` (shared slider).
3. `win_years_counted` (shared slider).
4. `p_success` 8% (2–20%), judgment (rounds 1-2).
5. `missing_data_discount` (shared slider).
`ue_budget_wide_rules` is not among the twelve largest swings. A record of how often a UK department applied a cross-cutting appraisal rule to all new business cases (the 2023 best-buys guidance, ICAI's reviews) would anchor the share of rules that are budget-wide.

Re-stamped (3 Dec 2026): Value-preserving lows of the passing round fixed (wording, citations, route notes); headline as the round printed it. Mechanical: headline unchanged, against HEAD.
