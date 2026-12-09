# Audit: ai-risk-insurance-data-charityevals, round 1
Result: 2.688e-5 daly/$ = 0.0269 years of healthy life per 1,000 dollars (range 0.000–0.310, 19% of draws at or below zero, as audit-model prints them: the page's); cause median 0.300 (×0.090). Verdict: fix needed.
Model-sha: 22c73b1f8cc59614dcf8308013b49b0b5ae35d561b7088b50fcdc809f7358527
Rules: 0.9.0
Scope: an idea model (theoretical, no accounts): a US nonprofit building an open AI loss database and open risk models for insurers, reinsurers and regulators, first five years, about $5.17M (2 founders growing to 3 core staff plus 2.5 analysts at the shared $250k work-year). The owner's pitch ("Independent risk models and loss data are the missing public good that existing players (AIUC, Armilla) don't publish") is the version modelled. No charity runs it (web search: only proposals, the AI Incident Database / MIT tracker with no costs, and commercial loss datasets such as Zywave Loss Insight).
Preflight: pass (one low: generated/distributions.json out of date, run `npx tsx scripts/summaries.ts`)
Previous round: none (round 1)

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | high | source / comparability | `ai_misuse_cost_share` (and `catastrophe_relevant_share` applied to both branches) | The #1 driver after the shared figures. At 0.4, the misuse part carries 98.5% of the deaths averted (`ai_misuse_value_share` 0.985), because Rethink's misuse preset cuts survivable catastrophes ~450× more per $1M than the misalignment preset (1.242e-4 vs 2.742e-7). The value rests on no anchor: its cited quote (RAND, "public information on AI claims data is nonexistent") says nothing about a 40% share. And the write-up says what the misuse data is: "deepfake fraud, attacks", i.e. losses insurers can price. Rethink's misuse preset is work against catastrophic misuse (dangerous-knowledge tests, defences against bio and cyber weapons). RAND's footnote 5 puts exactly those catastrophes (AI-discovered pandemics, extinction-level events) "beyond the scope of U.S. insurability". So data on insurable fraud and deepfake losses is valued at the catastrophic-misuse rate. That is the preset gap that `@catastrophe.ai_safety_grants_misuse_share` warns "would count it about a hundred times". | RAND RR-A5130-1 p. 27 fn 5; RAND p. 10: misinformation and deepfakes are 84% of GenAI incidents (these are the "misuse" losses, not the catastrophic channels); facts/catastrophe.json `ai_safety_grants_misuse_share` explainer. | Set `ai_misuse_cost_share` to the share of the *catastrophe-relevant* data that bears on catastrophic misuse (AI-enabled attacks on critical infrastructure, bio uplift). Since RAND puts those beyond insurability, use `@catastrophe.ai_safety_grants_misuse_share` (0.1, 0.05–0.2) as the field's mix, citing that fact's rule. Or give the misuse branch its own catastrophe-relevant share, anchored on RAND fn 5 (best ≤0.05). Re-cite the row; drop the claims-data quote. Update the write-up's "What drives the result". | 0.1: −73% (0.0073); 0.05: −85% (0.0040) |
| 2 | high | double-counting (credit) | `attr_misuse`, `attr_autonomous` (× `mobiliser_share` in `ai_attribution_share`) | The credit is cut twice for the same actors. Both shares are 0.5, "rather than the carriers' who share claims" (story question). The carriers are also the adopters: the insurers who price on the data, whom `mobiliser_share` (0.3) already credits. Normalization 2.24 / audit-cea section 2: co-funders' resources in `attribution_share_shared`, never the adopter's. The result is `attribution_share` 0.15, the lowest in the family bar a few. | model story.questions.attr_misuse; write-up "Adjustments: its share of the credit among the carriers who share claims … times the site's mobiliser share for the insurers … who act on the data". | Count in `attr_*` only contributors who are not adopters: the taxonomy researchers (RAND and others), the volunteer incident databases whose records are reused, and co-funders. Set both to 0.75 (0.5–0.9), naming those parties. Keep the carriers only under `mobiliser_share`. | +50% (0.040) |
| 3 | high | missing-adjustment (harm) / steelman | `speedup_harm_share` | Harms got less search than gains. The benefit is cut to the catastrophe-relevant 10% before the harm is set as −8% of it. But better, cheaper loss data makes cover cheaper and more available for the whole AI deployment market: the stated aim of AIUC-type insurers is to unlock enterprise adoption. And moral hazard acts on the same insured deployers whose controls are priced. The model's own anchor finds insured organisations "face little additional incentive to comply" and "We are yet to see evidence insurers can directly improve security via premium discounts". On that precedent, moral hazard offsets much of the pricing incentive. The −8% (−25% to 0) has no reference class. | Woods and Moore 2020 (verified: "Organisations face little additional incentive to comply", "Cyber insurance appears to be a weak form of governance at present"); RAND p. 27: carriers' ability to tell which controls reduce risk is "highly constrained, which is also a chronic problem for cyber insurance". | Set `speedup_harm_share` to −0.35 (−1.0 to 0), anchored on the cyber precedent's near-zero net effect of insurance on security. Say in its explainer that it covers moral hazard on insured deployers plus faster, cheaper deployment across the whole data product, not only the catastrophe-relevant tenth. Update the route share and gap. | −27% (0.0197) |
| 4 | medium | source (mismatch) | `work_to_effect_years` | The cited source contradicts the value. The row cites Route Fifty: "insurers told DHS they would need 10 to 15 years of data to make a difference in the insurance market". The model uses 2 years (1–4), and the write-up calls the lag "about 2 years". The data this charity would build starts from nothing (RAND: no public claims data). | Route Fifty 2017 (verified quote). | Set to 5 (2–12), noting that insurers price on sparse data before actuarial credibility (AIUC already does) and that the DHS figure is the upper anchor. Or cite another anchor for the 2. Align the write-up's Timing line. | 5 y: about −10%; 6 y: −15%; 10 y: −27% |
| 5 | medium | sensitivity (judgment without reference class) | `uptake_adj` | 0.5 (0.15–1.2) "against a typical project", anchored on a source that finds no measured effect of cyber premiums on security after ~20 years of the market. A high end above a typical AI-safety project has no support. 45% of filed pricing algorithms ignored security. | Woods and Moore 2020; RAND p. 27 (Schwarcz and Wolff 2026 cited for the chronic cyber problem). | Set to 0.3 (0.05–0.8), with the cyber market as the named reference class: the high end is where regulators' requirements (Weil) bite, and the low end is the cyber record. | −40% (0.0161) |
| 6 | low | source | rows citing RAND (`infrastructure_year_1`, `added_staff_fte`, `infrastructure_per_year`, `ai_misuse_cost_share`, `catastrophe_relevant_share`, `autonomous_counterfactual`, `attr_*`, `unmodelled_benefits_adj`, `hazard_harm_share`) and resources | The cited URL returns 404. The report is at `.../research_reports/RRA5100/RRA5130-1/RAND_RRA5130-1.pdf`, and the quotes verify there. | fetch: 404 at cited URL; 200 at the corrected one. | Replace the URL in every row, in the resources and in the write-up's links. | none |
| 7 | low | source | several rows | Generic quotes stand in as sources for judgments they don't speak to. The RAND "nonexistent" sentence is reused for staff counts, infrastructure costs, attribution and benefits; the DHS repository quote is the source for `core_team_fte`. | as quoted in the rows | Give each judgment its own anchor: comparable data organisations' staffing (e.g. the AI Incident Database's or NetDiligence's teams) and data-licence prices. Or mark these rows judgment with no source and a named anchor in the explainer. | none |
| 8 | low | missing-route | `routes` | Small routes are missing from the list (see Routes below). Plaintiffs' lawyers using the loss data for tort claims against developers (courts lens). Carriers using the data to *exclude* AI, which leaves deployers to bear the risk and may slow risky deployment (either sign). Early-standard lock-in of the taxonomy. Each is under 5% by quick estimate. | Verisk exclusions in the write-up; Weil (tort route). | Add them as routes (left-out, with size and sign) and gaps. | under ±5% |
| 9 | low | presentation | write-up "Timing" and "What drives the result" | These follow findings 1 and 4: "the misuse part carries most of the value" is the symptom of finding 1. Once fixed, the drivers list should name the catastrophe-relevant share and uptake first. | — | Rewrite after the fixes. | none |

Not findings (checked):
- Success step: the split form, right for a direct idea (the data stop being updated if it closes); 19% of draws at zero.
- Budget: fits the staff assumed at the shared work-year cost.
- Founders' and funders' alternatives: not subtracted.
- `evidence_adj` here is relevance × uptake, not evidence quality, so it does not duplicate `missing_data_adj`.
- Staff-alumni route: left out with the family proposal pending (impact-routes section 3, one consistent way).
- Far below the cause median (×0.09): the rows are found. `evidence_adj` 0.05 is by design (catastrophe-relevant share × uptake), and `attribution_share` 0.15 is finding 2. This goes in the audit only, never in site text.
- The 9,438× spread of own ranges: the summary says the result is mostly uncertainty.

Combined effect of the high and medium fixes (1 at 0.1, 2, 3, 4 at 5 y, 5): about 0.0269 × 0.27 × 1.5 × 0.73 × 0.9 × 0.6 ≈ 0.004 per $1,000 (multiplicative approximation; re-run after the edits).

## Routes

Listed from the owner's pitch and the lenses before reading `routes`; quick estimates relative to the current result (R).

| Route (actor → change) | My quick estimate | Model's decision | Status |
|---|---|---|---|
| Insurers price deployment on controls → deployers adopt safer controls (the owner's route) | ~R; the catastrophe-relevant part is small (fn 5) | modelled | modelled, but valued through the misuse preset gap (finding 1) |
| Regulators/legislators: insurance or liability requirements for frontier developers (Weil) | perhaps 0.3–1× R; this is where catastrophe relevance is highest | modelled inside `uptake_adj` | ok (one change, counted once) |
| Frontier developers priced and audited (AIUC moving to models) | ~0.3× R | modelled inside `uptake_adj` | ok |
| Everyday AI harms priced, victims compensated | small in DALYs | catch-all +8% | ok |
| Accumulation scenarios for reinsurers/regulators | small | catch-all | ok |
| Researchers/funders use the incident-cost data | ~1% | catch-all | ok |
| Public/media | ~1% | left out | ok |
| Staff alumni | several × R | left out, family proposal pending | ok under the one-consistent-way rule |
| Plaintiffs/courts use loss data for tort claims against developers | <5% | not listed | missed (low, finding 8) |
| Carriers exclude AI once losses are visible → deployers self-insure, deployment slows or proceeds uninsured | ± <5% | not listed | missed (low, finding 8) |
| Taxonomy set early becomes the standard (timing/lock-in) | <5% | not listed | missed (low, finding 8) |
| Information value | ±1% | left out | ok |
| Harm: moral hazard and faster, cheaper deployment | −25% to −100% of the modelled value | catch-all −8% | under-sized (finding 3) |
| Harm: "insured means safe", loss data showing small losses used against regulation | −3% to −15% | catch-all −3% | acceptable |
| Harm: leaked claims data | <1% | left out | ok |
| Version: tail-risk models plus advocacy for mandatory frontier-lab liability insurance | could exceed the modelled version (higher catastrophe relevance) but no anchor | ruled out ("another chain") | reason holds only partly. The owner's pitch is the data public good, so keeping its example is allowed. The write-up should say in one line that this version may be the stronger one. |
| Version: nonprofit insurer; certification standard | — | ruled out | reasons hold (capital; AIUC-1 exists) |

Counted twice: the insurer, regulator and developer routes share one `uptake_adj` and one budget, with an `overlap` note. No double count found.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `catastrophe_relevant_share`, `hazard_harm_share` (fn 5 quote) | rand.org …/RRA5130-1/RAND_RRA5130-1.pdf | unreachable at cited URL (404); verified at …/RRA5100/RRA5130-1/… | "beyond the scope of U.S. insurability and, therefore, of this research" p. 27 fn 5 |
| `ai_misuse_cost_share`, `attr_*`, `autonomous_counterfactual`, `infrastructure_*`, `added_staff_fte`, `unmodelled_benefits_adj` | same | quote verified, number unsupported | the "nonexistent" sentence (p. 27) supports none of the values; `ai_misuse_cost_share` 0.4 is unsupported (finding 1) |
| `uptake_adj`, `speedup_harm_share` | tylermoore.utulsa.edu/govins20.pdf | verified | "Cyber insurance appears to be a weak form of governance at present."; 45% of pricing algorithms; "little additional incentive to comply" |
| `work_to_effect_years`, `core_team_fte` | route-fifty.com … dhs-preps-cyber-incident-data-repository | verified quote; mismatch with `work_to_effect_years` | "10 to 15 years of data" vs the model's 2 years (finding 4) |
| `misuse_counterfactual` | fintech.global/2026/09/17/aiuc-raises-40m… | verified | "extend its audits, standards and insurance offering beyond AI agents to cover frontier models" |
| `programme_share` | projects.propublica.org/nonprofits/organizations/991219864 | partly verified | total $8,234,524 found; the program services figure is not in the page text fetched (likely rendered by script); low weight |
| shared facts (`@catastrophe.*`) | facts/catastrophe.json | read, not audited | shared figures |

## Drivers
1. `ai_catastrophe_chance` (slider), shared.
2. `@catastrophe.ai_misuse_catastrophe_cut_per_million`: shared, and the reason finding 1 matters. Through `ai_misuse_cost_share` the model reads ~99% of its value from it.
3. `mobiliser_share` (slider), shared, and cut a second time by `attr_*` (finding 2).
4. `catastrophe_relevant_share` 0.1 (0.03–0.3), a judgment anchored on RAND fn 5. Reasonable for the developer/regulator part, too high for the misuse part.
5. `uptake_adj` 0.5 (0.15–1.2), a judgment whose cited anchor points lower (finding 5).

What would most improve the model: tie the misuse/misalignment split to what the catastrophe-relevant data actually covers (finding 1). Size the moral-hazard and deployment-acceleration harm on the same base as the benefit (finding 3). Use the cyber-insurance record as the explicit reference class for uptake.
