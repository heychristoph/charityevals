# Audit: animal-equality-charityevals, round 3
Result: 0.2169 ced/$ = 0.001283 years of healthy life per 1,000 dollars (range 1.535e-4–0.006925, 1% of draws at or below zero); cause median 0.001059 (×1.21). Verdict: pass.
Model-sha: c37d2a2cee6d2d0b7d1537ac6b1faf1b0a4ee452b80fef760b990d23e7d4cb91
Rules: 0.15.3
Scope: unchanged from round 2 (corporate campaigns of the whole network, 2025; cost $3,320,916 × overhead 1.216). This round checks `git diff d4d0e604..994adece`. This model's diff touches only text: the note of the gap "Investigations' effects beyond the campaigns", the note of the route of the same name, and the write-up. No value moved. The result is the same as in round 2 (0.001283).
Preflight: passes (no blocking line). The medium lint `shared implementation_adj` is still the checked false positive of round 1. Low: simulation out of date.
Previous round:
- #1 high (Humane World's typed 11M duplicated `@united_states.cage_free_hens_added_2025`): **resolved**. In humane-society-of-the-united-states-charityevals-farm-animals, `acc_switched_per_year` is now `"formula": "@united_states.cage_free_hens_added_2025"`, with no `value`, `kind` or `source` left. The fact holds the same numbers the row typed: 6,000,000 / 11,000,000 / 17,000,000, `estimate`, the same USDA source. Checks:
  - I ran `scripts/audit-model.ts` on the model as it stood at d4d0e604 and as it stands now. Both give the same headline (6.531e-4), the same page range (−1.963e-4 to 0.007443) and the same 14% of draws at or below zero.
  - Only the line "own ranges at their ends, shared facts at their best" differs. That is expected now that the count is a shared fact.
  - `npx vitest run src/engine/normalization.test.ts` passes (109/109), so the INV-4 line is gone.
  - The fact's explainer no longer says every reader takes the law share off. It now says "Animal Equality's model takes the shared law share off …; Humane World for Animals' model takes its own acc_pledge_share", which is true.
- #2 low (write-up wording): done ("Together, the round's fixes lowered the result by about a seventh (0.0015 → 0.0013)").

Humane World's re-stamp is **legitimate**. audits/humane-society-of-the-united-states-charityevals-farm-animals/audit-r6.md is a pass and its `Model-sha` (9ab7ab01…) is what `scripts/audit-receipt.ts` prints for the model now. The note says "headline unchanged, against 8b6a06ab", and my before-and-after run above agrees. The change keeps every value, which is what restamp.ts is for.

One thing outside this round's scope, not caused by this change. Preflight prints a blocking `high gaps` for Humane World's model ("no gaps list", Convention 14). The model had no `gaps` at d4d0e604 either, and its audit is at rules 0.14.0. That is for Humane World's next round, not this charity's PR.

Media-branch pointers. The new notes say that what investigations' viewers and readers eat is counted once, in the other-programmes model's media branch. I checked the other side:
- That model's `media_video_views` and `media_press_views` take all of the network's 7.7M video views and 79M press views.
- This model has no row that reads views or audiences. Its investigations enter only as part of the corporate wins (the Kansas pig farm behind the Ahold Delhaize policy, `pig_attribution_share_shared`).
- The diet-change model counts only Love Veg's site visits and cookbook downloads.

So nothing is counted twice. The pointer is accurate, and the gap's "beyond what viewers eat" now matches it. The write-up says the same and names no other charity. Preflight shows no `peer-mention`.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| — | — | — | — | No new high or medium. The changes are text only, and they agree with the other-programmes model's rows. | preflight; audit-model 0.001283 as in round 2 | — | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| @united_states.cage_free_hens_added_2025 (via Humane World's row) | facts/united_states.json | checked | Same value, range, kind and USDA source as the typed row it replaced. The source was verified in round 2. |
| gap and route notes (media views) | https://animalequality.org/2025-annual-impact-report/ | verified | "7.7+ MILLION VIDEO VIEWS", "79+ million Estimated views in the media". |

## Drivers
Unchanged from round 2: `daly_per_sad`, `mobiliser_share`, `missing_data_discount`, `chicken_vs_person` (shared sliders); `@cage_free_counterfactual.cage_free_accountability_counterfactual`; `@reform_speedup.pledges`; `@next_dollar.animal_equality`; `@coalition_credit.us_cage_free_pledges_animal_equality` × `@united_states.cage_free_hens_added_2025`.
