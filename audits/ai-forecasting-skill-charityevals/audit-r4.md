# Audit: ai-forecasting-skill-charityevals, round 4 (scoped verification of the round 3 fixes)
Result: unchanged from round 3 (0.0185 years of healthy life per $1,000; text and route shares only).
Verdict: fail (1 high)
Model-sha: 0c38268cfd8b9ee8e39d0c2d5c3c46d89e83c63b52f199e71b1cdc654ee0631b
Rules: 0.17.0
Scope: the uncommitted edits to the model and write-up since round 3 (git diff HEAD), against the round 3 findings.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | high | preflight | routes, "Harm: capability forecasts, open code and audit data that feed investment and the race" | Round 3 finding 3 is fixed in substance (race share now 26%, others rescaled, write-up table updated), but preflight now blocks: a catch-all route with 26% of the total must be its own modelled branch (common-misses 8; impact-routes.md section 3). New with this edit. | Set the route's decision to modelled (computed in speedup_dalys), or state it as a modelled share of the good (about 38%, negative). | none |

## Checks
- Round 3 high 1 (range placeholder): resolved; the typed range "from $0.02 to $3" in the gaps note, route note and write-up; no `{{range:capabilities_dollars_per_dollar}}` left.
- Round 3 medium 2 (os_misuse_share alumni sentence): resolved, sentence deleted; the story step's staff clause also removed, and the write-up's alumni cap bullet replaced.
- Round 3 medium 3 (race share): resolved in substance (26%; funders 43.5%, users 23.4%, notes "about two-thirds / a third" of the good), blocked by finding 1.
- Preflight: 1 blocking (finding 1); lows are simulation notes, the stale generated file and typed-row prose notes (pre-existing, untouched).
