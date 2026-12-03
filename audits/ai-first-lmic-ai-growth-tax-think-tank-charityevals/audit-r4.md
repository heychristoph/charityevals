# Audit: ai-first-lmic-ai-growth-tax-think-tank-charityevals, round 4
Result: 0.009702 uov/$ = 0.1900 years of healthy life per 1,000 dollars (range 0.000–1.226, 21% of draws at or below zero, as audit-model prints them: the page's); cause median 0.3340 (×0.57). Verdict: pass.
Model-sha: b730d88450be7ff85f87f3fd69dd6196d9990d9898ea479cd6813a3417cf3d31
Rules: 0.7.1
Scope: an idea with no accounts: our AI-first, Nairobi-based version (advising Kenya, Uganda and Tanzania) of the Coefficient Giving incubation RFP line for a think tank on how advanced AI could change growth and tax revenue in low- and middle-income countries, which are most exposed and how they should respond. The RFP page returns HTTP 403 to scripts; the idea's text was taken from inventory/ideas-2026-11.md lines 113-131 and the write-up's quote. This round fully audits what changed after the steelman route audit (diffed against the round-3 model, sha 4810c108…, kept in /home/user/wt-pr76): one new row, `ue_copying` (+12%, other African governments copying a measure), added to `unmodelled_benefits_adj`; `ue_growth_advice`'s explainer says copying is no longer in it (its value is unchanged); a `routes` list (8); gaps and write-up updated. Every other row is as round 3 passed it.
Preflight: pass (no blocking line). Output:
```
# ai-first-lmic-ai-growth-tax-think-tank-charityevals
low generated generated/distributions.json: ai-first-lmic-ai-growth-tax-think-tank-charityevals's simulation is out of date: run npx tsx scripts/summaries.ts
passes (no blocking problem)
```
Previous round: round 3 (rule income-wellbeing-anchor) passed with no high or medium; rounds 1-2 resolved theirs. Result moves 0.1713 → 0.1900 (+11%): `unmodelled_benefits_adj` 0.10 → 0.22.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | plausibility | `ue_copying` | "Two or three mid-sized copiers with about $60 billion of collections between them" is larger than the partners' own $40.6bn, though it says mid-sized; the most likely copiers (the East African Community's other members: Rwanda, Burundi, DRC, South Sudan, Somalia) collect far less, and $60bn needs Nigeria, Ghana and Côte d'Ivoire together or one of South Africa or Egypt. No anchor is given for which. | Explainer; partners' collections are the model's `ken_revenue_kes`, `uga_revenue_ugx`, `tza_revenue_tzs`. At $35bn the share is about +7%. | Name the likely copiers and take their collections from ATAF's African Tax Outlook or the IMF's country reports (e.g. Rwanda, DRC, Ghana, Côte d'Ivoire, about $30-35bn), and set the share from them; keep the range to +35%. | about −4% at $35bn |
| 2 | low | normalization | `ue_copying`, `ue_growth_advice` | The two benefit shares are untagged while `ue_downsides` is `side_effect: "added"`; normalization.md 2.16 marks "our builds' unmodelled-benefit shares", and the sibling ideas audited today tag theirs (`ue_other_states`, `ue_bloc_reuse`, `ue_donor_shift`). The side-effects slider then moves the harm but not the gains. `ue_growth_advice` passed earlier rounds untagged; `ue_copying` repeats it. | Rows' `side_effect` fields. | Add `side_effect: "added"` to `ue_copying` and `ue_growth_advice`. | none at the default slider |
| 3 | low | missing-route | `routes` / `ue_downsides` | Harms got slightly less search than gains: a US trade response to new taxes on US digital and AI services (Section 301 investigations of digital services taxes; Kenya's trade preferences) is a harm the downsides share doesn't name, and it also lowers the chance the measure stands. Small in expectation at the model's measure sizes. | Route list below; `ue_downsides` explainer names lost investment, dearer AI services and AI-drafted errors only. | Name trade retaliation in `ue_downsides`' explainer and its route (no change to −5%, −15% to 0, which covers it). | none |
| 4 | low | presentation | generated data | Stale simulation (preflight low). | Preflight. | Run `npx tsx scripts/summaries.ts` at merge. | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `ue_copying` | none given | judgment, no anchor for the chance of copying (said so) | Arithmetic checked: 60 / 40.6 × 0.2 × 0.5 = 0.148, "about 15%", less a later start: +12%. The copiers' collections are #1. |
| Idea | https://coefficientgiving.org/funds/effective-giving-and-careers/request-for-proposals-incubation/#program-team-ideas | unreachable (403) | Text from inventory/ideas-2026-11.md lines 113-131 and the write-up's quote. |

## Routes
My list, made from the RFP line ("growth and tax revenue … which are most exposed … how they should respond") and the lenses before reading `routes`:

| Route (your list, made before reading the model's) | Quick estimate | In the model? | Status |
|---|---|---|---|
| Kenya, Uganda, Tanzania adopt the tax package (foreign AI and cloud services, AI data-centre incentives) | the whole modelled value | branch | modelled |
| Other African governments copy a measure | a few copiers × a fifth chance × half the credit: ~+7-12% | catch-all | catch-all (size #1) |
| Growth advice and the public exposure index used by other governments | +15% | catch-all | catch-all |
| Revenue authorities use AI in their own administration | +8%, mixed evidence | left out | left-out |
| Africa's UN tax convention positions | 0 to +10% | left out | left-out |
| IMF and World Bank advice informed by the think tank's analysis | inside the growth-advice share's other governments and advisers | in the catch-all | catch-all |
| Version: the whole LMIC remit, index only | lower adoption chance | ruled out | ruled out; reason holds |
| Harm: payers lose income | −7% of gross, netted | modelled | modelled |
| Harm: investment lost, dearer AI services, AI-drafted errors | −5% | catch-all | catch-all |
| Harm: trade retaliation against new digital taxes | small, inside −15% | not named | #3, low |

Counted once: copying counts other countries' revenue only, and the growth-advice share no longer carries it, as the explainers and the write-up say; the early-warning idea's labour-market outcome stays out of this model. No steelman inflation: no existing parameter moved; the new share's chance of copying (20%) and credit (half) are below the partners'. Ceiling: the package is under 0.1% of the three countries' collections, stated in the write-up.

Write-up and summary against the model: the routes table's shares match `routes`; `{{row:ue_copying}}` is live. No comparison with other charities.

Peers: ×0.57 of the cause median.

## Drivers
1. `mobiliser_share` (shared slider).
2. `win_years_counted` (shared slider).
3. `missing_data_discount` (shared slider).
4. `attribution_share_shared` (0.15–0.7), judgment (rounds 1-2).
5. `@value_mix.government_general_deaths` (shared fact).
`ue_copying` is not among the twelve largest swings. A count of digital-tax measures copied within a few years in Africa (ATAF's digital tax tracker) would anchor the chance of copying.

Re-stamped (3 Dec 2026): Value-preserving lows of the passing round fixed (wording, citations, route notes); headline as the round printed it. Mechanical: headline unchanged, against HEAD.
