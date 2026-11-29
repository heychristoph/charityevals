# Audit: unicef-charityevals-education, round 3
Result: 0.001172 uov/$ = 0.5098 years of healthy life per 1,000 dollars (range 0.1288–1.928, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.911 (×0.56). Verdict: pass (0 high, 0 medium open).
Model-sha: 415adc31ea61bb5d882193dcc3459dca259dadd9dfd4fdd2147ead667375963f
Rules: 0.5.1
Scope: unchanged from rounds 1–2. All of Goal Area 2 in 2025 ($1.56bn): result area 32-01 access ($1,119M, 27.8M children) and 32-02 learning ($441M, 24.5M children).
Preflight: pass. One low line: generated/distributions.json is out of date. audit-model: no lint or invariant findings.

## Previous round

This is a scoped verification of `git diff 2ba901f0 aa434692`.

- **M1 (`acc_later_years_enrolled` had no reference class): resolved.**
  - The row now cites IDinsight's randomised evaluation of Luminos in Liberia (second endline, p. 4). The PDF was fetched and the quote is verbatim: "75% of OOSC in treatment communities reported that they were enrolled in government or private schools, indicating that the Luminos program led to a 15 percentage point increase". The control figure is 60%, as the explainer says (section 4.1).
  - The value is the share the evaluation finds, net of controls, × a judged two years in school. The range is 0.1–0.6, and its high end is anchored on Burde & Linden.
  - The value is unchanged (0.3), and the result is unchanged at 0.510. The range narrowed from 0–1.
  - The remaining weakness is the two years they stay. It is a low (finding 1): it moves the result by under 10%.
- **Round 2 low 2 (story's share): fixed.** The share of out-of-school children is now computed in the sentence.
- No new high or medium from the changes. The new resource entry and the source block are well formed, and the story formula renders: preflight passes.

## Findings

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | source | `acc_later_years_enrolled` | **"About two further years of schooling for those" has no anchor, and the evaluation's own trend points lower.** Control children's enrolment rose from 32% to 60% in one year, so the treatment gap shrank to 15 points by the second endline. Part of the 15 points is probably children enrolling earlier than they would have, not extra years. The evaluation also measures self-reported enrolment, not attendance; it recommends "monitoring post-program attendance in addition to enrollment". The formula also discounts all later years by one year only. | IDinsight 2024 pp. 4–5, sections 4–4.1. Scratch copy at 0.15 (0.05–0.45): 0.4759 (−7%). | Set the years they stay to about one (0.15, range 0.05–0.45), citing the control group's catch-up (32% → 60%, p. 4). If two years is kept, say why the gap would last past the second endline. | −7% |
| 2 | low | source | `acc_attribution_share` (anchor) | Round 2 low 3 is still open: the Education Finance Watch figure has no page or table. | Explainer | Add the table and the spending year. | none |
| 3 | low | presentation | generated/distributions.json | This is preflight's low line. | Preflight r3 | `npx tsx scripts/summaries.ts` | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `acc_later_years_enrolled` | https://www.idinsight.org/wp-content/uploads/2025/01/Luminos-Program-Impact-Evaluation_FINAL_31-10-2024_.pdf | verified | p. 4 quote verbatim; section 4.1: "75% for treatment OOSC and 60% for control OOSC"; control 32% → 60% between endlines |

## Drivers
These are unchanged from round 2:
1. `$missing_data_discount`, `$discount_rate` and `$uov_per_daly` (sliders).
2. The shared education facts (persistence, resource sharing, earnings per SD).
3. The model's own judgments:
   - `acc_attribution_share` (anchored).
   - `lrn_evidence_adj`.
   - `acc_implementation_adj` (no data).
   - `acc_counterfactual_adj` (Burde & Linden).

`acc_later_years_enrolled` now has a randomised anchor. What would most improve the model is still an evaluation of UNICEF-supported access programmes.
