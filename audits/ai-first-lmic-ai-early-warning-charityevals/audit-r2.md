# Audit: ai-first-lmic-ai-early-warning-charityevals, round 2
Result: 1.087e-4 uov/$ = 0.0473 years of healthy life per 1,000 dollars (range 0.000–0.461, 21% of draws at or below zero, as audit-model prints them: the page's); cause median 1.128 (×0.042). Verdict: pass
Model-sha: 31c2a1026f58ae783b5fef6e0e692a99523d033437cadb8cb4182239c646efe8
Rules: 0.5.11
Scope: unchanged from round 1. This is an idea, so there are no accounts. Our version of Coefficient Giving's one-line idea (RFP: Incubation, Economic growth in LMICs; the owner's copy, line 21) is a four-country AI-first monitor for the Philippines, Kenya, Nigeria and Ghana. Five years' budget is set against redesigns of digital-jobs and skills spending, and the fiscal, social-protection and growth-strategy uses are in `gaps`. This round is a scoped verification of fix commit 6c09641a. That commit also added `fx.usd_per_php_2025` and its line in scripts/link-fx.py.
Preflight: pass. It has two low lines (the stored simulation and usage.json are out of date because scripts/summaries.ts was not run, per the brief). The preflight output was written after the fix commit, and the model has not changed since.
Previous round:
- 1 (high, success form): resolved. `organisation_success` is `@new_charity.survival_chance` (single_event) and `failure_money_share` is 0. `failure_cost_share` is the closing form, and `scale_share_if_running` is `@meta.success_chance_new_org / @new_charity.survival_chance`, multiplied into `units_affected_per_year`. These match build-idea-cea references/idea-rows.json row for row. The explainers, the summary and the write-up ("about a fifth of the simulation's draws are zero") match the page's 21% of draws at zero.
- 2 (medium, lenders' teams netted twice): resolved. The `counterfactual_adj` explainer now leaves the deciders' own analysts out and counts them once, in `p_success`. The write-up says the same.
- 3 (medium, existing country-level tracking omitted): resolved. The World Bank's DPT 2025, WDR 2026 and Philippine country work, Revelio Labs and ODI, the ILO observatory, the IMF and AI companies' usage data are all named, in the explainer and in the write-up's "Existing work". `counterfactual_adj` is 0.65 (0.4–0.85), with the derivation shown.
- 4 (medium, budget unsourced): resolved. Every line now has an anchor or arithmetic:
  - director and engineer pay: IFP's Form 990 (verified);
  - analyst pay: the ACTS Nairobi advert (verified) plus Payscale, converted with shared fx facts;
  - administration: Deel's EOR price (verified);
  - model use: the API price with the token arithmetic (checks: $1,800);
  - `programme_share`: CGD's 2025 statements (verified, 79.8%);
  - I2 check: Publish What You Fund's £776,070 (verified) and IFP's 2022–24 expenses (verified).

  Data licences and engagement are stated judgments with a reason (no published vendor price). Neither is a top-12 swing, and the budget lines are absent from the tornado. The "ten to twelve" claim is gone.
- 5 (medium, share_informed no reach anchor): resolved. The anchor is a team-capacity arithmetic (15 teams × $5M × a third ≈ $25M = 10% of $250M). The third is Animal Ask's informed share of its partners' budgets (quote verified on animalask.org). The best guess was cut from 15% to 10%, and the range is 4–30%.
- 6 (medium, redesign_gain_share direction only): resolved. It is now sized from Levy Yeyati et al. (2025, with Gauna). Table 7, vocational-training subsample: +0.03** per point of GDP growth and −0.03** per point of unemployment on the chance of a positive, significant estimate, on a base of 214/668 ≈ 32% (verified). Revelio's October 2026 data put the gap between call-centre and other white-collar growth at about five points a year. The arithmetic is 5 × 3 pp ≈ +45% on a third, × 40% of dollars moved ≈ 18%, so the best guess of 20% stands. The mapping from a macro labour-demand coefficient to an occupational demand gap is a stated judgment, with its anchor named; see low 2.

Net effect of the fixes: 0.0700 → 0.0473 (−32%). The main causes are the direct success form (about −20%) and `share_informed` going from 15% to 10% (−33%), partly offset by `counterfactual_adj` (up from the round-1 value to 0.65).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | source | redesign_gain_share (explainer); write-up "Its value" | "102 trials of labour market programmes (652 estimates)" misstates the study's counts. The 2025 Economía version covers 73 studies of 102 interventions, with 668 ITT estimates (Table 5: 214 of 668 positive and significant). | economia.lse.ac.uk/articles/10.31389/eco.450 | Change to "102 interventions in 73 randomised trials (668 estimates)" in the explainer, and "Across 102 programmes tested in trials" in the write-up. | none |
| 2 | low | presentation | redesign_gain_share | Two steps in the sizing are judgments that the explainer doesn't say are judgments. (a) Table 7's coefficients are per point of national GDP growth or unemployment, and the sizing applies them to a gap in growth between occupations. (b) The sizing reads "45% more likely to yield a positive, significant estimate" as "45% more value per dollar". | Table 7 (linear probability coefficients); Table 8 models effect size, where only unemployment survives. | Add one clause: "treating an occupation's demand gap like an economy-wide one, and the higher chance of a positive effect as a proportional gain in value, both our judgments". The range already spans them. | none |
| 3 | low | source | share_informed | The low end's own arithmetic doesn't reach the low value. Eight teams × $5M × a fifth = $8M, which is 3.2% of $250M, not 4%. | Explainer. | Set low to 0.03, or restate the low case's terms so they give 4%. | under 1% on the page's range |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| redesign_gain_share | https://economia.lse.ac.uk/articles/10.31389/eco.450/ (doi 10.31389/eco.450) | verified (counts mismatch, low 1) | Table 7 vocational training: GDP growth 0.03**, unemployment −0.03** (5% PSS). Median effects: 7.7% on earnings, 6.7% on employment. 214/668 PSS. The quoted sentence is consistent. |
| redesign_gain_share, counterfactual_adj | https://www.reveliolabs.com/news/ai-and-work/after-a-decade-of-growth-global-call-center-employment-is-shrinking | verified | 6 Oct 2026: call centres "stalled or declined" in 12 middle-income countries while other white-collar work grew (software +8.9%, client relations +7.2%, tech support +2.6% last year). Global headcount is 5.3% below its Dec 2023 peak. The Kenya and Philippines figures are ODI's, not in this article, and the model attributes them to ODI. |
| share_informed | https://www.animalask.org/post/impact-evaluation-of-animal-ask-a-retrospective-after-5-years (EA Forum copy returned 429) | verified | "$2,870,000 … around $940,000 is allocated to campaigns we provided research to help inform"; 3–5 staff |
| director_engineer_pay, programme_share, later_year_budget | https://projects.propublica.org/nonprofits/organizations/872449729 | verified | B. Potter, Sr. Infrastructure Fellow: $140,000 (2023). Expenses: $1.20M (2022), $3.08M (2023), $3.60M (2024). |
| programme_share | https://www.cgdev.org/sites/default/files/CGD-2025-Consolidated-FS.pdf | verified | Program services $19,116,320; total expenses $23,948,115 |
| analyst_pay | https://opportunitiesforyoungkenyans.co.ke/2025/01/20/acts-hiring-research-fellow-nairobi/ | verified | "20,000 – 25,000 USD p.a. or equivalent in Kshs gross" (PhD required) |
| later_year_budget (I2 check) | https://opencharities.uk/ew/1158362/files/2024-09-30-accounts.md | verified | £776,070 resources expended; staff costs £470,473; 9 employees (2023 comparative) |
| admin_costs | https://www.deel.com/pricing/ | verified (WebSearch) | Deel's pricing pages and 2026 guides give $599 per EOR employee per month |
| fx.usd_per_php_2025 (new fact) | IRS yearly average table; WDI PA.NUS.FCRF | consistent | The IRS table lists no Philippine peso, so the WDI fallback is the site's rule, as with the other non-IRS currencies. 57.5051 → 0.0173898 checks. Used only in explainer text (PHP 20.7bn ≈ $360M, 26.1bn ≈ $454M). |
| counterfactual_adj | https://www.the-star.co.ke/business/2026-04-27-kenya-among-countries-with-high-job-vacancies-requiring-ai-skills-report | partly verified (WebSearch) | Kenya fourfold 2021–24 confirmed by search summary; Philippines "doubling" per The Star, other summaries differ; text only, not a number in the model |

## Drivers
1. `mobiliser_share`: shared slider.
2. `$win_years_counted`: shared.
3. `p_success` (10%, 3–30%): a judgment with a numbered reference class (Hjort; DellaVigna, Kim and Linos; Vivalt and Coville).
4. `redesign_gain_share` (20%, 5–50%): a judgment now sized from Levy Yeyati et al. Table 7 × Revelio's demand gap × the share of dollars moved.
5. `$missing_data_discount`: shared.
6. `share_informed` (10%, 4–30%): a judgment with capacity arithmetic and Animal Ask's reach.

What would most improve the model: an observed rate at which labour-market monitoring changes programme design. No study measures it, and `p_success` is the largest judgment the model owns.

Peers: 0.047 years per $1,000 is 0.042× the global-health median. It is under a tenth, for the same cause round 1 found: the counting rule, not a mistake. Only the gain on money spent anyway counts, on a small share of a share, × the mobiliser's share and the missing-data discount, before the direct success form. Note only; not for site text.

Sanity check of the page: the range of 0–0.46 with 21% of draws at zero is what a donor told "a new organisation may close in its first two years" would expect. The story's sentence ("would change the design of $X a year … if the charity keeps running") fits `spending_changed_per_dollar`, which includes `scale_share_if_running` and `counterfactual_adj` but not the closing chance. The write-up's figures (six people, the 1.9 million IT-BPM headcount and the 2028 target cut, a full-size budget under half of Publish What You Fund's $990k) check against the rows ($474k a year at full size).
