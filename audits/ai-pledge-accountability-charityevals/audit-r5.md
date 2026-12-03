# Audit: ai-pledge-accountability-charityevals, round 5
Result: 0.3365 ced/$ = 3.841e-5 years of healthy life per 1,000 dollars (range 0.000–3.463e-4, 20% of draws at or below zero, as audit-model prints them: the page's; generated/distributions.json is out of date, so the range is audit-model's own run); cause median 1.676e-4 (×0.2292). Verdict: pass.
Model-sha: c5b48fa36889bad6dd1b1396bc439fa1b73c9472034fea0f95a611d68ddf773e
Rules: 0.7.1
Scope: a scoped verification of round 4's two mediums and the changes made for them (commit 566a2489 against feab0bed: `se_pressed_pledges_share`, `se_spillover_share`, the routes, gaps and write-up). The idea is the owner's row (inventory/ideas-2026-11.md line 87: "AI tracks food companies' cage-free and broiler pledges across countries, drafts follow-ups and progress reports, and hands laggards to human campaigners"); version unchanged (cage-free, Asia-Pacific and Latin America, the unpressed long tail).
Preflight: pass (no blocking line). Output:
```
medium shared-fact se_spillover_share: "Side effect: wider gains from the switches, as a share of the hens' gain" = 0.1 is typed into the-humane-league-charityevals-corporate-campaigns too (se_spillover_share): one figure belongs in a shared fact (facts/*.json, with its source and range) that both read; if they are different quantities, a waiver in src/engine/normalization-waivers.json, "shared-fact-pair": { "ai-pledge-accountability-charityevals se_spillover_share = the-humane-league-charityevals-corporate-campaigns se_spillover_share": "<why they differ>" }
low routes routes "Information value: whether automated accountability works": no share: give the route's share of the total from its quick estimate (.claude/skills/build-cea/references/impact-routes.md section 2)
low generated generated/distributions.json: ai-pledge-accountability-charityevals's simulation is out of date: run npx tsx scripts/summaries.ts
passes (no blocking problem)
```
The shared-fact line is new, introduced by M2's fix (finding 1 below).

Previous round:
- M1 (medium, `se_pressed_pledges_share` sized in pledges, not hens): **resolved**. {0, 0.12, 0.6}; the explainer and route note now work in hens: about 60,000 per pressed pledge (42,400, Sinergia's national firms, to 150,000+) ÷ 5,750 × a second sender's added share 0.05 (0.01 to 0.2, below the consultation analogy's 0.2 for the backfire risk, Lee and Singh 2023) × 0.45 (automated part only) × 0.5 = 0.117 ≈ 0.12, checked. The write-up now says letters go to every unkept pledge (summary paragraph "Where, and why", and the asymmetry paragraph, L1 fixed). Still a catch-all (share 0.074, under a fifth).
- M2 (medium, laws route ruled out on a 1.5× estimate): **resolved**. The quick estimate is now family-consistent (0.5% × about 1% credit, +15%, +1% to +80%); `se_spillover_share` is the family's {0, 0.1, 0.3} and carries laws; "far larger than the modelled hens" is gone from the gap and the table; the route stays ruled out as the spillover share's change, with an `overlap` note on the spillover route.
- Result 3.471e-5 → 3.841e-5 (+10.7%), the two fixes' +5.8% and +4.9% together, as round 4 sized them.
- Lows: L1 fixed; L2 fixed (left out "for want of an anchor for the pledges won", the same in the gap and write-up); L3 half open (information value still has no share; the "−10%" is now {{row:se_leakage_share}}); L4 fixed (145M and 170M dropped).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | normalization | se_spillover_share | Introduced by M2's fix: the family's 10% (0 to 30%) is now typed here as in the Humane League corporate-campaign, other-programmes, HSUS farm-animal and cage-free-outreach-asia models, and preflight flags the pair. No shared fact for it exists (facts/*.json has none), so this model follows the family as typed; here it also carries laws built on the tracker, so it is not exactly the same quantity. | preflight; grep of models for `se_spillover_share` | Add the waiver in src/engine/normalization-waivers.json ("the family's typed 10% for corporate cage-free spillover; here it also holds laws built on the tracker's data"), or, better, a template proposal to make the family figure a shared fact `@sad_factors.cage_free_spillover_share` read by all five models. | 0 |
| 2 | low | presentation | summary | "It counts only pledges no group already presses" is now not quite true: the main chain does, and the added pressure on pressed pledges is a 12% side-effect share. | summary; `se_pressed_pledges_share` | "Its main chain counts only pledges no group already presses; the letters' added pressure on the others is a side effect." | 0 |
| 3 | low | presentation | write-up "How this model was checked" | Rounds 3, 4 and this one are not recorded (the list ends at round 2), and round 4's two fixes raised the result about a tenth. | write-up lines 89–94 | Add rounds 3–5 in a sentence each. | 0 |
| 4 | low | routes | routes "Information value …" | Still no share (round 4 L3). | preflight | Give it a share from a one-line estimate or say "unsized" in the note and the write-up's table. | 0 |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| se_pressed_pledges_share (hens ratio) | hens_per_pledge row (Sinergia's three national firms, 127,153 hens) | verified in round 2 | 42,400 per national firm, the low end; the 60,000 best guess and 150,000 high end are judgments, stated. |
| se_pressed_pledges_share (backfire) | Lee and Singh 2023, as cited in `automated_follow_up_vs_campaigner` | verified in earlier rounds | Reason for the 0.05 added share below the analogy's 0.2. |
| se_spillover_share (family figure) | the-humane-league-charityevals-corporate-campaigns, cage-free-outreach-asia-charityevals, `se_spillover_share` | read | 0.1 (0 to 0.3) in both. |
| Owner's idea row | inventory/ideas-2026-11.md line 87 | read | |

## Routes
Round 4's list stands (made from the owner's row and the lenses). Changed statuses: the pressure on pledges others press is now sized in hens (+12%, 0 to +60%), "catch-all, sized"; laws built on the tracker are now sized consistently with the family (+15%, +1% to +80%) and held in the spillover share at the family's 10%, "ruled out as the same change, reason holds". The database route and the pressed-pledges route share the pressed half, with `overlap` notes on both (17% together, under a fifth). New pledges won (+10% to +20%, share 0.093) stay left out for want of an anchor, under a fifth. No route at a fifth or more is outside the main chain.

## Drivers
1. `chicken_vs_person` (shared slider). 2. `mobiliser_share`, `win_years_counted`, `daly_per_sad`, `missing_data_discount` (shared). 3. `pressure_share_not_yet` (judgment, anchored). 4. `hens_per_pledge` (judgment from a numbered reference class). 5. `automated_follow_up_vs_campaigner`, `pledges_unfulfilled`, `share_not_pressed_by_others` (judgments). The two side-effect shares are outside the top 12. What would most improve the model: a count of the unkept pledges in the two regions by company type and hens.

Re-stamped (3 Dec 2026): Value-preserving lows of the passing round fixed (wording, audit history); headline as the round printed it. Mechanical: headline unchanged, against HEAD.
