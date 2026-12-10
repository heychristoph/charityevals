# Audit: ai-risk-forecasting-service-charityevals, round 16 (scoped verification of rule no-staff-alumni)
Result: 0.3555 years of healthy life per 1,000 dollars (before the rule: 0.4655, per inventory/rule-changes/no-staff-alumni.md; `npx tsx scripts/audit-model.ts ai-risk-forecasting-service-charityevals` prints 0.3555).
Verdict: fail (0 high, 2 medium)
Model-sha: 315b306c745c01882359c07c2a1de0d89e1ab360ab8101d8c6630be2b661c2ee
Rules: 0.16.0
Scope: the rule's row removals and formula edits and the text of commits 1aa73caf (rule) and 43cce887 (text), against the model at the last round's commit (round 14); no source or scope re-audit.

| # | Severity | Row/line | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | gaps / routes | The left-out route "Staff who go on to other AI-safety jobs" has no gaps entry that starts with its name: the gap was written as "The later careers of the charity's own staff" (preflight: medium routes, "a route left out has no gaps entry"). | `npx tsx scripts/preflight.ts ai-risk-forecasting-service-charityevals` | Rename that gap's `what` to "Staff who go on to other AI-safety jobs" (keeping its note: left out for every charity, owner decision 10 December 2026, lowers the result). | none |
| 2 | medium | write-up, What isn't modelled | "Staff who go on to other AI-safety jobs are counted only for the extra field work the job causes; the rest of their later work is credited to their next employers' models, not here" still describes the route as counted. | writeups/ai-risk-forecasting-service-charityevals.md, "What isn't modelled" | Replace with: not counted (owner decision of 10 December 2026, as for every charity); their later work is their next employers' models'. | none |

Checks:
- Diff: structural diff of the model JSON against the last round's commit: only the staff-alumni rows were removed (fb_staff_*, fb_years_until_effect and the wait discount where they were the staff's, alumni_* and, where present, alumni_cap_k, w_al and its al_* rows); the formulas that carried the staff term lose exactly that term; every other row is unchanged except label, explainer and route/gap/story/summary text. No value, range or other formula changed. No dangling row references; the staff-only shared facts are no longer read.
- Headline: `npx tsx scripts/audit-model.ts ai-risk-forecasting-service-charityevals` gives 0.3555, the inventory's "after" figure.
- Text: routes, gaps, story, summary and explainers say staff careers are left out and the cap is gone; no typed stale result or alumni percentage in the model; every {{row:...}} / {{range:...}} placeholder in the model and write-up names an existing row (checked by script).
- w_al, al_evidence_adj, al_attribution_share and the staff term in deaths_averted, future_dalys_averted, future_animal_harm, w_total, evidence_adj, counterfactual_adj and attribution_share_shared are gone consistently (token diff: only those terms). Typed "Without it [the funders' branch] the result is about 0.14" re-run: 0.1387 with funder_share_bearing=0 (branch 61% of 0.3555, "about 60%" holds).

(Renumbered from round 15 when merging main's rule reform-speedup, whose rounds 15-15 came first.)
