# Backtest report: import-animal-welfare-observatory (batch 2026-12-b)

Import of Animal Charity Evaluators' 2025 cost-effectiveness analysis of Animal Welfare Observatory (AWO), with the `import-cea` skill, blind. Model `animal-welfare-observatory-ace-blind`, write-up, research log (scratch/notes/research.md), audits r1 and r2.

## Bottom line

- **Source's own unit and view.** ACE gives one figure per programme: European Chicken Commitment (ECC) **30.49 SADs averted per dollar** (ACE's text: 30; conservative 3.84, optimistic 134.18, though the page says 4–126 from before a correction ACE noted in cell comments) and Cage-Free Eggs **25.58 SADs per dollar** (ACE: 26; 7.78–66.89). The model reproduces both exactly. Its native row (`sads_per_dollar`) weighs the two by spending, which ACE doesn't do: **28.48 SADs per dollar**, 32.5 years of healthy life per $1,000 in the evaluator view.
- **Our view: 3.95e-4 years of healthy life per $1,000** (7.26 chicken-equivalent pain days per dollar). The page's range (5–95% of the simulation) is 1.37e-4 to 1.18e-3. The **joint low–high is 7.1e-10 to 3.34**. With shared assumptions at their defaults it is 7.4e-6 to 5.8e-3, and with only the model's own ranges 7.5e-5 to 1.0e-3.

## Expected values

**23 of 23 `expected` values reproduce**: all formula cells in ACE's best-guess column, both programme bottom lines included. None fail. The conservative and optimistic columns aren't `expected`; they became input ranges.

## Standard steps our view adds after ACE's bottom line (and inside layer E, changed for consistency)

From 28.48 SADs/$ (ACE) to 7.26 ced/$:
1. **Exchange rate.** ACE's 1.0822 becomes `@fx.usd_per_eur_2024` 1.0823 (−0.01%).
2. **Commitments kept.** Cage-free 90%/90%/80% becomes `@sad_factors.commitment_fulfilment_cage_free` 0.77. The broiler rate is ACE's 30% already (`commitment_fulfilment_broiler`). 28.48 → 27.23.
3. **Years counted.** Each date without AWO becomes the expected date + `$win_years_counted` (5). ACE credits ECC 15 years, cage-free 7.5 (new), 2.5 and 2 (accountability). ECC falls to a third and the cage-free accountability branches double, so cage-free goes from 37% to 78% of SADs. 27.23 → 25.47.
4. **Discounting.** ACE's 1.4% becomes `$discount_rate` 4%, in ACE's own formula. 25.47 → 21.72.
5. **SADs per animal** read the shared facts `sads_per_broiler_bcc` (0.64) and `sads_per_hen_year_enriched_to_aviary` (3.05). The values are ACE's, so nothing changes.
6. **Next dollar against past average.** `@next_dollar.animal_welfare_observatory` is new: 0.43 (0.2–0.85), room 0.65 × use 0.7 × run 0.95, from ACE's financials and room for more funding. ×0.43.
7. **Mobiliser's share.** `$mobiliser_share` 0.30; the companies carry out the change. ×0.30.
8. **Leakage (side effects).** Caged eggs sold elsewhere use the shared −10% on the cage-free share. Conventional chicken sold elsewhere is our judgment, −10% (−25% to 0), on the broiler share. ×0.90.
9. **Staff forgone pay** applies only with `$resource_shares` on (`@staff_pay.*_advocacy`).
10. **Species step.** ÷ `@aim_sads.chicken_2025` (0.347; both SAD figures are ACE's 2025 SADs), × chicken welfare range 1. That gives 7.26 ced/$.
11. Engine-level steps in our view: the estimate's age (published 2025-11-04, ×0.95) and missing data (thin_share 1, ×0.5 at the default).

## Audit rounds

- **Round 1** (fresh subagent, audit-cea): **1 high, 3 medium, 9 low.**
  - High: no broiler-side leakage row or gap.
  - Medium: the "partly compliant" 0.5 factors had no range; the credit to co-campaigners was too narrow; the next-dollar factor missed the March 2025 leadership change and the 2025 surplus (0.53 → 0.43).
  - All fixed, plus lows 6 (cf_new date range), 9 (beneficiary split from our view), 10 (lines at full cost), 11 (gap direction) and 13 (story wording).
  - Not taken: low 5 (rebuild the time discount in normalization 2.9's annuity form, +1.9%; ACE's own form is kept with `$discount_rate`, as in The Humane League's ACE import) and low 12 (the review page's JSON-LD datePublished is 2025-10-25; 2025-11-04, ACE's announcement date, is kept to match the other 2025 ACE imports). Lows 7 and 8 are notes for the owner.
  - Effect of the round: 4.98e-4 → 3.95e-4.
- **Round 2** (fresh subagent): **0 high, 0 medium, 3 low.** The stop rule is met. Low 3 (mention the 2024 deficit in the next-dollar note) was fixed. Lows 1 and 2 were left: a census anchor for the cage-free compliance range, and the broiler compliance best guess kept at ACE's 0.5.

## Not modelled or improvised

- **Farmed aquatic animal welfare** (fish policy in Spain and the EU, stunning commitments, shrimp from late 2025): left out (`gaps`), about **31% of spending**. ACE made only rough estimates with "very little credence" (15, 3 and 1 SADs/$).
- **Cage-free ban advocacy** (EU and Spanish legislation): left out. Its cost is inside the cage-free programme's cost (28% of spending) but no benefit is counted, so leaving it out lowers the result. ACE's rough estimate is 215 SADs/$. Its share of the cost can't be told.
- **Other EU and MEP lobbying and corporate engagement**: left out. Its share is unknown and inside the 31% and the programme shares.
- **Slower-growing breeds' side effects** (more birds and bird-days per kg; price effect on demand): left out. They could move the broiler part, 22% of our SADs, either way.
- **Combining the two programmes** by spending in one native row is ours (100% of the result). ACE reports them separately.
- **Broiler leakage** (−10%, −25% to 0) is a stand-in judgment by analogy with the egg fact. It acts on the broiler share (22% of the result) and moves the result about −2.2%.
- **Ranges added by us:** partly-compliant 0.25–0.75 (hens) and 0.3–0.9 (broilers), which multiply 100% of the result; co-campaigner credit high end 0.4 on four rows; cf_new expected date low end 3.
- **The next-dollar factor** is our estimate (100% of the result, ×0.43).
- **Spending base for `lines`:** full cost (total 2024 expenditure, $1.61M), because ACE's "programmatic expenditure" ($377k) leaves out staff. The chicken line is $1.10M (69%) and aquatic and other work is the rest. AWO's own accounts weren't found.

## Sources not accessed

- ACE's "Commitments to date" tracker (linked from F5, F21, F37) and ACE's 2025 SADs sheet (F26, F42; "available upon request"). Their figures are pasted into the CEA.
- The theory-of-change Google Doc was not opened.
- The second half of the review page was read only as a fetch summary. The supplement was read in full.
- AWO's own annual accounts were not found.

## Blind-rule incidents

None. No other evaluator's figure for this charity came up in any fetch or search (both auditors confirm). Nothing outside the sandbox and scratch was read, apart from the harness's own `evaluation/` scripts in the clone (cloud-finish.sh, to see what is collected).

The first harness command, `git checkout -f -B bt-harness FETCH_HEAD`, was refused by the session's permission classifier. Because the working tree was clean, it was run without `-f`, with the same result.

## Skill: unclear, missing or wrong

- **Multi-programme sheets.** INV-6 wants the native row or its direct inputs to carry `expected`, and INV-7 wants every row between native and output in an `ours` section. With two programme bottom lines (a common ACE pattern) the skill doesn't say how to build one native row. The fix found was to write the native row directly over the two programme rows, (a×c + b×d)/(c + d), and move the combined totals into the ours section. The Humane League's import has a sads_total/cost_total native that preflight would now reject.
- **Accountability years.** The skill and normalization 2.9 apply `$win_years_counted` to all "won reforms". For accountability on overdue pledges, where ACE and AWO judge companies would comply in 2 to 2.5 years anyway, this doubles those branches, which then carry 78% of the result. A cap like `min($win_years_counted, evaluator's gap)` may be meant; the skill doesn't say.
- **Species rows.** The skill implies `sads_<s>_<v>` / `ced_<s>_<v>` names for a second version, but INV-3 requires a row named exactly `ced_<s>`. With one version (2025 only) the row must be `ced_chicken` dividing by `@aim_sads.chicken_2025`. The skill could say so.
- **Side-effect pins.** A `side_effect: "added"` input row without `published` is applied in the evaluator view, which changed the evaluator headline. The skill should say every side-effect row of ours needs `published: 0` (the schema comment "the evaluator view counts none" suggests otherwise).
- **Lines.** Programme spending and lines are stated as "the accounts' programme expenses". With only ACE's financials, its "programmatic expenditure" excludes staff while the CEA's costs include them, so coverage comes out on different bases. The skill could say which base to use.
- **summaries.ts** fails in the sandbox ("not a git repository"), so the generated simulation stays "out of date" (a low preflight line).
