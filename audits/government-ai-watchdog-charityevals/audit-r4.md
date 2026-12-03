# Audit: government-ai-watchdog-charityevals, round 4
Result: 3.503e-5 daly/$ = 0.03503 years of healthy life per 1,000 dollars (range 0.000–0.3412, 18% of draws at or below zero, as audit-model prints them: the page's); cause median 0.8022 (×0.044). Verdict: pass.
Model-sha: 4d69c409e5849d795c82d78d3f28043288016bd231ed585da49b7155922dfbdf
Rules: 0.7.1
Scope: a scoped verification (audit-cea "Rounds") of the change since round 3, from commit af50c4d3 to HEAD 3a87a259. The change touches the model (`nuclear_counterfactual_adj`, `nc3_access_factor`, `nuclear_cost_share`'s source title), the write-up, the inventory row and generated/. The rest of the model is the idea model rounds 1 to 3 audited: a US watchdog of frontier AI in the military (including nuclear command and control), intelligence agencies and the executive, valued per dollar of a five-year budget of $4.77M.
Preflight: pass. Its one low line says generated/distributions.json is out of date. That line is a false positive of the check itself (L3): `npx tsx scripts/summaries.ts --check` and `npm run check` both pass.
Previous round: M1, the nuclear counterfactual, is **resolved**. Round 3's L1–L4 are fixed (L4: the stored simulation is current by summaries.ts's own check). Round 1's M1–M3 were resolved in round 2.

## The change, checked

**M1, resolved.** `nuclear_counterfactual_adj` is now 0.3 (0.15–0.5), the value round 3 asked for. Its explainer names everything round 3 listed:
- the 2022 Nuclear Posture Review, with its quote;
- FY2025 NDAA §1638 (Pub. L. 118-159, a note to 10 U.S.C. §491), with its quote;
- the Biden–Xi statement of November 2024 and the May 2026 NPT reaffirmation;
- Encode, and ACA's tracker (last reviewed July 2026);
- FAS, CSR, Carnegie and NTI.

It says what the watchdog adds: a register of decision-support and early-warning AI in NC3, and a check that the rule of human control holds. The source is now ACA's fact sheet, with a quote I found word for word, in place of the generic NTI page.

The write-up's lever now reads "checks that the stated rule of human control holds as AI enters decision support and early warning". "How the impact would happen" names the NPR, §1638, Biden–Xi and its 2026 reaffirmation, linked to ACA. "Biggest uncertainties" says the watchdog can only check that the rule holds, and the drivers list gives the new 15% to 50% range. The model summary and `gaps` never stated the old lever and need no change.

**Arithmetic.** The re-run gives 0.03503, exactly round 3's predicted effect of the fix (0.04579 → 0.03503, −23.5%). The write-up's "lowered the result by about a quarter" is right. The builder's 0.035 (range 0–0.34) matches audit-model's 0.03503 (0.000–0.3412, 18% at or below zero).

**The unrequested change.** The write-up now says that counting 5% of the AI work at the misuse figures would raise the result by about 40%, up from "about 30%". In a scratch copy with `ai_misuse_cost_share` best at 0.05, the result is 0.04822, against 0.03503: **+37.7%**, so "about 40%" is correct. The misuse branch adds the same absolute amount as before (+0.0132). Only the smaller base moved, and the old copy reproduces round 3's 0.05897 (+29%). The edit was needed: "about 30%" had gone stale.

**Round 3's lows.**
- L1: both rows' source titles and the write-up's Sources line read "STRATCOM Boss: AI 'Will Enhance' Nuclear C2", which matches the page's `<title>` and og:title. The old title appears nowhere.
- L2: the `nc3_access_factor` explainer now says the factor is relative to the watchdog's other security work, already cut for classification in `watchdog_uptake_adj`.
- L3: the write-up gives round 3's outcome and the live `{{result}}`, and the inventory row gives the fix and 0.035.
- L4: summaries.ts was run (distributions.json changed in the commit), and `summaries.ts --check` passes. Preflight's remaining line comes from the check, not from the file (L3 below).

**New rows: no new high or medium.**
- The 0.3 is a ranged judgment anchored on named existing work. Its range is honest: 15% if a peer builds the record, 50% at the top.
- No other formula changed. The adjustment still enters `total_adj` once, through the nuclear branch's weight.
- Nothing compares with peers, and no text gives a multiple.
- The claims about law and policy match the sources. §1638(b) is a statutory statement of policy, so "US policy and law" is fair.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| L1 | low | source | `nuclear_counterfactual_adj` (source note); write-up "How the impact would happen" | "Encode, which helped draft section 1638" rests on https://encodeai.org/?p=803, which returns HTTP 404 (as in round 3). A search engine still indexes the page ("U.S. Sets Historic AI Policy for Nuclear Weapons in FY2025 NDAA, Ensuring Human Control"), and its snippet says Encode helped develop the provision. The Wayback lookup was rate-limited from here. | fetch.sh: 404; web search result | Replace the link with a web.archive.org copy of the Encode press release. If none exists, keep Encode as a group that presses on AI in NC3 and drop "which helped draft section 1638". | 0 |
| L2 | low | structure | `nuclear_counterfactual_adj` explainer | The low end's "or the policy needs no checking" is about how much the work achieves, which is `watchdog_uptake_adj` × `nc3_access_factor`'s question, not about who else would do it (Convention 5, one question per adjustment). | explainer text | Delete "or the policy needs no checking". The low stays 15%, for a peer building the record. | 0 |
| L3 | low | structure (tooling) | scripts/preflight.ts line 186 | Preflight's `generated` check compares `simulate(lib, m)` with the stored entry. That entry is written by `storedDistribution()` (src/engine/figures.ts), which adds `judgment` and `points` (and `joint` when unstable), so the check flags every model: ai-company-ratings-agency-charityevals gets the same line. The file is current: `summaries.ts --check` passes. | preflight on two models; summaries.ts --check exit 0 | In scripts/preflight.ts, compare `storedDistribution(lib, m)` from src/engine/figures.ts in place of `simulate(lib, m)`. This is for the owner, not the builder; nothing in this model needs to change. | 0 |
| L4 | low | presentation | write-up "How this model was checked"; inventory/ideas-2026-11.md row | "Round 4, a scoped verification, is pending" and "round 4 pending" go stale with this round. | write-up, inventory | Say that round 4 passed, with no high or medium. | 0 |

The result is 0.044× the median of ranked catastrophic-risk models, down from round 3's 0.057× by M1's fix alone. Round 3 traced the gap to rows: the AI branch counts only the part of a power grab that ends in a counted catastrophe, and the NC3 slice is 2% of the work at 0.35 of a typical project's uptake, now at a 30% counterfactual. This note is for the audit only.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `nuclear_counterfactual_adj` | https://www.armscontrol.org/factsheets/human-loop-glance | verified | "'Human in the Loop' and Nuclear Weapons Use at a Glance", Last Reviewed July 2026. The NPR 2022 passage reads "maintain a human 'in the loop' for all actions critical to informing and executing decisions by the President to initiate and terminate nuclear weapon employment", and the row's quote matches it. The page also quotes §1638 ("should not compromise … the principle of requiring positive human actions …"), Biden–Xi, Nov 2024 ("affirmed the need to maintain human control over the decision to use nuclear weapons") and May 2026 ("retain – in all cases – a human 'in the loop'"). It adds that "there are no active discussions … on how to operationalize and enforce the principle", which supports the watchdog's checking role. |
| `nuclear_counterfactual_adj` (note) | https://uscode.house.gov/us/usc/t10/s491/ | verified | Pub. L. 118-159, div. A, title XVI, §1638(b), Dec. 23, 2024: "…or the principle of requiring positive human actions in execution of decisions by the President with respect to the employment of nuclear weapons." |
| `nuclear_counterfactual_adj` (note) | https://encodeai.org/?p=803 | unreachable | HTTP 404 (L1). Encode's role is supported only by a search snippet of the same page. |
| `nuclear_cost_share`, `nc3_access_factor`, write-up | https://www.airandspaceforces.com/stratcom-boss-ai-nuclear-command-control/ | verified | `<title>` and og:title: "STRATCOM Boss: AI 'Will Enhance' Nuclear C2". This now matches the rows and the write-up. The quote was verified in round 3. |
| misuse sentence (write-up) | model, scratch copy with `ai_misuse_cost_share` 0.05 | verified | 0.04822 / 0.03503 = +37.7%, "about 40%". |

## Drivers
1. `@catastrophe.nuclear_catastrophe_cut_per_million` (shared): 0.0085–0.301.
2. `mobiliser_share` (shared): 0.0058–0.117.
3. `win_years_counted` (shared): 0.0076–0.107.
4. `watchdog_uptake_adj` (judgment, moves both slices): 0.0075–0.100.
5. `missing_data_discount` (shared): 0.0070–0.070.

The model's own NC3 judgments come next: `nc3_access_factor` 0.019–0.067, `nuclear_cost_share` 0.019–0.067 and `nuclear_counterfactual_adj` 0.019–0.057. What would most improve the model is unchanged from round 3. A public record of the AI in NC3 decision support and early warning (DoD's §1638 implementation, GAO or inspector-general reviews, contract awards) would anchor the slice's size and access. A measured case of a disclosure about security-agency AI that changed how a system is governed would anchor `watchdog_uptake_adj`.

Re-stamped (3 Dec 2026): Round 4 lows, value-preserving: Encode's dead link dropped (name kept), a phrase cut from the nuclear counterfactual explainer, status text set to audit round 4 passes. Mechanical: headline unchanged, against 3a87a259.

Re-stamped (3 Dec 2026): Routes list added (impact-routes.md section 5) with matching gaps entries, and the routes table, chosen version and ceiling check opening the write-up's How the impact would happen; no value or formula changed (any rows counted as changed are the site-wide value-unit rows, value_per_death and kin, rescaled since the audited commit). Mechanical: headline unchanged, against eb27bed9.
