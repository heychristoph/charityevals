# Audit: ai-liability-insurance-mandate-charityevals, round 9 (scoped verification of the round 8 fixes)
Result: unchanged from round 8 (0.004291 years of healthy life per $1,000; model values not edited, text and route shares only).
Verdict: fail (1 high)
Model-sha: b2cbf9088608b15b40277b9c182cc1847f7054ad1ca80de9005edc3ff404b5cd
Rules: 0.17.0
Scope: the uncommitted edits to the model and write-up since round 8 (git diff HEAD), against the round 8 findings.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | high | preflight | routes, "Harm: moral hazard, and cheaper cover that makes risky deployment easier" | Round 8 finding 2 is fixed in substance (capabilities route share now 35%, the others rescaled, write-up table updated), but the rescale makes preflight block: a catch-all route with 35% of the total must be its own modelled branch (common-misses 8; impact-routes.md section 3). New with this edit. | Set the route's decision to modelled (it is already computed in speedup_dalys, with its own rows), or keep the share under the catch-all limit by stating it as a share of the good (about 63%, sign negative) in a modelled route. | none |

## Checks
- Round 8 high 1 (range placeholder on capabilities_dollars_per_dollar): resolved; both the gaps note, route note and write-up now type the fact's range ("from $0.02 to $3"), no `{{range:}}` on that row remains.
- Round 8 medium 2 (stale share): the share is now 35% and rows rescaled (52 / 2.5 / 1 / 8 / 35 / 1), table matches the model; the new write-up bullet says about three-fifths, which matches 24.57/39.15. Blocked only by finding 1.
- Round 8 low 3: not touched; stays low.
- Preflight: 1 blocking (finding 1); the rest low simulation notes and the stale generated file. Other edits (pol_p_success placeholders, headline sentence) read correctly.
