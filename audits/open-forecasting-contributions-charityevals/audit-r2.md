# Audit: open-forecasting-contributions-charityevals, round 2 (scoped verification after fix A, 2026-12-09)
Result: 1.264e-4 daly/$ = 0.1264 years of healthy life per 1,000 dollars (range 0.000–1.610, 19% of draws at or below zero, as audit-model prints them: the page's); cause median 0.3097 (×0.4081). Verdict: pass.
Verdict: pass
Model-sha: a142afa533d68d02042d7dd215369ab2c7a3d2c76b3c61572da408541352e970
Rules: 0.10.1
Scope: round 1's highs and mediums (1 to 7) and the changes made for them (/tmp/fixnotes/open-forecasting-contributions-charityevals-fixA.md read after my own checks); idea model, grant of about five years to an existing platform.
Preflight: pass (lows: generated/ stale, typed numbers in prose; the renamed facts forecast_programme_share, forecast_catastrophe_share, forecast_hazard_share are expected).
Previous round: finding 1 (high, engineer_fte) resolved: 1.0 (0.5–2.5), the reason is the explainer's arithmetic (0.3 + 0.5 engineer-years); INV-4 clear. Finding 2 (high, hazard_harm_share) resolved: `@forecasting_org.forecast_hazard_share`. Finding 3 (high, funder branch on the service's parameters) resolved: own `funder_act_rate` 0.15 (0.05–0.55), explainer says why it differs from the service's 0.22; `fb_counterfactual_adj` = `os_counterfactual_adj`; no row `funder_counterfactual_adj` here. Finding 4 (medium, competitors) resolved: Autocast, Mantic, FutureSearch, AIRO named in os_gap_adj/os_open_value_adj (0.04, 0.02–0.2; 0.07, 0.02–0.3), a new route and gap, sources; `autocast_cover` read and applied only in the weight-zero service branches, so no second cut on the os branch (os_gap_adj carries Autocast); AIRO's code public (MIT) and no API found, claimed checked 9 Dec (github.com/forecastingresearch/airo returned 403 to me; consistent with the search results used in round 1). Finding 5 (medium, host) resolved: `host_keeps_open_chance` 0.7 (0.3–0.9, judgment, reasons for doubt and trust stated), multiplies `os_evidence_adj` and `fb_credit_share` only, not the alumni; the overlap with the shared success step is stated and errs low. Finding 6 (medium, owner's figures) resolved: os_uptake_adj 0.5 (0.15–1.1), os_unbriefed_share 0.75 (0.5–1), os_catastrophe_share own row 0.5 (0.3–0.8) with the host mix as reason (waivers carry the reasons; the values checked: the fact says "our own design", 0.7, and this row's explainer is the host mix of AIRO's all-catastrophe and Metaculus' mostly-capabilities questions). Finding 7 (medium, programme_share) resolved: `@forecasting_org.forecast_programme_share`, `forecast_catastrophe_share`. The result 0.5308 -> 0.1264 (round 1's scratch: 0.163 for findings 3+4+6, and about x0.77 for host_keeps_open_chance at 0.7 on the two branches).
Staff alumni (rule of 9 Dec): intact. Uncapped value 514 against 137 without it, cap 30% binds (alumni_value 41.2, 23% of the result), applied once through min(), own mix, counterfactual row not applied, host_keeps_open_chance not applied (so a host that drops the work does not zero the staff's later careers, consistent with their being the job's effect).

## Findings
| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | alumni route note, write-up route table | Typed derived numbers made stale by the engineer and cost changes: "about 1.6 people employed" (live fb_staff_people 1.18) and "uncapped it would be +101% of the result without the route" (live 514 / 137 = +374%) in the alumni route note, the row explainer and the write-up table. The 23% share is right (the cap binds, 0.3/1.3). | /tmp/scr-v/vals.ts (fb_staff_people 1.182, fb_staff_value_uncapped 513.6, outcome_without_alumni 137.3) | Write "about 1.2 people" and "about +370%", or use {{row:fb_staff_people}}. | none |
| 2 | low | presentation | nuclear gap | "0.41 against 0.39 years per $1,000" is a figure of the service model copied here; this model's result is 0.126 and its nuclear branches have weight zero. | gap note | Delete the two figures or restate for this model. | none |
| 3 | low | presentation | prose rows, fb_share_working | The typed-number lows from preflight and the dead row fb_share_working remain (round 1 findings 8 and 10, lows). | preflight lows | As in round 1. | none |

## Routes
Round 1's list; the host-drops route now a row (host_keeps_open_chance); Autocast route present (share 0, counted in os_gap_adj and so in the funders' route). No route of a fifth or more left out; funders' route and the os route count different changes (grants chosen vs safety decisions), and the os uptake explainer now says funders are on their own route.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| AIRO code and API | github.com/forecastingresearch/airo | unreachable (403) | claimed MIT code, no API found; ask for an archived copy if wanted |
| funder_act_rate (Coefficient RFP) | coefficientgiving.org/funds/forecasting/request-for-proposals-... | unreachable (403) | read through search results, as the explainer says; closed 7 Feb 2026 |

## Drivers
ai_catastrophe_chance, the misuse cut per million, mobiliser_share, win_years_counted, missing_data_discount; model-specific os_open_value_adj, funder_act_rate, funder_share_bearing, host_keeps_open_chance, os_gap_adj (all judgments; the best improvement is a funder's statement of how it uses forecasts and AIRO's and Metaculus' usage figures). Peers: 0.41 x the cause median; traced in round 1 to the lower os parameters and the funders' own act rate, now the model's stated judgments, no wrong row.
