# Audit: ai-forecasting-skill-charityevals, round 3 (scoped verification of the merge of rules no-staff-alumni/talent-to-labs with reform-speedup)
Result: 0.0185 years of healthy life per $1,000 (receipt basis 0.02746; outcome before the push 61.28, speedup_dalys -23.30, so the race takes back 38% of the good).
Verdict: fail (1 high, 2 medium)
Model-sha: 826c785c853d834699d61f8a6117ac4667f311f7f5a9cb6129fdccf838d4b833
Rules: 0.17.0
Scope: text only (summary, story, gaps, routes, write-up) against the merged model, after the builder's fixes (/tmp/merge-fix/ai-forecasting-skill-charityevals.md), plus the no-staff-alumni rows removal against origin/main's version.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | high | preflight | capabilities_dollars_per_dollar | Preflight blocks: `{{range:capabilities_dollars_per_dollar}}` (docs/prose-numbers.md): the row reads a shared fact and has no range of its own. Used in the write-up (the builder's new race bullet) and in the gaps note (as on main). | Replace each `{{range:...}}` with the shared fact's range typed in words, or drop it; keep `{{row:...}}`. | none |
| 2 | medium | text contradicts rule | os_misuse_share | The explainer still ends "Also values the staff alumni's later work (their specialisation)": the row counts nothing of the sort, and the owner decision is that staff's later careers are not counted. | Delete that sentence. | none |
| 3 | medium | stale share | routes (harm: capability forecasts feeding the race), write-up | Route share 0.008 for the race, but it takes back 38% of the good (-23.30 vs 61.28), as the write-up's new bullet says. | Set the route's share to about -38% of the good (negative) and restate the other small harm shares as of the same base. | none |
| 4 | low | text | fb_deaths_per_million, fb_future_per_million | Labels say "the alumni's work" on the funders' branch (the template's words). Row id outcome_without_alumni also keeps the word (as on other models). | Relabel "a typical $1 million of AI safety work"; id may stay. | none |

## Checks
- Rows removed against origin/main (diff of the model): fb_staff_years_per_person, fb_staff_people, fb_staff_share_working, fb_years_until_effect, fb_wait_discount, fb_staff_work_dollars, fb_staff_deaths_per_million, fb_staff_future_per_million, fb_staff_deaths_averted, fb_staff_future_dalys, fb_staff_animal_harm, alumni_adj, alumni_cap_share, fb_staff_value_uncapped, alumni_value: all gone, nothing added; outcome_total = outcome_without_alumni + speedup_dalys (the term and cap gone); staff_work_year_cost and outcome labels/explainers reworded.
- Route "Staff who go on to other AI-safety jobs": decision left-out, share 0, overlap "Not counted"; gap with the same name, handling left-out, note says owner decision; story step has no staff clause.
- Branch shares recomputed (w_* x evidence x counterfactual x credit): funders 65.2%, users 34.8%; routes 0.65 / 0.35 and "about two-thirds" / "about a third", write-up 65% / 35%: correct.
- Race: -23.30 / 61.28 = 38%, "about two-fifths": correct. Result 37.98 DALYs / cost 2.053M x 1000 = 0.0185.
- Rules: no win-years slider named in the model text or write-up; no alumni cap, percentage or counted route left in the write-up.
