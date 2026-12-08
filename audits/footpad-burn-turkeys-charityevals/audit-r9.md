# Audit: footpad-burn-turkeys-charityevals, round 9
Result: 1.018 ced/$ = 0.002699 years of healthy life per 1,000 dollars (range 0.000–0.06721, 78% of draws at or below zero, as audit-model prints them: the page's); cause median 0.001187 (x2.274). Verdict: pass.
Model-sha: e8d75e9f7d682a1aa926d626ab8bc2bb78ac90a433dcc87912798a2cbae429f3
Rules: 0.9.1
Scope: scoped verification of round 8's one high and two mediums and the changes made for them (routes list, implementation_adj explainer, gaps note, write-up line). Idea model: a new US charity's footpad-standard campaign, as in earlier rounds. No formula or value changed: the result is the same 0.002699 as round 8.
Preflight: pass (no blocking line); one low: generated/distributions.json stale (`npx tsx scripts/summaries.ts`, the builder's).
Previous round: round 8 high 1 (no routes list) resolved; medium 2 (stale 30% in the implementation_adj explainer) resolved; medium 3 (stale 30% in the gaps note) resolved.

Check of the routes (my own list first, from the source's reasons and the lenses: turkeys spared footpad burn; other litter gains; broilers' pledges slowed; price and demand shift; growers' costs; spread to other companies and certifiers; no pledge or closure): the model's six entries cover all but the spread route, which `gaps` already names (finding 1). Shares sum to 1.00 (0.73 + 0.15 + 0.09 + 0.03), the two modelled harms are each under a fifth and the one catch-all (litter gains, 20% of the footpad gain) has a `gaps` entry starting with its name, as the reference requires. The two ruled-out entries carry reasons that name the row that counts the same change once (`implementation_adj`, the demand route, the shared success step). No two modelled routes end in the same change, so no `overlap` is needed. The modelled routes' `rows` all exist.

The explainer placeholder `{{row:implementation_adj}}` reads the row itself (`@sad_factors.commitment_fulfilment_broiler`, now 20%), so it cannot go stale; the text "below ACE's figure after the 2026 withdrawals" is right. The gaps note says 20%, from 8% to 40%, which matches the fact and the tornado's 0.08-0.40. The write-up states no rate and needs no change.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | missing-route | `routes` | The gap "Spread beyond the companies that pledge" (other companies copying the standard, certifiers tightening theirs; `partial`) has no entry in `routes`, though it is a field-and-precedent route. Not a blocking line (preflight passes) and it is already counted in the top of `engaged_share` and named in `gaps`. | model `gaps` vs `routes` | Add a route "Other companies and certifiers copy the standard" (sign good, decision catch-all or left-out with a rough share, note pointing to `engaged_share`'s high end), keeping the gaps entry. For the builder; does not re-open the round. | None (text) |

## Sources checked
None this round: no number, source or value changed since round 8, and the only changes are the routes list and text.

## Drivers
Unchanged: `sads_per_turkey_footpad_standard`, `win_years_counted`, `mobiliser_share`, `daly_per_sad`, `missing_data_discount` (all judgments); `commitment_fulfilment_broiler` (judgment, 8th). The model improves most by sourcing the per-turkey pain figure.
