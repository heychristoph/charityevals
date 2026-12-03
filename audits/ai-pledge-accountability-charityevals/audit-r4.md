# Audit: ai-pledge-accountability-charityevals, round 4
Result: 0.3040 ced/$ = 3.471e-5 years of healthy life per 1,000 dollars (range 0.000–3.013e-4, 20% of draws at or below zero, as audit-model prints them: the page's; generated/distributions.json is out of date, so the range is audit-model's own run); cause median 1.676e-4 (×0.21). Verdict: fix needed.
Model-sha: f7b93f57d9e420c7dc496a3edd695f68dde8adb3ede01eae7719b9784ddab222
Rules: 0.7.1
Scope: a scoped verification of the steelman route audit's changes (working tree against HEAD cbffbb50; the file was also re-serialised, and a key-sorted diff shows only these changes): a new `routes` list (13 entries), `gaps` rewritten to one entry per route, a new side-effect row `se_pressed_pledges_share` {0, 0.06, 0.15} added to `unmodelled_benefits_adj`, and the write-up's route table, version and ceiling paragraphs. The idea is the owner's row in inventory/ideas-2026-11.md ("AI tracks food companies' cage-free and broiler pledges across countries, drafts follow-ups and progress reports, and hands laggards to human campaigners"); the version modelled (cage-free, Asia-Pacific and Latin America, the unpressed long tail) is as passed in round 3.
Preflight: pass (no blocking line). Lows: the route "Information value ..." has no share; the simulation is out of date; the write-up types "-10%" for se_leakage_share.
Previous round: round 3 passed with one low, fixed and restamped 1 Dec 2026.

**What changed, checked.**
- *Result.* 3.268e-5 → 3.471e-5 (+6.2%), exactly (1 + 0.03) / (1 − 0.03): the side-effect sum goes from 0.05 − 0.10 + 0.05 − 0.03 to that plus 0.06. A scratch run with the share at 0 returns 3.268e-5.
- *The new row's anchor.* "the range of the added share when a consultation is already answered, in the site's consultation idea": ai-consultation-engagement-charityevals `added_share_when_answered` {0.05, 0.2, 0.4}, a judgment about a second evidence-based submission. Verified as quoted; it is an analogy, which the row says ("no anchor for the added share").
- *Inflation against the stated estimate.* The stated steps do not reproduce 6%: "pressed half's hens × pressure × 0.2 × follow_up_vs_campaigner ≈ a tenth of the own branch's counterfactual" gives 0.2 at equal hens (a tenth only if the pressed half gets the automated part alone, 0.2 / 0.44 = 0.45, which the text does not say), and "about half its share" then gives 10% or 4.5%. 6% sits between the two readings, so it is not inflated past its estimate; but the estimate leaves out the factor that sets the route's size (M1).
- *Routes against gaps.* One `gaps` entry per catch-all and left-out route, figures matching. Shares are consistent with sizes over about 1.52 (main route 1.0).
- *Write-up.* The route table matches `routes`; side effects name the new share; no typed result in the new text and no peer comparison. One stale bullet (L1).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| M1 | medium | missing-route (sizing) | `se_pressed_pledges_share`; routes "Letters and scorecards add pressure to pledges other groups already press" | The quick estimate is made in pledges, as if a pressed pledge had the hens of an unpressed one. The model says the opposite: the pressed half is where the larger companies are ("by hens it is less, which hens_per_pledge carries", `share_not_pressed_by_others`; "The largest pledges ... are pressed by the groups above and left out", `hens_per_pledge`). The only count in the model's own reference class for larger firms is Sinergia's three national firms, about 42,400 hens each, 7.4× the long tail's 5,750, and multinationals' regional gaps are larger again (Unilever's 4.9 million across three regions). At 42,400 hens and the row's own best added share (0.2), with the automated part only (no escalation on these pledges) and half the credit, the route is 7.4 × 0.2 × 0.45 × 0.5 ≈ 0.33 of the main route, not 0.06. At an added share of 0.05 it is ≈ 0.08. The route is real in the model as costed: `letters_per_pledge_year` sends letters to "each pledge not yet kept", and `pledges_monitored` covers every pledge, although the write-up says the charity "presses only the pledges no one else follows". | rows cited; scratch runs below | Redo the quick estimate in hens: hens per pressed pledge {42,400 (Sinergia's national firms, the low end), best about 60,000, high 150,000+ for multinationals' regional gaps}; the added share of a second, non-campaigning sender on a company already being campaigned on, judged lower than the consultation analogy's 0.2 because a letter from a sender without a campaign record can backfire where a campaign is under way (Lee and Singh 2023, already cited in `automated_follow_up_vs_campaigner`): 0.05 (0.01 to 0.2); × `automated_follow_up_vs_campaigner` / `follow_up_vs_campaigner` (no escalation) × half the credit. That gives about 0.12 (60,000 / 5,750 × 0.05 × 0.45 × 0.5), from 0.02 (42,400 hens, 0.01) to about 1 at the extreme (150,000 hens and the analogy's 0.2): set `se_pressed_pledges_share` {0, 0.12, 0.6} with this arithmetic in the explainer and route note (it stays under a fifth of the total, so a share is right), and either say in the write-up that letters go to every unkept pledge, or stop the letters to pressed pledges in `letters_per_pledge_year` and keep only the scorecard in the route. | 0.06 → 0.12: +5.8% (scratch: 0.084 gives +2.3%, 0.2 gives +13.6%, 0.335 gives +26.7%) |
| M2 | medium | missing-route / one consistent way | routes "Governments and courts use the tracker as evidence for cage-free laws or enforcement"; `se_spillover_share`; gap "Supply-side spillover ..." | The route is ruled out as "the same change as the spillover share", but its own quick estimate is 1.5× the modelled hens (0.5% chance × 10% credit × 145M caged hens), while the spillover share holds 5% for supplier spillover and laws together; the gap and the write-up tell readers a law "would be far larger than the modelled hens". Either the estimate holds, and a route of a fifth or more cannot sit in a catch-all (common-misses 8), or it does not, and the text must not say so. The estimate's 10% credit is the outlier: the family puts the whole 2015-16 pledge wave's contribution to cage-free laws (Proposition 12, Question 3) inside a 10% spillover share (the-humane-league-charityevals-owa-grants `se_spillover`; THL corporate campaigns and cage-free-outreach-asia `se_spillover_share` 0.1, 0 to 0.3), so one tracker's credit for a law is far below 10%. | routes note; peers' rows | Replace the quick estimate with one in line with the family: credit about 1% (0.1% to 5%) of a law the tracker's data helps, 0.5% × 1% × 145M ≈ 7,300 hens, about +15% of the main route (+1% to +80%). Keep the route ruled out as the spillover share's change, raise `se_spillover_share` to the family's {0, 0.1, 0.3} since it now carries laws as well as suppliers, and drop "far larger than the modelled hens" from the gap note and the write-up's table. (If the 1.5× is kept instead, the route must be left out with a corporate-campaign template proposal and `pending`, since no model of the family counts a law from its own pledge data.) | +4.9% (scratch: spillover 0.1 gives 3.639e-5) |
| L1 | low | presentation | write-up "What isn't modelled", "Pledges others press, and the asymmetry" | Says a pressed pledge "is taken out of the reach in full"; it now gets `se_pressed_pledges_share`. | write-up | Add "(apart from the side-effect share for the added pressure, {{row:se_pressed_pledges_share}})". | 0 |
| L2 | low | structure | routes "New pledges won by the follow-up or the scorecards" | Left out with a reason that is a ruled-out one ("a different programme"), and the write-up's version paragraph treats it as a version. Its size (+10% to +20%, no anchor for pledges won) fits left-out, but the decision and the reason should agree. | routes; write-up version paragraph | Keep it `left-out` with the reason "no anchor for the pledges won", or make it `ruled-out` as "version: campaigning for new pledges" with its quick estimate; say the same in the write-up. | 0 |
| L3 | low | structure | routes "Information value ..."; write-up | No share (preflight low); the write-up types "-10%" for se_leakage_share (preflight low). | preflight | Give the share from a one-line estimate or say why it can't be sized; use {{row:se_leakage_share}}. | 0 |
| L4 | low | source | routes "Governments and courts ..." | 145M caged hens is used for Brazil there and "about 170 million hens" in the gap; neither is sourced in the model. | routes note, gap note | Cite the source (e.g. ABPA's flock count and a caged share) or drop the number with M2's fix. | 0 |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| se_pressed_pledges_share | models/animal-welfare/ai-consultation-engagement-charityevals.json, `added_share_when_answered` | verified (in-site analogy) | {0.05, 0.2, 0.4}: "a second evidence-based submission adds a little ... a fifth of the win, from 5% to 40%". |
| M1 hens ratio | hens_per_pledge row (Sinergia's three national firms 127,153 hens, verified in round 2) | verified in round 2 | 42,400 per national firm against 5,750 for the modelled tail. |
| M2 family rule | THL corporate campaigns, THL OWA grants, cage-free-outreach-asia models, `se_spillover`/`se_spillover_share` | read | 10% (0 to 30%), laws made easier included. |
| Owner's idea row | inventory/ideas-2026-11.md line 87 | read | Cage-free and broiler pledges, follow-ups, progress reports, laggards handed to campaigners. |

## Routes
My list, made from the owner's row and the lenses before reading `routes`:

| Route (my list) | Quick estimate | In the model? | Status |
|---|---|---|---|
| Companies with unpressed pledges switch sooner after AI follow-up | the main route | yes | modelled |
| Laggards handed to human campaigners (escalation) | inside the main route (`escalated_share`) | yes | modelled |
| Progress reports and letters add pressure to pledges others already press | +2% to +27% (hens-weighted; M1) | catch-all 6% | gap in sizing (M1) |
| Other groups use the open database to target their work | +5% to +10% in pledge terms; larger in hens | catch-all 5% | holds, same hens caveat as M1 (the two share the pressed half; size them together) |
| Laws or enforcement built on the tracker's data | +1% to +80%, about +15% at a family-consistent credit | ruled out into spillover 5% | M2 |
| Supply-side spillover to buyers without pledges | ~+5% | catch-all | holds |
| New or reinstated pledges | +10% to +20%, no anchor | left-out | holds (L2 on wording) |
| Investors' and lenders' screens | a few percent | left-out | holds |
| Movement funders' allocation | ~+1% | left-out | holds |
| Information value: whether automated accountability works | unsized | left-out | holds (L3) |
| AI-first template reused by other charities (field and precedent) | unsized, same change as information value | not named | low; covered by the information-value route |
| Harm: leakage | −10% (shared) | catch-all | holds |
| Harm: wrong AI scores, mass letters harden companies and partners | −3% plus the AI row's low end | catch-all | holds |
| Harm: letters crossing partners' live negotiations on pressed pledges | part of M1's added share (can be negative) | not separate | folded into M1's fix (low end 0.01) |
| Version: broiler (BCC) pledges too, as the owner's row names | a few percent (few regional BCC pledges, fulfilment 0.30) | ruled out, gap | holds |
| Version: every pledge worldwide | ~+3% in hens, less per dollar | ruled out | holds |

## Drivers
1. `chicken_vs_person` (shared slider).
2. `mobiliser_share`, `win_years_counted`, `daly_per_sad`, `missing_data_discount` (shared).
3. `pressure_share_not_yet` (judgment, anchored on (0.92 − 0.77) / 0.92).
4. `hens_per_pledge` (judgment from a numbered reference class, 3,400 to 30,000).
5. `automated_follow_up_vs_campaigner`, `pledges_unfulfilled`, `share_not_pressed_by_others` (judgments). The new share is not a top-10 driver at 0.06; at M1's fix it stays outside the top 10.

What would most improve the model: a count of the unkept pledges in the two regions by company type and hens (Chicken Watch's tracker, by hand), which would set both `hens_per_pledge` and the pressed half's hens behind M1.
