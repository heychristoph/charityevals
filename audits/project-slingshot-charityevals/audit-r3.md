# Audit: project-slingshot-charityevals, round 3
Result: 0.2037 ced/$ = 0.0005404 years of healthy life per 1,000 dollars (range 0.000–0.004755, 20% of draws at or below zero, as audit-model prints them: the page's); cause median 0.001173 (×0.46). Verdict: pass.
Model-sha: bf908da340252be152c19290fdf436fa6a2016a6023eacb32ca6e24756884f5b
Rules: 0.8.1
Scope: unchanged from rounds 1 and 2. This is an idea-stage model (`theoretical`) of Slingshot's 2026–2030 plan: London drumbeats, then US cities from 2027. Round 3 is a scoped verification (skill "Rounds"). It covers one uncommitted change made after a code review: the form of `diet_people_reached`, its explainer, the diet route's quick-estimate note and the write-up's Diet bullet (`git diff HEAD -- models writeups`). It also checks what depends on the old form.
Preflight: pass. Its one low is the stale generated/distributions.json, the known regeneration note. The preflight output is newer than the model file. audit-model reports 0 findings. `scripts/check.ts` prints "all models valid".
Previous round: round 2 had no open high or medium. Its one low has been made: the route "Other countries copy the UK ban on CO2 stunning of pigs" now has `sign: "harm"`.

## The change

**The fix is right.**
- `diet_new_reach_share` is defined by its label as "People newly reached per first-year budget later on, against the first year". The old form, `diet_aware_adults_year1 * campaign_budget_multiple * diet_new_reach_share`, also cut the first year's measured audience by that share. The first year then counted only 60% of the 6 million people the survey measured.
- The new form is `diet_aware_adults_year1 * (1 + (campaign_budget_multiple - 1) * diet_new_reach_share) * scale_share_if_running`. It counts:
  - the first year's audience once;
  - plus the share for each later first-year budget.
- `campaign_budget_multiple` is `total_expenses / budget_year_1`, with `total_expenses = budget_year_1 + (years_counted - 1) * later_year_budget`. So `campaign_budget_multiple - 1` is exactly the later years' spending in first-year budgets (5.12 at the defaults). Both are in the same dollars and include overheads.
- At the defaults: 6.0 million × (1 + 5.124 × 0.6) × 0.6967 = 17.03 million people. The old form gave 15.36 million (+10.9%).
- The result moves from 0.0005019 to 0.0005404 (+7.7%). Only the diet branch's animals, climate and health move, each by +10.9%. The broiler, pig and ban-cost branches are unchanged.

**What reads the row.**
- Only `diet_meals_replaced` and the story read `diet_people_reached`. The story's "people aware of its campaigns" steps are computed from it.
- `campaign_budget_multiple` and `diet_new_reach_share` are read nowhere else.
- `scale_share_if_running` still applies to the whole reach, including the measured first year, as I4 sets for a direct idea. That is not a finding.

**Texts.**
- The row's explainer matches the new formula.
- The diet route's note now says "about 17 million". That matches 17.03 million.
- The write-up's Diet bullet describes the new form, and every figure in it is a placeholder.
- No other text describes the old product: I searched for "budget", "newly", "first-year" and "million people".
- The ceiling's "a few thousandths of one per cent" of UK animal-product meals still holds: 8.5 million meals against about 3×10^11.
- "About a third of the total" (diet), "about a quarter" (broilers) and "about a tenth" (health) still hold.
- The summary and write-up order "chickens … and meals" ("Most of that is …"). It doesn't rank the two, so it still reads true.
- `scripts/beneficiary-countries.ts`'s shares for this model (GBR 0.58, USA 0.24, world 0.18) move under one point.
- Neither the summary nor the write-up compares with peers or a median.

New with this change: no high or medium.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | `routes[]` shares; write-up route table | The rough shares of the four modelled diet and broiler routes were computed under the old form. The diet branch's share is now larger and the broilers' smaller. | Shares of the gross good at the defaults (branch value before side effects, plus climate, health and the catch-alls): broilers 0.254 → 0.236; diet animals 0.330 → 0.341; climate 0.171 → 0.177; health 0.110 → 0.113. The catch-alls stay at 0.133. The table has 25% / 32% / 17% / 11%. | Set `share` to 0.24 (broilers), 0.34 (diet), 0.18 (climate) and 0.11 (health) in `routes`. Use 24%, 34%, 18% and 11% in the write-up's route table. | none |
| 2 | low | presentation | `routes[]` "The meals not eaten cut greenhouse gases", `note` | The note says "about 2,000 tonnes". `tco2e_total` is now 2,512, up from 2,265. | audit's scratch run of the current model and of HEAD. | Write "about 2,500 tonnes". The note's "about a sixth of the total" still holds (0.177). | none |
| 3 | low | presentation | `diet_new_reach_share`, explainer | The parenthesis "(the awareness counted above came after one drumbeat of three in the first year)" gives a reason that later drumbeats reach the same people. Under the new form, the first year's other two drumbeats are inside the first year's 6 million and take no share. The text reads as if they were among the "later" reach. | The formula applies the share to `campaign_budget_multiple - 1` only, which is years two to five. | Reword: "Later years' drumbeats reach many of the same Londoners again (the 6 million, measured after the first of the first year's three drumbeats, stands for the whole first year)". The rest stays. | none |
| 4 | low | presentation | write-up, "How this model was checked" | It records rounds 1 and 2 only, not the code review's correction or this round. | Write-up lines 101–107. | Add: "A code review then found that the share of later reach that is new was also applied to the first year's measured audience; the first year now counts once (+8%), and round 3 confirmed the fix and passed." | none |

## Routes
This is a scoped round, so I didn't rebuild the route list. The change moves only the size of the three diet routes, which are already modelled: the animals, the climate and the eaters' health. No route was added, dropped or merged. The counting-once structure is unchanged: one count of meals feeds the three units, and the broilers and the diet count different animals. The new shares are in finding 1.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| diet_aware_adults_year1 | https://projectslingshot.com/is-slingshot-working/ | unreachable (HTTP 403 bot check on 2026-12-04; the web.archive.org copy reset the connection) | The row's value and quote are unchanged since round 1, which verified them. No source changed in this round. |

## Drivers
The top five are unchanged from rounds 1 and 2:
1. `$missing_data_discount` (shared): 0.000108–0.00108.
2. `diet_changer_share` (judgment, anchored on Green, Smith and Mathur 2025): 0.000188–0.00172.
3. `diet_meals_per_changer` (judgment, same anchor): 0.000227–0.00132.
4. `@welfare_ranges.fish_vs_chicken` (shared).
5. `$daly_per_sad` (shared).

`diet_new_reach_share` is now 12th: 0.000393–0.000737. The fix also makes the per-dollar diet reach fall slightly as the full-size budget grows, because the first year's audience is fixed. The write-up's driver list already says the full-size budget "sets the reach while the first year stays fixed".

What would most improve the model is unchanged:
- Slingshot's London-versus-rest-of-UK sales analysis;
- a repeat awareness survey after the US launch. That survey would also replace the judgment of how much later spending reaches new people.
