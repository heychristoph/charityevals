# Audit: high-impact-professionals-aim, round 2
Result: 0.0756 uov/$ = 12.7 years of healthy life per 1,000 dollars (range 7.8–23.3, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.730 (×17.4). Verdict: fix needed.
Model-sha: 5e087191f9d57b86f619207b72444055dd5ca79f84fc63aa465522d585e6b78c
Rules: 0.5.9
Scope: scoped verification (audit-cea, round 2): round 1's highs and mediums and the changes made for them (commit 011636d2 on the model and write-up, f6d76434 on the inventory; `git log -p 5a5870a7..HEAD`), plus anything new of high or medium severity those changes introduced. Lows are not re-opened. The scope of the model itself is as in round 1: AIM's 2021 "EA Meta: Earning to give +" year-3 leverage, theoretical (inventory index 28).
Preflight: pass (no blocking line; lows: generated/ stale, accepted for the batch). The round-1 prose low on "56%" is gone. `npx vitest run src/engine/theoretical.test.ts src/engine/normalization.test.ts`: 109 passed.
Previous round: 1 (high, inventory) resolved; 2 (high, comparators' own effect) resolved; 3 (medium, organisation_success label) **not resolved**; 4 (medium, the '+' work) resolved.

## Round-1 findings

**1 (high, inventory): resolved.** inventory/ambitious-impact-models.json index 28 now has `status` "imported (2026-12-01: every AIM idea estimate shown on the Ideas page, never ranked)", a `theoretical` string with the https evidence (HIP's 2025 report), and a `note` that describes the bridge we use (year-3 leverage, shared money-moved rows, global-health destinations, shared success chance). theoretical.test.ts's inventory test passes. (`published` there is still "2021": round-1 low 5, not re-opened. Release 0.5.9 says "source.published the report's month", so "2021-01" in both places is a one-line fix worth making.)

**2 (high, comparators' own effect): resolved.** `comparators_own_effect` = `@meta.own_effect_share` (`published: 1`) multiplies the TLYCS, REG and OFTW terms in all six `ratio_lev_*` formulas (year 1 and year 3, Vaidehi, Joey and Sam). The industry average and GWWC are left gross, as prescribed. The evaluator view still reproduces every `expected` (preflight). With the step undone in a scratch copy the result is 19.5, so this step alone takes it from 19.5 to 12.7 (−35%), as round 1 estimated. The explainer states the change for consistency and names 2.8. Nothing new: the shared fact is read and not retyped, and the step is applied once (comparators' ratios only; the new organisation's own money moves through `new_money_share` and `mobiliser_share` as before).

**3 (medium, organisation_success label): not resolved.** The row is now labelled "Chance this new fundraising organisation gets established". That is a second wording made to get past INV-23, and like the first it also gets past INV-12:
- INV-12's ORG_SUCCESS (`invariants.ts:986`) doesn't match it. I tested this in a scratch copy of the repo: with this label and `organisation_success` typed as 0.5, preflight passes. With the label "Chance the new organisation succeeds", the same 0.5 gives a blocking INV-12 line. So the check that a meta organisation's success chance reads `@meta.success_chance_new_org` no longer sees this row. It reads the fact today only because nobody has changed it.
- No label can satisfy both checks. Each of ORG_SUCCESS's two alternatives ("probability of success"; "chance [that] [the] [new] organisation|charity|evaluator succeeds") is also a match for WON_REFORM's first alternative (`(probability|chance|likelihood)` then, within 60 characters and no full stop, `success|succeed…`). Any label INV-12 sees will fire INV-23. Tested: "Chance the new organisation succeeds", "Chance that the new organisation succeeds" and "Probability of success" each match both. So a waiver is the only route.
- **The waiver doesn't need invariants.ts.** `applyWaivers` applies src/engine/normalization-waivers.json to every invariant in `checkAll`, INV-23 included. Both normalization.test.ts and scripts/preflight.ts read that file. It is the file for "flags checked by hand and found not to be violations". This batch already edits it (76179ca3, c583a004, 019157ee). I tested this in a scratch copy: restored label plus the waiver below gives a preflight pass (no blocking line) and normalization.test.ts passing (103/103).
- So the interim label is not acceptable: a fix that keeps both checks working is available inside this batch. It is also a third label for the same shared row across meta models (cearch-aim: "Chance the new organisation succeeds"). Fix: finding 1 below.

**4 (medium, the '+' work): resolved.** `plus_work_share` is a ranged judgment (0.05 / 0.2 / 0.37, `domain: share`, `side_effect: "added"`, `published: 0`). It is anchored on Main Calculations A64:D69: I checked the xlsx's cached values, "Other impact (20%)", with movement building 0.10, coordination 0.05, outreach 0.01 and retention 0.10. It is added in `raised_per_donor_dollar` as `(1 + side_effects_share + plus_work_share)`. The side-effects explainer now leaves the '+' to its own row, so it is not counted twice. Effect: 10.6 without it, 12.7 with it (+19%), as round 1 estimated. Nothing new at medium or above: the 5% shared share and the 20% are separate questions. The '+' value scales with the donations' net value at the mobiliser's share, which is what "as a share of the donations' value" says. Tagging it as a side effect means the side-effects slider at 0% drops it too. That fits 2.16 ("effects on other outcomes", "unmodelled-benefit shares"), and round 1 prescribed it.

**Peers.** 17.4× the ranked global-health median (audit-model's far-above line). Round 1 traced this gap: a meta charity's leverage of about 5.9 × 0.96 × GiveWell's Top Charities at the mobiliser's share. The part that round-1 finding 2 explained is now fixed. The changes introduced no new gap. Traced, so no finding.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | structure | organisation_success (round-1 finding 3, not resolved) | The new label "Chance this new fundraising organisation gets established" evades INV-23 and INV-12 alike. INV-12 no longer checks that this success chance reads the shared fact: a typed 0.5 passes preflight under this label and blocks under the site's. No label satisfies both checks: every ORG_SUCCESS match is a WON_REFORM match. The waiver file the batch already edits covers INV-23. | invariants.ts:986 (ORG_SUCCESS), 1830 (WON_REFORM), 1899-1915 (applyWaivers); scripts/preflight.ts:105; normalization.test.ts:21-22; scratch-copy runs above. | Restore `organisation_success.label` to "Chance the new organisation succeeds" (cearch-aim's, the site's). Add to src/engine/normalization-waivers.json a new key `"INV-23": { "high-impact-professionals-aim win_years_counted": "Money moved by a fundraiser for people who earn to give: its chance of success is the new organisation's (@meta.success_chance_new_org, checked by INV-12), valued by the shared money rows (2.8); no law, regulation or pledge is credited for a number of years (as cearch-aim and better-futures-guide-aim in WON_REFORM_WAIVERS)." }`. When src/engine/invariants.ts is unfrozen, the coordinator may move it into WON_REFORM_WAIVERS. normalization.test.ts's stale-waiver test will then require deleting the JSON entry. | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| plus_work_share | sheet 1KLwZ4zo... (xlsx, cached values), Main Calculations A64:D69 | verified | "Other impact (20%)"; D66:D69 0.10, 0.05, 0.01, 0.10. |
| comparators_own_effect (inputs ratio_tlycs_y3, ratio_reg_y3, ratio_oftw_y3) | sheet, Ratio Approach A41:F43 | verified | 9.0, 16.86, 3.55 with their source links; the industry average (5.0) and GWWC (6.0) left gross. |
| comparators_own_effect | facts/meta.json own_effect_share | verified | Read as the shared fact, not retyped. |

## Drivers
1. `mobiliser_share` (shared slider, 2.1–42.2): judgment, the site's.
2. `missing_data_discount` (shared, 2.5–25.3): judgment, the site's.
3. `estimate_age_discount` (2021 estimate): shared.
4. `daly_per_child_death` / `discount_rate` via the destinations (GiveWell's Top Charities live).
5. `plus_work_share` (11.2–14.4) and `@meta.own_effect_share` (11.2–14.1): the round-1 fixes. One is a judgment anchored on AIM's own heading, the other the shared fact.

What would most improve the model: restore the shared label and waive INV-23 in normalization-waivers.json (finding 1). Then the model passes.
