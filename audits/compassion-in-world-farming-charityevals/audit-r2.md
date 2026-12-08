# Audit: compassion-in-world-farming-charityevals, round 2 (scoped verification)
Result: 0.9101 ced/$ = 0.002414 years of healthy life per 1,000 dollars (range 0.0006996–0.009073, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.001206 (×2.00). Unchanged from round 1. Verdict: pass.
Model-sha: fd133aebafd3a0fe93bbf222358cf2a7845a967a5d5400b3b6dbdb93ad7de0bb
Rules: 0.9.1
Scope of this round: round 1's high and medium findings and the changes made for them (commit bfd40472), plus any new high or medium those changes introduced. The new model compassion-in-world-farming-charityevals-other gets its own full audit; here only its coverage of the line and the overlap with this model are checked.
Preflight (/tmp/build/compassion-in-world-farming/preflight-r2.txt): pass; the one low (generated/distributions.json out of date) is known. audit-model: 0 findings, invariants clean.
Previous round: audit-r1.md (1 high, 1 medium, 3 lows).

## Round 1 findings
| # | Severity | Finding | Status | Evidence |
|---|---|---|---|---|
| 1 | high | Other campaigns (40% of charitable spending) unmodelled | resolved | charities/compassion-in-world-farming.json `other-campaigns` now has `models: ^compassion-in-world-farming-charityevals-other$`, $6,085,329 = 0.4 × £11,547,113 × 1.3175. That model's cost is `program_expenses × @compassion_in_world_farming.other_campaigns_share` (0.4, 0.25–0.55) × overhead, the same base as this model's; the three shares' best guesses add to 100% (0.3 + 0.3 + 0.4). It has branches for every strand the round-1 finding listed: corporate fish, England and EU fish slaughter, octopus, CG2, END.IT/UN, BBFAW and finance. The "left-out" gap entry was removed from this model. |
| 2 | medium | Corporate fish policies not listed | resolved (the finding's second option) | The route is now listed `ruled-out`, with the reason: the Fish Programme's restricted fund and staff sit outside Food Business. `food_business_share`'s note says the same, and Note 15 lists the Fish Programme as its own fund. The other model credits the fish policies (`fc_` rows) with their cost in `other_campaigns_share`. This model never credited fish wins, so moving them introduces no double count. |
| 3–5 | low | — | done (not re-opened) | `se_spillover_share` no longer cites the EU cage-ban submissions. `bcc_chickens` explains 127m against 537m. The write-up records round 1. |

## New findings
| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | low | presentation | `routes` (corporate fish, ruled-out) | The note says the fish policies are modelled in the other model's "fishcorp_ rows". Those rows are named `fc_`. | Change it to "fc_ rows". | 0 |
| 2 | low | double-counting (guard) | the other model's BBFAW route | The BBFAW broiler branch (other model) and this model's ChickenTrack and commitment branches can touch the same large food companies. The other model's `bb_attribution_share_shared` (5%) explainer names ChickenTrack as credited here, but its route has no `overlap` entry. | Add an `overlap` sentence to the other model's BBFAW route (for its own audit). | 0 here |

No new high or medium. The other campaigns don't double count with this model: its branches are chickens (broiler commitments, ChickenTrack, China awards), and the other model's are fish, octopus, diet change and benchmark ratings, each with its own cost share.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| other_campaigns_share (shared, new) | https://opencharities.uk/ew/1095050/files/2026-03-31-accounts.md | anchor checked (round 1's reading) | Note 15 funds: Fish £727,927, END.IT £919,500, Octopus £114,442, BBFAW £112,260; CG2 £701,354. These match the round-1 extract. |

## Drivers
These are unchanged from round 1 (mobiliser_share, daly_per_sad, win_years_counted, missing_data_discount, chicken_vs_person, cn_hen_share).

Re-stamped (8 Dec 2026): round-2 low 1 fixed (route note names the fc_ rows); low 2's overlap sentence added to the other model's BBFAW route; write-up records round 2. Mechanical: headline unchanged, against HEAD.

Re-stamped (8 Dec 2026): source URL now the model's own page: the other-campaigns model, the largest line by dollars, is the charity's main page. Mechanical: headline unchanged, against 4a8c815c.

Re-stamped (8 Dec 2026), rule ecosystem-earth-systems: Rules 0.10.0 merged from main: the tonne conversion's tipping factor and species term (bridge rows only, via the rule scripts). Mechanical: headline 0.002414 → 0.002407 (−0.31%), 2 rows changed, against 6621ba98.
