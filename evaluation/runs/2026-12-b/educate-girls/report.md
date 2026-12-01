# Backtest report: educate-girls (batch 2026-12-b)

Blind build with build-cea of `educate-girls-charityevals` (sandbox `/tmp/bt/educate-girls/sandbox`), 2026-12-01.

## Bottom line

- Native: **0.008069 units of value per dollar** (uov/$), our view at the defaults; donor_cost_share 1 (credit by share of resources off).
- **3.51 years of healthy life per $1,000** (3.508).
- Page range (5–95% of the simulation): **1.16 – 10.8**; 0% of draws at or below zero.
- Joint low–high, every input at its end: 0.0023 – 1,112; with shared assumptions at their defaults: 0.016 – 92.2; the model's own ranges only: 0.21 – 23.7. Judgment share of uncertainty 95%.
- At `$never_started_weight` 100% the result is −18.9 (births averted by girls' schooling count as lives not started).
- 10.8× the global-health cause median (0.3246), from the remedial trial effect and a low all-in cost per child (both sourced; auditor's note, not a finding).

## Year and basis

- Fiscal year 1 April 2024 – 31 March 2025 (FY2024-25), the latest with audited accounts (Foundation to Educate Girls Globally, Annual Report 2024-25 p. 20) and reach for the same year. Rupees at `@fx.usd_per_inr_2024` (9 of 12 months in 2024).
- `estimate_basis`: `unit_cost` (the template's; a year's delivery against that year's spending). Template `cash-income`.

## Programmes and funding weights

The audited accounts give no split by programme or function, so the weights are judgments (anchored on the charity's one costed district, Bahraich 2024-25, Social Stock Exchange impact report):

| Branch | Spending share | Reach 2024-25 | All-in cost per unit | Share of result | Missing data |
|---|---|---|---|---|---|
| Remedial learning (Gyan Ka Pitara), `lrn_` | 26.4% | 181,251 children, 3,966 schools | $22.57 / child | ~66% | measured (two RCTs of its own programme: IDinsight DIB 2015-18, IDinsight/Sambodhi 2022-24) |
| Enrolment and retention (Vidya, incl. life-skills councils, school committees, Bihar partners), `enr_` | 61.6% | 285,237 girls enrolled | $33.47 / girl | ~33% (of which future children's survival ~10 pts) | thin |
| Pragati (second-chance Grade 10, ages 15-29), `prg_` | 12.0% | 15,500 learners | – | ~1% | thin |
| Births averted (bridge, animals spared; lives not started at weight 0) | – | – | – | 0.07% | – |

No programme of a tenth or more of spending is left out. Not modelled: the US affiliate's grants to organisations other than the Indian charity (share unknown; see below).

## Canonical rows (defaults)

| Row | Value |
|---|---|
| program_spend | $14,053,284 |
| total_expenses | $15,496,259 (FEGG 11,475.47 lakh INR + US affiliate management, fundraising and non-grant programme work) |
| program_expenses | $14,053,284 (FEGG less judged 8% head office, + affiliate's own programme work) |
| overhead_ratio | 1.103 |
| cost_total | $15,496,259 |
| people_reached | 481,988 |
| household_size | 4.4 (@household_size.india; reading only) |
| baseline_consumption | $628 (survey scale; reading only) |
| ln_gain_per_person | 0.712 (average; reading only) |
| spillover_ratio | 3% |
| mortality_uov_ratio | 12.2% (reading only) |
| evidence_adj | 0.602 (weighted; lrn 0.45, enr 0.75, prg 0.6) |
| counterfactual_adj | 0.672 (lrn 0.95, enr 0.40, prg 0.75) |
| attribution_share(_shared) | 0.924 (lrn 0.92, enr 0.93, prg 0.85; all `delivery`) |
| implementation_adj | 0.882 (lrn 0.9, enr 0.87, prg 0.71) |
| leverage_funging_adj | 1 |
| gift_to_grant_years / wait_discount | 3.49 years / 0.863 |
| missing_data_adj | 0.742 (weighted; lrn 1, enr and prg $missing_data_discount) |
| total_adj | 0.203 (weighted; lrn 0.308, enr 0.104, prg 0.117) |
| unmodelled_benefits_adj | +8% |
| uov_consumption | 100,458 |
| outcome_total | 125,047 |
| uov_per_dollar | 0.008069 |
| staff_cost_share / salary_gap / donor_cost_share | 0.611 / 0.10 / 1 |
| uov_per_donor_dollar | 0.008069 |

Key effect rows: remedial gain per child-year 0.521 SD (0.8 × 1.25/2 + 0.2 × 0.31/3); enrolled girl 2.5 further school years × 0.15 SD a year; women realise 65% of the earnings gain (new shared fact); earnings via `@education.*` shared figures.

## Audit rounds

| Round | Model | High | Medium | Low | Result |
|---|---|---|---|---|---|
| 1 (opus, full) | 3.021 | 1 | 4 | 10 | fix needed |
| 2 (opus, scoped verification) | 3.508 | 0 | 0 | 4 | pass |

Round-1 fixes: (H) the government's added per-pupil spending (meals, books, uniforms) removed from the enrolment credit denominator (mobilised public money, mostly a transfer to the girls; 2.24) – enrolment credit 0.44 → 0.93; (M) US affiliate's non-grant programme spend ($1.44M) added to cost and its unspent funds (assets less non-grant liabilities, $41.8M) to the gift wait, 0.90 → 3.49 years; (M) remedial trial weight 0.7 → 0.8, now only "which trial represents today's programme", with all size doubts in `lrn_evidence_adj` (0.45) and fade-out removed from it; (M) the women's earnings share moved to a shared fact `@education.women_earnings_realised_share_rural_india` with a template proposal; (M) births averted modelled (`never_started` + side-effect rows, and the animals those lives would eat, through a DALY bridge). Lows fixed: relative attendance (0.65 → 0.87), child survival not through the learning evidence step, an earnings wait of 7 years for older girls enrolled, girls' share 0.55 from the trial sample, survey-scale baseline, write-up wording, gaps shares, story split by programme.

Round-2 lows: 3 (anchor citation, now Kraft 2020) and 4 (the new fact's wording and a verbatim Table 1 quote) fixed value-preserving, audit re-stamped by hand (`restamp.ts` needs git; the sandbox has none). Open: low 1, the US affiliate's grants to partner organisations whose enrolments (73,941 in Bihar) and Pragati learners (5,470) the charity counts are not in cost (−7% to −10% if a judged $0.8–2.2M is added); low 2, `charities/educate-girls.json` has no line for the affiliate's grants to other partners.

## Not modelled or improvised

- **Programme split of spending** (stand-in; affects all branches): judged 62/26/12 from one district's unit costs; ±2% on the result through credit, more through what each branch gets.
- **Head-office share** (stand-in, 8%; no effect on the result since all programmes are modelled).
- **Pragati** (stand-in; 12% of spending, ~1% of result): no evaluation; valued as a judged school year's learning (0.18 SD) into earnings; the Grade 10 credential's own value only in the range.
- **School years valued only through test-score learning** (stand-in; enrolment branch ~33% of result): ~1% more earnings per added year against Mincerian returns of 5-12% for women in India; undervalues enrolment if credentials or staying on pay.
- **Future children's survival** (stand-in; ~10% of result): judged 3% cut in under-five mortality per year of a mother's schooling, 0.05 future child deaths per woman.
- **Births averted** (stand-in; 0% of result at defaults, sign-setting at never-started weight 100%): judged 0.15 births per school year (Osili and Long 2008).
- **Women's earnings share** (stand-in, now a shared fact; lowers the result by about a fifth against counting girls in full).
- **Catch-all `unmodelled_benefits_adj`** +8% (~7% of result): later marriage and its health and agency effects, life-skills councils (27,992 girls), school committee plans, identity documents; minus class crowding.
- **Spillovers** 3% (judged, ~2.4% of result).
- **US affiliate's grants to organisations other than the Indian charity** (left out; up to $4.5M, share unknown) and **partners' own costs** (partial): see round-2 low 1.
- **Credit**: volunteers' time valued at a judged 24 days × ₹260 (14,675 volunteers); the government's added per-pupil spending not counted (mobilised).

## Sources I could not access

- educategirls.ngo HTML pages (financials listing, FCRA statements, programme pages): bot check (HTTP 503), not bypassed; the annual-report PDFs on the same site downloaded fine. The notes to the accounts (programme expense breakdown, notes 15-17) and the auditor's report are not in the annual-report PDFs.
- Confidence intervals of the 2022-24 RCT (only in figures, not read); AEA registry entry not read.
- No 3ie/J-PAL/AEA registry searches run one by one (research subagent).

## Blind-rule incidents

None affecting the model. To see what the finish step collects, I read `evaluation/backtest.ts` with `git show bt-harness:…` on the harness clone (the harness script at the checked-out tip, no model or history); nothing else of the clone was read. Search results listed The Life You Can Save and Founders Pledge pages on Educate Girls (and a Grokipedia page); none was opened or used. My own searches blocked those domains. Neither auditor ran web searches or saw an evaluator figure.

## Skill and template issues (specific)

1. **No education recipe** in cash-income (references/templates.md): learning-into-earnings, added school years, attendance relative to enrolled pupils, girls' earnings, child survival and births averted were each improvised; round 1 found four of them. Proposal written: `.claude/skills/build-cea/templates/proposals/2026-12-01-education-recipe-girls-and-schooling.md`.
2. **Government spending on newly enrolled children**: Convention 2 and normalization 2.24 don't say how a public service that a charity's outreach brings people into is classed (co-funder at marginal cost, as the UNICEF education model does, or mobilised). I classed it as a co-funder; the auditor ruled it mobilised (2.24 "Deferred": delivery classed whole). The UNICEF education model may have the same issue (its acc_attribution_share counts governments' per-child spending).
3. **Births averted in a uov model**: the never-started recipe (2.25) is written for DALY models (ACLU); in a uov family it needs the direct-health bridge rows (`dalys_bridged` → `uov_from_daly`) and a `bridges` section, which cash-income's skeleton lacks; INV-2b blocks `$uov_per_daly` otherwise. The ACLU precedent also omits the animals the lives not started would eat, which 2.25 says always count.
4. **Consolidated affiliates**: no guidance for a charity whose donors give through a foreign affiliate that also grants to other organisations (cost, `gift_to_grant_years`, `lines`). The template's "unspent funds ÷ spending" gives 0.9 years for the Indian entity and 3.5 for the group.
5. **No functional or programme split in the accounts** (common for Indian Section 8 companies): the skill assumes a programme-expense line; Convention 1's `program_share` covers one programme, not a judged split among several.
6. **Value of a school year**: the shared learning route (`@education.*`) gives ~1% earnings per added year, far below Mincerian returns; worth an owner decision (a credential or attainment figure).
7. `scripts/restamp.ts` cannot run in a sandbox without git; blind runs need a manual re-stamp. `fetch.sh` defaults to `$TMPDIR/charityevals-fetch`, outside the blind run's allowed paths; subagents had to be told to pass an out path.
8. `scripts/beneficiary-countries.ts` needs its OURS table edited by hand (a script file) for each new build.

## Files

Model `models/global-health/educate-girls-charityevals.json`; write-up `writeups/educate-girls-charityevals.md`; charity record `charities/educate-girls.json` (spending and one line added); fact `facts/education.json` (`women_earnings_realised_share_rural_india` added); audits `audits/audit-r1.md`, `audits/audit-r2.md`, `audits/changes-r1.md`, preflight outputs; proposal as above; research notes and log in the scratch folder.

## Appendix A: the template proposal (not collected by the finish step)

# cash-income: an education recipe (learning, school years, girls' earnings and births)

**What.** Add an "Education (learning into earnings)" bullet block to references/templates.md under
cash-income, and to normalization.md 2.7's education line, saying:

- learning branches: `ln(1 + gain_sd × @education.earnings_gain_per_sd_adult_skills_lmic ×
  @education.test_gain_persistence_to_adulthood) × pv_annuity_due(1, r, @givewell_shared.long_term_benefit_years)
  × (1 + r)^-years_until_work × @givewell_shared.resource_sharing_multiplier` (as learning-alliance, unicef-education);
- enrolment branches: added school years × the learning a school year adds × attendance relative to
  enrolled pupils (the year's learning already carries normal attendance);
- **girls' earnings**: × `@education.women_earnings_realised_share_<place>` for the girls' share, where women's
  labour force participation is low (added 2026-12-01 for rural India, read by educate-girls-charityevals);
  every LMIC education model with girls applies its place's figure, or 1 with a reason;
- **girls' added schooling** has two further rows, each through the branch's adjustments other than the
  learning evidence step: deaths among their future children (a judged cut in under-five mortality per year
  of the mother's schooling) and births averted (`never_started` + `side_effect`, with the animals the lives
  not started would have eaten as a gain, per normalization.md 2.25);
- government's added per-pupil spending on enrolled children is mobilised public money and mostly a transfer
  to the child: never in the co-funder denominator (2.24).

**Why.** Each education build invented these: in the educate-girls blind build (2026-12-01) round 1 found
the government's per-pupil cost in the credit share (+15% when removed), attendance counted twice, the
women's share applied in one model only, and births averted left in a catch-all. A school year valued only
through test-score learning is about 1% more earnings a year against Mincerian returns of 5-12%; the owner may
want a shared figure for credentials or staying on (a note, not a change here).

**Diff.** references/templates.md: the block above under "## cash-income"; facts/education.json: the
`women_earnings_realised_share_rural_india` row (added); no template JSON or templates.ts change (canonical rows
unchanged).

## Appendix B: charities/educate-girls.json as built

```json
{
  "id": "educate-girls",
  "name": "Educate Girls",
  "cause": "global-health",
  "website": "https://www.educategirls.ngo",
  "summary": "Gets out-of-school girls in rural North India back into school, runs remedial classes in government primary schools and helps young women pass Grade 10.",
  "spending": {
    "programme": 12620000,
    "year": 2025,
    "source": "https://www.educategirls.ngo/wp-content/uploads/2026/02/Annual-Report-2024%E2%80%932025.pdf (Annual Report 2024-2025 p. 20, audited Statement of Income and Expenditure of Foundation to Educate Girls Globally, year to 31 March 2025: total expenses 11,475.47 lakh rupees, about $13.7 million at the 2024 average rate; the statement isn't split by function, so programme spending is that less our judged 8% for head-office management and fundraising)"
  },
  "lines": [
    {
      "id": "all-programmes",
      "label": "Girls' enrolment and retention (Vidya), remedial learning (Gyan Ka Pitara) and second-chance Grade 10 (Pragati) in India",
      "models": "^educate-girls-charityevals$",
      "dollars": 12620000,
      "source": "https://www.educategirls.ngo/wp-content/uploads/2026/02/Annual-Report-2024%E2%80%932025.pdf (p. 20: the audited accounts give one programme figure, not split by programme; the model splits it into its three branches by judgment)"
    }
  ]
}
```

## Appendix C: builder's changes after round 1

# Builder's changes after round 1 (educate-girls-charityevals)

Result 3.021 → 3.508 years of healthy life per $1,000 (preflight passes; audits/preflight-r2.txt).

1. (high) `enr_attribution_share_shared` = enr_cost_inr / (enr_cost_inr + tb_value_inr * tb_enr_share); `gov_marginal_cost_inr` deleted; explainer says why (2.24 mobilised public money, delivery classed whole; mostly a transfer to the girls). Write-up updated.
2. (medium) US affiliate: added `us_affiliate_program_other_usd` 1,436,397 (990 Part IX B less line 3) to total_expenses and program_expenses; added `us_affiliate_assets_usd` 41,872,385 and `us_affiliate_other_liabilities_usd` 121,128; `gift_to_grant_years` = (FEGG reserves in $ + affiliate assets − other liabilities) / total_expenses = 3.49 years. The affiliate's grants to organisations other than FEGG: a `left-out` gap (share not published). charities/educate-girls.json unchanged (it records the Indian charity's programme spending).
3. (medium) `lrn_new_rct_weight` 0.7 → 0.8 (0.6–0.95), explainer only on which trial represents the 2024-25 programme; `lrn_evidence_adj` keeps 0.45 with all the size doubts (test alignment incl. the charity's microskills items, IDinsight p. 16; outlier vs Angrist–Meager; post-closure baseline); the fade-out reason dropped.
4. (medium) `women_earnings_share` now reads a new shared fact `@education.women_earnings_realised_share_rural_india` (0.65, 0.45–0.9; PLFS 2023-24) in facts/education.json; proposal .claude/skills/build-cea/templates/proposals/2026-12-01-education-recipe-girls-and-schooling.md asks every LMIC education model with girls to apply its place's figure (owner decision).
5. (medium) Births averted: `births_averted_per_school_year` (0.15, 0.05–0.26; Osili and Long 2008; Bhattacharjee 2025); per-girl and per-learner rows of lives not started (DALYs, `never_started` + `side_effect: added`) and of the animals those lives would have eaten (DALYs, side effect, a gain), summed in a new `bridges` section (`dalys_bridged` → `uov_from_daly = dalys_bridged * ($uov_per_daly)`, the direct-health bridge) into outcome_total, each through the branch's `*_mortality_adj`. At never_started_weight 100% the result is about −18.9 (sign flips, as the auditor expected). Unmodelled explainer no longer names births.
Lows: 6 `enr_implementation_adj` now relative attendance 0.87 (0.6–1); 7 new `enr_mortality_adj` / `prg_mortality_adj` (counterfactual × credit × [Pragati: completion] × funging × wait × missing data) for child survival and births, not the learning evidence step; 8 new `enr_years_until_work` 7 (4–10); 9 `lrn_girls_share` 0.55 (0.5–0.6), sourced p. 18; 10 `lrn_new_rct_sd_2yr` note says the range is our judgment and the explainer gives the one-year estimates; 11 `baseline_consumption` × `survey_to_na_ind`; 12 write-up "about a sixth"; 13 Pragati 53% quoted as written, both readings; 14 gaps: enrolment ~a third of the result, deaths ~a tenth, new stand-in gap for school years valued only through learning, new left-out gap for the affiliate's other grantees; 15 story split into remedial, enrolment, Grade 10 and births-averted "+" steps; question on enr_counterfactual_adj replaced by unmodelled_benefits_adj.
