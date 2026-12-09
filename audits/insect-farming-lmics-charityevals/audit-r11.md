# Audit: insect-farming-lmics-charityevals, round 11
Result: 4.864 ced/$ = 0.01290 years of healthy life per 1,000 dollars (range 0.000–0.1812, 21% of draws at or below zero, as audit-model prints them: the page's); cause median 0.001145 (×11.3). Verdict: pass.
Model-sha: d49248c49e30f380e6e33057e6e24b52f53c1bdc7ae7e83c9482ea360cfc4249
Rules: 0.8.0
Scope: a scoped verification round (audit-cea "Round 2 and later") of an idea model: one new advocacy group that explores Kenya, China and Vietnam and works in the one it picks (pick weights China 0.7, Vietnam 0.3, Kenya 0 at the best guesses). Checked: round 10's one medium and the builder's change for it (commit af24c701: `beneficiaries` and `beneficiaries_note` in the model and the OURS entry of scripts/beneficiary-countries.ts). The model's computed rows, write-up, facts and waivers are unchanged since round 10 (same Model-sha; af24c701 touched no insect write-up, fact or waiver line). headlines.ts prints 0.0129016, the same as round 10.
Preflight: pass (no blocking line). Lows only: the welfare-range swing, stale generated/distributions.json and usage.json (`summaries.ts` not run by auditors, per the brief).
Previous round: 1 (medium, beneficiaries split evenly over three candidates against the share-of-result rule): resolved. Earlier highs and mediums were resolved in round 10 and are not re-opened.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | write-up "Biggest uncertainties", "The pick", "What drives the result" | Round 10's lows 2–4 (the 3% crossover wording, "China is picked … of the time" read as a pick frequency, Vietnam's share slowed missing from the drivers) are still in the write-up. Lows never re-open a round. | writeups/insect-farming-lmics-charityevals.md l. 39, 68 | As in round 10's findings 2–4. | none |
| 2 | low | plausibility | audit-model "far-above" (11.3× the cause median) | Row found in rounds 9 and 10: the count of larvae under the shared BSF SADs and welfare range. Not a model error; never in site text. | audit-model | none | — |
| 3 | low | generated | generated/distributions.json, usage.json | Stale (preflight). | preflight | Run `npx tsx scripts/summaries.ts` once fixes land (not by auditors). | none |

## Round 10 findings, checked

- **1 (medium), resolved.** The OURS entry is now `{ CHN: 0.75, VNM: 0.25 }`, note "Our idea model, by share of the result at the defaults: the countries picked at the best guesses, China (a research partner on safety standards for larvae reared on kitchen waste) and Vietnam; Kenya is ranked last and never picked at the best guesses." The model file carries the same two fields (`{"CHN":0.75,"VNM":0.25}`), so the script was run for it; `beneficiary-countries.ts --check` does not list this model among the files that would change. The shares match the result at the defaults: China 0.7 × 5.189 = 3.633 (74.7%), Vietnam 0.3 × 4.102 = 1.231 (25.3%) of 4.864 ced/$, rounded as the sibling models round. Same rule as welfare-technology (the I11 reference model) and juvenile-fish-welfare. The note's wording (Kenya ranked last, pick weight 0) matches `ken_pick_weight` 0 and the write-up.

## New problems from the fix

None. The change touches only the reader's distance weight (`$home_country` on); the result at the defaults is unchanged (0.0129016). No unit, sign, double counting, side-effect or pick-mechanics row changed.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| (none new) | — | — | The fix rests on the model's own branch results, no new source. Round 10's sources unchanged. |

## Drivers

1. `@welfare_ranges.black_soldier_fly_vs_chicken` (shared estimate; ×0.03–×15).
2. `@sad_factors.sads_per_farmed_bsf_larva` (shared judgment).
3. `mobiliser_share`, `win_years_counted`, `daly_per_sad`, `missing_data_discount` (shared sliders).
4. `chn_p_success` (judgment anchored on the overseas NGO law, MARA's target and a reference class) and `vnm_share_production_slowed` (judgment; its high end puts Vietnam first).
5. `chn_growth_by_effect_years`, `chn_share_production_slowed` (judgments).

What would most improve the model: as in round 10, a sourced count of Vietnam's larvae output and of how near capacity Entobel runs.

Re-stamped (4 Dec 2026): Pick weights of three candidates from a unique rank, ties to the first listed (Codex review of PR 106); values at the defaults unchanged. Mechanical: headline unchanged, against HEAD.

Re-stamped (4 Dec 2026): Name-only change: the short name the Ideas page lists the idea by (at most 45 characters, main's rule), chosen to cover every version the model explores; no formula, value or other text changed. Mechanical: headline unchanged, against HEAD.
