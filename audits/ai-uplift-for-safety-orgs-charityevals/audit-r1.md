# Audit: ai-uplift-for-safety-orgs-charityevals, round 1
Result: 1.584e-4 daly/$ = 0.16 years of healthy life per 1,000 dollars (range 0.000–1.92, 19% of draws at or below zero, as audit-model prints them: the page's); cause median 0.532 (×0.30). Verdict: fix needed.
Model-sha: 33b9fd1fbf64fd9b662ae9460df887089c0f2eb35c65a078b51ed05589557b0f
Rules: 0.9.0
Scope: an idea (theoretical, no runs) from the site's owner, whose pitch names his own company's product (DoneThat). Our version: vendor-neutral coaching of AI-safety organisations' staff in AI workflows, about 41 organisations over five years, budget about $3.1M; the product's sales counted as commercial work that happens anyway. The model names the conflict, models no subsidy of the product, and rules the subsidy version out with a reason that holds.
Preflight: passes except the two prose lines on {{low}}/{{high}}, which need the simulation (the builder's step: run summaries).
Previous round: none.
Auditor: the building agent itself, in a separate pass after the build (no subagent tool was available in this run; the audit is therefore not independent).

## Routes (own list before reading `routes`)
- Staff do more safety work in the same time (the pitch): modelled.
- Managers freed manage better (the pitch's premise): mostly the same change; the rest in a catch-all, holds.
- Funders' money goes further: same change, ruled out, holds.
- Organisations hire fewer people (headcount freed for other organisations): not listed. Same change seen from the budget side (work per dollar); ruled out as the first route, no finding.
- Staff alumni: left out pending the family proposal, holds.
- Spread to other nonprofits: catch-all, holds.
- Harms: dependence on AI companies, security exposure of tracking in sensitive organisations, staff trust: catch-alls, hold. Safety research steered by AI systems that may sandbag it: in fb_evidence_adj (named), holds.
- Versions: product subsidy (ruled out, holds: counterfactual and conflict), embedded engineers, all nonprofits: hold.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | high | double-counting | fb_counterfactual_adj, fb_share_working | "Organisations would adopt on their own" is taken out twice: fb_share_working is defined as the gain beyond what staff would reach on their own, and fb_counterfactual_adj again cites organisations adopting fast on their own (the 1.58× self-report) as a reason for its 35%. Convention 5: one question per adjustment. | the two explainers | Keep own adoption in fb_share_working only; restrict fb_counterfactual_adj to other providers who would bring the same help (the AI companies' courses, commercial tools and consultants, operations-support organisations and capacity grants), at 0.5 (0.25 to 0.8), and say so in both explainers and the write-up. | +43% (0.16 → about 0.23) |
| 2 | low | plausibility | orgs_per_year | About 41 organisations over five years is a large minority of a field of roughly 100 to 150 organisations; no comparable programme's reach is cited. | McAleese 2025 | Name the ceiling in the explainer (done: "the ceiling on its reach") and keep the range; no change. | 0 |
| 3 | low | structure | organisation_success | The direct success form assumes the whole output stops if the charity closes; workflows already set up outlast it for a while. The difference is small because fb_work_years is short. | idea-rows.md I4 | Note it in the explainer. | ~0 |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| fb_share_working | Arcadia Impact on LessWrong | verified | "The median respondent estimates that current AI tools make them 1.58x faster." (quote corrected to the post's words before this round) |
| fb_evidence_adj | https://arxiv.org/abs/2507.09089 | verified | "allowing AI actually increases completion time by 19%" |
| fb_counterfactual_adj | Anthropic, Claude for Nonprofits | verified | free course "AI Fluency for Nonprofits"; up to 75% off |
| orgs_per_year | McAleese 2025 | verified (search summary of the post) | about 600 technical and 500 non-technical FTEs |
| field_misuse_share | MATS mentor selection | verified as read for the forecasting-service model | "Evaluations: 17 scholars (22%)" |
| compute_per_year | OpenAI for Nonprofits | verified (help centre, via search) | $8 a user a month, annual |

## Drivers
1. $ai_catastrophe_chance and the misuse cut per million (shared); 2. mobiliser_share (shared); 3. fb_share_working (judgment, ×15 across its range, anchored on the survey, a field study and an RCT); 4. field_misuse_share (judgment, anchored on MATS's tracks); 5. fb_work_years (judgment). A measured before-and-after of a few pilot engagements (time on tasks, output) would most improve it.
