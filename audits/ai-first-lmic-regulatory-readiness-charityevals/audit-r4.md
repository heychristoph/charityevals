# Audit: ai-first-lmic-regulatory-readiness-charityevals, round 4
Result: 0.02621 uov/$ = 0.5133 years of healthy life per 1,000 dollars (range 0.000–4.428, 21% of draws at or below zero, as audit-model prints them: the page's); cause median 0.3333 (×1.54). Verdict: pass.
Model-sha: 382eec966aab7bcd987d6722f6a3daef14775abdf4773ee96aa69c6356d9ef8b
Rules: 0.7.1
Scope: an idea with no accounts: our AI-first, five-country version (Kenya, Uganda, Ghana, Nigeria, Zambia) of the Coefficient Giving incubation RFP line asking for organisations that help regulators, HTA bodies and procurement systems in low- and middle-income countries prepare for a much faster flow of new treatments. The RFP page returns HTTP 403 to scripts; the idea's text was taken from inventory/ideas-2026-11.md lines 113-131 and the write-up's quote. This round fully audits what changed after the steelman route audit (diffed against the round-3 model, sha af148c45…, kept in /home/user/wt-pr76): one new row, `ue_bloc_reuse` (+22%, the other members of the five countries' regional blocs reusing the digests), added in `outcome_total`; `unmodelled_benefits_adj` 0.10 (0 to 0.35) → 0.05 (−0.05 to 0.25), now signed, with the reuse taken out of it; a `routes` list (8); gaps and write-up updated. Every other row is as round 3 passed it.
Preflight: pass (no blocking line). Output:
```
# ai-first-lmic-regulatory-readiness-charityevals
low generated generated/distributions.json: ai-first-lmic-regulatory-readiness-charityevals's simulation is out of date: run npx tsx scripts/summaries.ts
passes (no blocking problem)
```
Previous round: round 3 passed with no open high or medium. Result moves 0.4446 → 0.5133 (+15%): the shares on the chain go from 1.10 to 1.27.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | source | `ue_bloc_reuse` explainer, gaps, write-up | "About 30 regulators … (the counts are to check)" left open. The count holds: the other members of the EAC (Burundi, DRC, Rwanda, Somalia, South Sudan, Tanzania: 6), ECOWAS after the January 2025 exits of Mali, Burkina Faso and Niger (Benin, Cabo Verde, Côte d'Ivoire, Gambia, Guinea, Guinea-Bissau, Liberia, Senegal, Sierra Leone, Togo: 10) and SADC (16 members less Zambia, and less DRC and Tanzania already counted: 13) make 29. | Bloc membership lists. | Write "29 other regulators (EAC 6, ECOWAS 10, SADC 13 not already counted)", cite the three blocs' member pages, and drop "to check" in the explainer, the gap and the write-up. | none (29 against 30: −0.7%) |
| 2 | low | presentation | gaps ("Other members of the same regional blocs …") | The gap's `share` 0.22 is the row's value, not its share of the result: 0.22 / 1.27 = 0.17 (the route's share of all routes is 0.114). | Arithmetic. | Set the gap's `share` to 0.17 with `of: "result"`. | none |
| 3 | low | missing-route | `routes` | My list has a harm the model's lacks by name: other members relying on a digest without their own review may register a product they can't monitor (pharmacovigilance), the reuse route's counterpart to "errors in AI-drafted documents". A few percent of the reuse share at most. | Route list below. | Add the reuse case to the errors harm's note ("including members reusing a digest without their own review"); no change to the value. | none |
| 4 | low | presentation | generated data | Stale simulation (preflight low). | Preflight. | Run `npx tsx scripts/summaries.ts` at merge. | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `ue_bloc_reuse` | none given | judgment, no anchor for the reuse rate (said so) | Arithmetic checked: 8 products × 30 members × 40% binding × 5% reuse × 0.5 effect = 2.4 pairs; × the running charity's 0.697 = 1.67 against the charity's 6.7 pairs = +25%, less WHO collaborative registration's part = +22%. It reads the model's own `share_binding` and scale consistently. Member count: see #1. |
| Idea | https://coefficientgiving.org/funds/effective-giving-and-careers/request-for-proposals-incubation/#program-team-ideas | unreachable (403) | Text from inventory/ideas-2026-11.md lines 113-131 and the write-up's quote. |

## Routes
My list, made from the RFP line and the lenses before reading `routes`:

| Route (your list, made before reading the model's) | Quick estimate | In the model? | Status |
|---|---|---|---|
| Regulators, HTA units, essential-medicines committees and buyers in the five countries decide sooner | the whole modelled value | branch | modelled |
| Other members of the same blocs reuse the public digests | ~30 regulators at a low reuse rate and half the effect: ~+20% | catch-all +22% | catch-all (count #1, share #2) |
| Version: bloc-level work (AMA, AVAREF, ZAZIBONA) | 0.8-1.5×, misses national steps | ruled out | ruled out; reason holds, and the reuse route takes its bloc part |
| HTA keeps poor-value products off lists, wins lower prices | +5% | catch-all | catch-all |
| Staff skills and systems left in the bodies | +3% | catch-all | catch-all |
| Manufacturers file sooner in prepared countries | same change as earlier use | ruled out | ruled out; reason holds (inside `years_brought_forward`) |
| Global Fund, Gavi and other buyers plan introduction sooner | inside the main branch's procurement step | in the branch | modelled |
| Harm: budget crowd-out | −38% of the gross, netted | modelled | modelled |
| Harm: errors in AI-drafted documents; products adopted before delivery is ready | −3% | catch-all | catch-all |
| Harm: reusing members register products they can't monitor | a few % of the reuse share | not named | #3, low |
| Decisions after the fifth year | n/a | left out | left out (I1) |

Counted once: the reuse route counts the other bloc members only, never the five served; the old catch-all no longer carries reuse (its best guess fell from +10% to +5% and its explainer says why), so the reuse isn't counted twice; manufacturers filing sooner stays inside the main branch. Ceiling: about 6.7 pairs a year supported plus about 1.7 through reuse, against the few dozen new products a year waiting in some 50 African countries, stated in the write-up.

No steelman inflation: no chain parameter moved; the reuse share rests on a 5% reuse rate and half the effect, both well below the charity's own pairs, and the old catch-all was lowered by the part moved out. Harms: the reuse harm is the one item missing by name (#3), small.

Write-up and summary against the model: the routes table's shares match `routes`; live tokens; no comparison with other charities.

Peers: ×1.54 of the cause median.

## Drivers
1. `mobiliser_share` (shared slider).
2. `missing_data_discount` (shared slider).
3. `years_brought_forward` (0.15–1.25), judgment (round 1-3).
4. `products_per_year` (4–15), judgment (round 1-3).
5. `path_level_vs_early` (1–3), judgment (round 1-3).
`ue_bloc_reuse` is not among the twelve largest swings. A record of how often a SADC or EAC member registers a product on a public assessment report it didn't request (ZAZIBONA's reliance statistics) would anchor the reuse rate.

Re-stamped (3 Dec 2026): Value-preserving lows of the passing round fixed (wording, citations, route notes); headline as the round printed it. Mechanical: headline unchanged, against HEAD.
