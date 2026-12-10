# Audit: ai-liability-insurance-mandate-charityevals, round 8 (scoped verification of the merge of rules no-staff-alumni/talent-to-labs with reform-speedup)
Result: 0.004291 years of healthy life per $1,000 (receipt basis 0.006883; range -0.39 to 0.0047, 94% of draws at or below zero, as the builder reports; speedup_dalys -24.57 against 39.15 before it, so the push takes 63% of the good).
Verdict: fail (1 high, 1 medium)
Model-sha: 96254aec1a5917f83995ebd0f461259089b126cc06569995a06fe366a4b39121
Rules: 0.17.0
Scope: text only (summary, story, gaps, routes, write-up) against the merged model, after the builder's write-up fixes (/tmp/merge-fix/ai-liability-insurance-mandate-charityevals.md).

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | high | preflight | capabilities_dollars_per_dollar | Preflight blocks: `{{range:capabilities_dollars_per_dollar}}` (docs/prose-numbers.md): the row reads a shared fact, so it has no range of its own. Used in the write-up (the builder's new "What drives the result" bullet) and in the gaps note (the model's own text, as on main). | Replace each `{{range:...}}` with the shared fact's range typed in words ("0.02 to 3 at the shared policy figure's range") or drop it; keep `{{row:...}}`. | none |
| 2 | medium | stale share | routes (moral hazard and cheaper cover), write-up route table | Route share 2% for the push to AI capabilities, but the model now takes back 63% of the good (speedup_dalys -24.57 vs 39.15); the write-up says "about three-fifths" two sections below its own 2%. A reader of the table is misled about the largest harm. | Set the route's share and the table's "Rough share" to about -60% (a share of the good, sign negative) and rescale the other shares (policy 62%, cap 10%, catch-all 3%) as shares of the net or label them "of the good before the push". | none |
| 3 | low | text | fb_share_working, routes overlap | Carried over from round 7: the unused-row explainer ends with the template's "Name the survey."; the staff route's overlap wording. | Drop the sentence; overlap "Their later work is not counted here." | none |

## Checks
- Preflight: 1 blocking (row 1); lows are simulation-sensitivity notes and the stale generated file.
- Typed numbers: pol_p_success 8% (2% to 25%), the stale typed "6%" now a placeholder; range -0.39 to 0.0047 contains the result 0.004291; "from below zero ... to a little above it" matches 94% of draws at or below zero; 63% = 24.57/39.15 ("about three-fifths") correct; the rest are placeholders.
- Rules: no staff-alumni route counted (route left out with share 0, gap, write-up bullets all say not counted); no win-years slider named.
