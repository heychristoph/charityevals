# Audit: footpad-burn-turkeys-charityevals, round 3
Result: 0.7639 ced/$ = 8.720e-5 years of healthy life per 1,000 dollars (range 0.000–0.006059, 80% of draws at or below zero, as audit-model prints them: the page's); cause median 2.199e-4 (×0.397). Verdict: fix needed.
Model-sha: ab61e4b525a0bc613b8b9851c1bea3f59ed2be1cc08538089e65aa581f190722
Rules: 0.5.12
Scope: round 3 is a scoped verification of round 2's mediums and the changes made for them (`git diff d0f5cffc 76df3b20`: the model, the write-up and audits/versions.json), plus any new high or medium those changes introduced. The idea, its programme and its budget are unchanged ($1.73M over five years; Ambitious Impact's 2020 campaign, with the ask made concrete as the American Humane plant benchmark).
Preflight: pass (no blocking line). Lows: the per-turkey fact swings the result ×0.027 to ×3.5 (a real judgment range, waived as in rounds 1–2); generated/distributions.json and usage.json are stale (`npx tsx scripts/summaries.ts`, the builder's).
Previous round:
- 1 (medium, the write-up's sign sentence): not resolved. The slowdown half is now right: at 0.48 years alone the loss takes about three-fifths of the gain (4.326e-5 against 1.072e-4 with no loss), "most of it". A high slowdown on a high overlap does turn the result negative (-1.059e-4). The loss at the defaults is 18.7% of the gain, "about a fifth". But the other half is now wrong. With the overlap lowered from 0.1 to 0.075 (medium 2's fix), the low end of the turkey figure (0.25) no longer turns the result negative. It leaves it at +2.354e-6 (the loss takes about nine-tenths of the gain). Carried as #1.
- 2 (medium, `bcc_overlap_share` unanchored): resolved. The fix took round 2's fallback for a volume that can't be read: the middle of the span (7.5%), said to be unanchored, set against ChickenTrack as a floor, and with the unsourced producer names (Cargill, Foster Farms) dropped. Perdue alone is named, and it is sourced on the BCC page. ChickenTrack's figure was checked here through a second source (below): the CIWF PDF itself returned a Vercel bot check (HTTP 429), which was not bypassed. 142 million ÷ 9.4 billion (the model's `us_broilers_per_year`) = 1.5%, as stated. The range of 0.02–0.25 sits above that floor. The write-up now says "under a tenth".
- Lows 3–6: fixed. The `sads_per_animal_year` explainer says 37 in 100 plus moderates. Coverage is 0.3 × 0.557 × 0.97 × 0.25 = 4.05%, against AIM's 7.6% × 82% = 6% and 20% × 82% = 16%. The resource title is fixed. On the gap share, a scratch run with `other_litter_gains_share` at 0 gives 6.934e-5, so the gap is 20.5% of the result (0.2). Against AIM's 7.7 days, 1.2 × 1.2 = 1.44 days is 0.19 ("about a fifth").
- Also checked: `source.url` is now the model page (charityevals.org/footpad-burn-turkeys/footpad-burn-turkeys-charityevals), the pattern other multi-model charities use. The rules release 0.5.12 is listed in audits/versions.json, and its sha matches the tracked rules (the rules test in src/engine/audit-receipts.test.ts passes).

Effects: each change was made alone in a scratch copy (or a scratch facts directory for the shared figure) and re-run through `scripts/audit-model.ts`. The point is 8.720e-5.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | presentation | write-up, "What drives the result" (round 2's #1, made wrong again by the overlap change) | "...with a high overlap as well, or with the low end of the turkey figure, the result turns negative." At the low end of the turkey figure, the result is still positive. It is +2.354e-6, about 3% of the best guess, because the broiler loss is smaller at the new overlap of 0.075. At round 2's 0.1, the same end gave -4.305e-6. A donor is again told that one judgment alone flips the sign. "How this model was checked" then calls the sentence "now corrected". | audit-model tornado: `@sad_factors.sads_per_turkey_footpad_standard` 0.25 → 2.354e-6, confirmed with a scratch facts directory at 0.25 (2.354e-6). Scratch runs: no loss (overlap 0) 1.072e-4; slowdown 0.48 alone 4.326e-5; slowdown 0.48 with overlap 0.25 -1.059e-4. | "At the defaults the broilers' loss takes about a fifth off the turkeys' gain; at the high end of the slowdown about three-fifths, and at the low end of the turkey figure nearly all of it; with a high slowdown on a high overlap the result turns negative." | none |
| 2 | low | source | `bcc_overlap_share` explainer | The explainer marks ChickenTrack's figure as a search summary "to check against the report". A second source states it: Provisioner Online quotes CIWF, "More than 140 million birds are set to benefit from Compassion in World Farming's U.S. Working Group for Broiler Welfare alone". That figure is the working group's members, not "the companies reporting to it" as a whole (52 companies report). | provisioneronline.com article (fetched); the CIWF PDF returned a bot check (HTTP 429). | Cite the Provisioner article beside the report and drop "to check". Write "through the members of its US Working Group for Broiler Welfare". | none |

Checked and not found to be problems:
- The overlap's new best guess (0.075) is round 2's fallback (half × 0.15), with the factor said to be unanchored. Its range (×1.17 at 0.02, ×0.47 at 0.25) is a real judgment spread above the ChickenTrack floor.
- The write-up's other overlap mentions read the row ({{row:bcc_overlap_share}}, {{range:bcc_overlap_share}}). "Under a tenth of US broilers" matches 7.5%.
- No other text was made stale by the overlap change. The summary and story read rows. The gaps entries carry no broiler share.
- The site text makes no comparison with other charities or peers. AIM's result is still "higher than ours".

Peer position: ×0.397 of the cause median, inside the band. The rise from round 2 (8.055e-5 → 8.720e-5, ×1.08) comes from the lower overlap alone (0.1 → 0.075).

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `bcc_overlap_share` (ChickenTrack floor) | https://www.ciwf.com/media/7457132/ciwf_chickentrackreport_2023_usa_final-spreads.pdf | unreachable | Vercel Security Checkpoint (HTTP 429). Not bypassed. |
| `bcc_overlap_share` (second source) | https://provisioneronline.com/articles/116676-chickentrack-report-highlights-better-chicken-commitment-progress | verified | "More than 140 million birds are set to benefit from Compassion in World Farming's U.S. Working Group for Broiler Welfare alone." 142M ÷ 9.4B = 1.5% (#2). |
| `bcc_overlap_share` | https://betterchickencommitment.com/us/ | verified in round 2 | Quote unchanged; Perdue, the producer still named, is on it. |

## Drivers
1. `@sad_factors.sads_per_turkey_footpad_standard`: a judgment (0.25–3.6).
2. `$win_years_counted` (shared).
3. `chicken_vs_person` (shared slider).
4. `$mobiliser_share` (shared), then `engaged_share`: a judgment (8–60%).
5. `$daly_per_sad` and `$missing_data_discount` (shared). After them come `commitment_chance` (on AIM's joint figures), the broiler fulfilment rate, `bcc_overlap_share` (unanchored above the ChickenTrack floor) and `bcc_years_slowed` (on AIM's anchors).

What would most improve the model: fix the write-up's sign sentence (#1), the one open medium. After that, the same as before: plant footpad-score data from a company would replace the largest judgment, and named buyers' chicken volumes would anchor the overlap.
