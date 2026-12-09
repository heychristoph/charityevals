# Audit: ai-research-work-benchmark-charityevals, round 3 (scoped verification of the fold-back of shared facts)
Result: 5.206e-6 daly/$ = 0.005206 years of healthy life per 1,000 dollars (range 0.000-0.05027, 23% of draws at or below zero, as audit-model prints them); round 2 had 0.005190, unchanged within noise. Verdict: fail (one open medium).
Verdict: fail (one open medium)
Model-sha: dd616eb5cf955a67cb36f1809860249ffec94b8f9c7ee98f44d23c0e12d3710f
Rules: 0.12.3
Scope: as round 2; only the changes since (commit 8344771f).
Preflight: pass (no blocking line); lows: stale generated/distributions.json, three typed numbers in prose (fb_staff_years_per_person, fb_staff_share_working, alumni_cap_share).
Previous round: round 2 passed with no open high or medium; this round checks the later fold of the 21 shared rows back into typed rows.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | explainer | all 21 folded rows (employer_cost_uplift, sal_economist, sal_ops, place_pay_factor, fte_ops, paid_hours_per_participant, automation_share, pipeline_compute_per_year, legal_dp_per_year, security_audit_per_year, hosting_per_year, admin_per_year, third_party_review_per_year, setup_year_1, compute_per_year, ai_effect_lag, lab_policy_dollars_per_dollar, lab_gap_closed, lab_effect_lag, other_uses_side_effect, privacy_harm_side_effect) | Values, ranges, domains, kinds and sources are the deleted fact's exactly, but every explainer is a stub: "<id>, so the all-occupations benchmark and its research-engineering alternative use one figure: {{{{row:<id>}}}}. Basis and range are in the fact." The fact no longer exists, so the reasoning (what the figure is, its anchor, why this range) is gone from the site and the text points to a missing file. | model rows; git 8344771f^:facts/ai_work_benchmark.json holds the original explainers | Restore each row's original explainer from the deleted fact (its text, with "Shared by the two versions of this idea" kept as "the same figure in the alternative version"), dropping "Basis and range are in the fact". | none (text) |

## Checks
- Values and ranges: compared all 21 rows with facts/ai_work_benchmark.json at 8344771f^ (and the models at 5b966632): value low/best/high, domain, kind, format, source identical; no other row of the model changed in the fold (diff of every non-fact row and every top-level key: none).
- Result unchanged within simulation noise (see Result).
- Waivers: 21 shared-fact-pair waivers (ai-adoption... = ai-research-work...) in the right alphabetical order; preflight shows no shared-fact line for either model.
- MECE: the pair stays alternatives, never summed; the 11 differing values are the declared variant.
- Staff-alumni rule intact (alumni rows untouched).
