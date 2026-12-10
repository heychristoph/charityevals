# Audit: secret-loyalties-investigations-charityevals, round 6 (scoped verification: staff-alumni family rule)

Result: 0.03320 (was 0.02553, +30.0%); alumni 23%; uncapped +49% of the rest, cap binds; zero draws 20% years of healthy life per $1,000. Verdict: pass (no high or medium from this change; two lows).
Model-sha: 622f58084d9194f9ec61b3b2af0fc0a9d7f00458ffff88974b9e7a3e7b3828d7
Rules: 0.10.1
Scope: only the change since the last passing audit: the staff-alumni rule of 9 December 2026 (docs/normalization.md; facts/catastrophe.json staff_* and alumni_cap_share; templates/proposals/2026-12-03-catastrophic-risk-staff-alumni.md, adopted). `git diff origin/main` on the model and its write-up. No source or scope re-audit.
Preflight: run on the model as it is now (one model at a time). 1 blocking, pre-existing and not in the diff: INV-4 outside_costs_at_scale (copy of @ai_work_benchmark.pipeline_compute_per_year). Lows: ai_misuse_cost_share simulation line, distributions.json out of date. None of these lines is in the diff; they are pre-existing and out of scope for this round (they do mean the model fails a full preflight until fixed).
Previous round: round 5.

## Checks
- People 4.6 at $250k; own mix = ai_deaths_per_million (misalignment preset, misuse share 0). Routes: alumni 0.231, the 'companies tighten controls' route 0.131 -> 0.579 because the old staff share (0.827) was removed from the denominator; write-up and gaps agree. The write-up's '77-fold' sentence compares two capped results, so the ratio holds.
- Result change: 0.02553 -> 0.03320 (+30%) as in the notes.
- Shared facts added for the rule (staff_years_per_person, staff_share_working, staff_years_until_effect, alumni_cap_share): all four are judgments with ranges; McAleese's field-growth post fetched (about 1,100 FTEs in 2025, 300+100 in 2022: verified); GovAI report: 60% verified, 'a third' is not in the cited pages (finding below).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | adjustments | alumni_adj | docs/normalization.md (decision of 9 Dec 2026) says only the missing-data step and the mobiliser share apply to the alumni; alumni_adj also multiplies fb_evidence_adj, leverage_funging_adj, success_adj (and the co-funders' share in fb_attribution_share_shared). At the defaults the first, second and fourth are 1; success_adj is the main chain's own step and people already carry scale_share_if_running, as ai_work_dollars does, so there is no cut twice relative to the main chain. Written up in the model's write-up. Uncapped value x0.93 at most; the cap binds, so 0 at the default. | verified in this tree | Either say in the decision that the idea models also apply the main chain's success and evidence steps, or cut alumni_adj to missing_data_adj * mobiliser_share. | 0 at default; uncapped -7% |
| 2 | low | shared fact | staff_share_working (facts/catastrophe.json) | The fact's note says GovAI's alumni 'credit its fellowship with about a third of their later impact' and cites GovAI Annual Report 2025 pp. 11-12. Fetched: the report has the 60% (p. 11) but no 'a third'; that figure is in GovAI's 2024 Form 990 Part III, as govai-charityevals' fb_share_working explainer says. The input itself is a judgment (0.10), so no effect on the result. | verified in this tree | Cite the 990 Part III for the third and the Annual Report only for the 60%; add the quote. | none |

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main into the reform-speedup branch: the model reads @reform_speedup for its kind instead of the removed win_years_counted slider. Mechanical: headline unchanged, 1 row changed, against 61efceb0.
