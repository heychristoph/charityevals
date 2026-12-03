# Audit: rogue-incident-detection-charityevals, round 4
Result: 2.150e-4 daly/$ = 0.215 years of healthy life per 1,000 dollars (range 0.000–2.28, 19% of draws at or below zero, as audit-model prints them: the page's; generated/distributions.json is out of date, so the range is audit-model's own run); cause median 1.468 (×0.15). Verdict: pass.
Model-sha: ccbd8c82984c01a87e54d923a43ae03a616376c7921a4bf0f817b89b9e4b4a97
Rules: 0.7.1
Scope: a scoped verification of the steelman route audit's changes (working tree against HEAD cbffbb50): a new `routes` list (11 entries), six new `gaps` entries, `unmodelled_benefits_adj` {0.02, 0.1, 0.3} → {0.04, 0.18, 0.55} (developers' and platforms' detection improved by the charity's methods, +8%, 2% to 25%), `hazard_harm_share` {−0.12, −0.04, 0} → {−0.18, −0.06, 0} (false attribution, false alarms and decoys' legal exposure, −2%, 0 to −6%), and the write-up's route table, version and ceiling paragraphs. Nothing else in the model changed (diff without `routes`: those two rows and `gaps`).
Preflight: pass (one low: generated/distributions.json out of date, as summaries.ts was not run).
Previous round: round 3 passed with two lows, fixed and restamped 2 Dec 2026 (headline 0.1925 → 0.2035).

**What changed, checked.**
- *Result.* 0.2035 → 0.2150 (+5.7%), exactly (1 + 0.18 + 0 − 0.06) / (1 + 0.10 + 0 − 0.04) = 1.12 / 1.06 from `outcome_total`'s side-effect factor.
- *No inflation (principle 2).* Each change equals its route's quick estimate: +0.08 added to the old 0.10 (bounds 0.02 + 0.02 = 0.04, 0.30 + 0.25 = 0.55), −0.02 added to the old −0.04 (bounds −0.12 − 0.06 = −0.18). No existing parameter moved. Gains and harms got the same search and the same treatment (one new unanchored judgment each).
- *Counted once.* The new benefit counts only attacks others catch because of the charity's decoy designs, signatures and attribution methods, never the charity's own finds, and the charity's own finds are already netted against developers' detection (`misuse_counterfactual`), so the nesting holds (impact-routes.md section 4). The misuse and rogue-agent routes split the work by `ai_misuse_cost_share`; disclosure rules and open-weight policy are left out together, once.
- *Routes against gaps.* Every catch-all and left-out route has its `gaps` entry with matching figures; the alumni route is left out with `pending` naming the existing proposal file, with the family reason (impact-routes.md section 3). Shares are consistent: sizes 0.86 + 0.08 + 0.39 + 0.10 + 0.08 + 0.04 + 0.04 + 0.04 + 0.02 = 1.65, each share its size over 1.65.
- *Telemetry version.* Ruled out as "partly in the model" at about +10%: not well above the modelled version, and the gap entry says the same. Holds.
- *Write-up.* The route table matches `routes`; side effects and "What isn't modelled" name the new parts; results are placeholders; no peer comparison in the new text; the "How this model was checked" sentence describes the change correctly.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| L1 | low | missing-route (list) | routes | The source sends findings to journalists too; a "public and media" route (reports raise public concern, which raises policy appetite) is not named. By the family's policy calibration it is the same size as the disclosure-rules route (about +4%) and ends in the same change. | write-up "What the idea is" (findings go to "journalists"); the disclosure-rules route note | Add "Journalists and the public: reports raise concern and policy appetite" as left-out, about +4%, "the same change as the disclosure-rules route, counted with it, once". | 0 |
| L2 | low | presentation | routes "Staff who go on to other AI-safety jobs" | The route's 24% share (over a fifth) rests on valuing alumni at this model's misuse-heavy cut; the note says it is about +4% at a misalignment-only cut. That is the template's rule (`fb_deaths_per_million = ai_deaths_per_million`), so not a finding on the model, but the write-up's table shows only the +39%. | route note | Add to the write-up's table "Why" cell: "(about +4% if alumni go on to misalignment work)". | 0 |
| L3 | low | missing-route (list) | routes | Two small harms not named: competing with Nightingale Collective for its few technical hires and its funders (crowding out), and developers disclosing less once outsiders publish first. Each well under 5%. | my list below | Add both as left-out lines, "under 2%, no anchor; lowers the result". | 0 |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| unmodelled_benefits_adj (others' detection) | none | judgment, no anchor (stated) | My quick estimate: developers already run their own threat intelligence, so the methods add mostly on open-internet signatures and model attribution: a few percent to a fifth of the misuse route's value; 8% sits inside it. |
| hazard_harm_share (false attribution) | none | judgment, no anchor (stated) | The RubyGems attribution took about four months (write-up); no retracted attribution found in the write-up's sources. |
| alumni route (GovAI 17%) | GovAI Annual Report 2025 | not fetched | In a left-out route only; moves nothing. |
| Tailwind page | https://coefficientgiving.org/tailwind/initiatives/#rogue-incident-detection | unreachable (403) | The source's reasons and recipients taken from the write-up and the inventory row, as instructed. |

## Routes
My list, made from the source (as quoted in the write-up and the inventory row: findings go to developers' threat-intelligence teams, national security teams, regulators and journalists; telemetry partnerships as the ambitious version) and the lenses before reading `routes`:

| Route (my list) | Quick estimate | In the model? | Status |
|---|---|---|---|
| Developers and national security teams act on detected misuse (account bans, disruption, attribution) | most of the value (~0.9 of modelled) | yes | modelled |
| Developers harden training and disclose after rogue-agent finds (warning shots) | ~0.1 of modelled | yes | modelled |
| Regulators write disclosure or reporting rules | ~+4% | left-out | holds (no named measure) |
| Journalists and the public: concern and policy appetite | ~+4%, same change as above | not named | L1 |
| Attribution informs open-weight release decisions | ~+4% | left-out | holds |
| Others' detection improved by the published methods | +2% to +20% | catch-all +8% | holds |
| The incidents' own harms limited sooner | ~+10% | catch-all | holds |
| Sibling investigators get leads | inside the shared credit (boundary drawn) | boundary in write-up | holds (outside this charity's share) |
| Staff who go on to other jobs | +4% to +40% depending on the cut | left-out, pending | holds |
| Harm: reports and decoy designs teach attackers and agents | −4% | catch-all | holds |
| Harm: false attribution or false alarms; decoys' legal exposure | −2% | catch-all | holds |
| Harm: crowding out Nightingale; developers disclosing less | under 2% each | not named | L3 |
| Version: with telemetry partnerships | ~+10% | ruled out (partly in model) | holds |
| Version: detection plus investigation | no gain per dollar | ruled out | holds |

No route missed at 10% or more; none of a fifth or more in a catch-all; no change counted twice; no parameter raised past its quick estimate.

## Drivers
1. `$ai_catastrophe_chance` (shared slider; 0.016–2.15).
2. `@catastrophe.ai_misuse_catastrophe_cut_per_million` (shared estimate; 0.049–1.88).
3. `$mobiliser_share`, `$win_years_counted`, `$missing_data_discount` (shared).
4. `ai_misuse_cost_share` (judgment; 0.086–0.49) and `@catastrophe.ai_catastrophe_death_share`.
5. `detection_uptake_adj`, `misuse_counterfactual`, `catastrophe_relevant_share` (judgments with reference classes). The changed shares are not top-10 drivers.

What would most improve the model is unchanged from round 3: a count of how serious detected AI-enabled attacks are.

Re-stamped (3 Dec 2026): Value-preserving lows and route-note updates (staff-alumni sizes redone); headline unchanged. Mechanical: headline unchanged, against HEAD.
