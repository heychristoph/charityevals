# Audit: ai-research-work-benchmark-charityevals, round 4 (scoped verification of the restored explainers)
Result: 5.206e-6 daly/$ (0.005206 years of healthy life per 1,000 dollars) (range 0.000-0.05027, 23% of draws at or below zero); round 3 had the same result within noise (text-only change). Verdict: pass (no open high or medium)
Verdict: pass (no open high or medium)
Model-sha: 7be8e2acfd0573b10f8f54f727c04af4c9f6ed26dae37e19d2cb875c40f8f60a
Rules: 0.12.3
Scope: the previous round's one medium (stub explainers of the 21 folded rows) and the changes made for it.
Preflight: pass (no blocking line); lows only: stale generated/distributions.json, three typed numbers in prose (fb_staff_years_per_person, fb_staff_share_working, alumni_cap_share).

No open high or medium.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium (resolved) | explainer | the 21 folded rows | Stub explainers pointing at a deleted fact. Now each explainer is the deleted fact's original text (git 8344771f^:facts/ai_work_benchmark.json) with its "Shared by the two versions..." sentence replaced by "The same figure in the alternative version of this idea." | scripted comparison of all 21 rows: exact match to the original explainer minus the Shared-by sentence plus the new sentence; no "in the fact" or "Shared by" left | none | none (text) |

## Checks
- Values, ranges, kinds, domains of the 21 rows unchanged in the diff (only explainer lines changed in the model); result unchanged within noise.
- Waivers: the 21 pair waivers stay in the right order; preflight shows no shared-fact or stale-waiver line.
- MECE: the pair stays alternatives, never summed. Staff-alumni rule intact (alumni rows untouched).
- Low, for the builder: pipeline_compute_per_year's explainer still says "the figure is shared" (true: same value in both versions); legal_dp_per_year says "the earlier version put these in the shared fixed costs" (legacy wording, harmless).
