# Audit: ai-grant-evaluator-charityevals, round 1
Result: 6.554e-3 uov/$ = 0.13 years of healthy life per 1,000 dollars (range 0.006–1.17, 0% of draws at or below zero, as audit-model prints them).
Verdict: fix needed.
Model-sha: 8b216b13faacbdbce588812890d83a682e8011f5d1533ec106e1222f60b3438a
Rules: 0.9.0
Scope: an idea (theoretical, no runs) from the site's owner, an open version of his own grant scorer (Autograntor) run on his own site. Our version: an open, stress-tested AI first read for high-impact grantmakers' open rounds, beside human review, budget about $1.94M over five years; the owner's scorer sold as a product counted as commercial work that happens anyway. The model names the conflict in the summary, the write-up, the charity record and `theoretical`; the product-sale version is ruled out with a reason that holds. The nearby idea on federal grant reform (NIH's process, not grantmakers' choices) was checked for structure only; its result was not read.
Preflight: passes except the two prose lines on {{low}}/{{high}}, which need the simulation (the builder's step: run summaries).
Previous round: none.
Auditor: the building agent itself, in a separate pass after the build (no subagent tool was available in this run; the audit is therefore not independent).

## Routes (own list before reading `routes`)
- Better grants chosen after the first read: modelled, holds; net of wrong-way changes in decision_gain_share, holds.
- Reviewers' time freed: modelled, holds; overlap with decisions stated.
- Applicants' time saved: modelled, holds; the offset from cheaper applying drawing more applications is named.
- Faster decisions (calendar time): left out with a size and sign, holds.
- Other funders' use: catch-all, holds.
- Harms: gaming, homogenisation, over-reliance: catch-alls, hold. Confidential applications (unpublished plans, personal data, hazardous ideas in biosecurity and AI-safety rounds) sent to AI providers: **not listed** (finding 1).
- Versions: product sale, all philanthropy, no human review: ruled out, hold.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | missed route | side effects | No row or gap for the confidentiality harm: applications are confidential and some hold hazardous ideas; sending them to AI providers and keeping them for stress tests adds a leak path. | own route list | Add confidentiality_harm_side_effect (−1.5%, −8% to 0) with its route and gap; name the mitigations. | −1.5% |
| 2 | medium | plausibility | application_cost_share | Best guess equals the research-council survey's 13% while the explainer says high-impact funds' applications are shorter (300-word EOIs, short forms for grants of tens of thousands of dollars); the best guess contradicts its own reasoning. | Pollitt et al. 2026; Coefficient Giving's EOI stage | 8% (3% to 15%). | about −15% (applicant and reviewer routes scale with it) |
| 3 | low | source | compute_per_year | The LTFF quote (878 applications, March 2022 to March 2023) came from a search summary and is not on the cited post, which gives 69 a month in 2022 and 90 a month in 2023. | fetched post | Quote the post's own words; fix the write-up and open_round_grants_per_year's explainer ($13.0M recommended, Jan 2022 to Apr 2023). | 0 |
| 4 | low | source | scorer_counterfactual_adj | Karma's page redirects to karmahq.org and the row had no quote. | fetched page | New URL and quote: "Paste your evaluation criteria, upload a CSV of applications, and get scored results back in minutes instead of weeks." | 0 |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| open_round_grants_per_year | survivalandflourishing.fund | verified | "$63.64MM" for the 2026 main round; $34.92MM for 2025 |
| decision_changed_share | arxiv.org/abs/2609.25327 | verified | "had moderate rank correlations with average reviewer scores (mean rho=0.26)" |
| application_cost_share, applicant_cost_share | f1000research.com/articles/15-534 | verified | "13% of the value of the grant"; "89% of those costs are borne by applicants" |
| review_time_saved_share | news report on "la Caixa" | verified | "reviewed by two human evaluators"; the peer-reviewed paper in resources |
| decision_gain_share | Pier et al. 2018 (PNAS) | verified via abstract summary | no agreement among 43 reviewers on 25 applications |
| compute_per_year | LTFF April 2023 post | quote wrong (finding 3) | |
| scorer_counterfactual_adj | Karma blog | moved (finding 4) | |

## Double counting and structure
- Counterfactual sits once, inside each route's money (scorer_counterfactual_adj); evidence_adj is 1 by I6; the mobiliser's share once, in shifted_dollar_value. Holds.
- Applicants' time through the shared shifted rows: an understatement for funded applicants, an overstatement for those turned down; stated in the explainer (added this round as a note). No finding.
- The money-moved success step (meta form) is right for an idea whose good is money put to better use; no draw is zero.

## Drivers
1. mobiliser_share (shared); 2. adoption_share and open_round_grants_per_year (judgment, the market and uptake); 3. missing_data_discount (shared); 4. scorer_counterfactual_adj; 5. decision_gain_share, the one with no study behind it. A blind comparison of AI-favoured and reviewer-favoured grants' outcomes in one fund would most improve it.
