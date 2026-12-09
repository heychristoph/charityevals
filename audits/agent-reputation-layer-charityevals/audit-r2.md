# Audit: agent-reputation-layer-charityevals, round 2
Result: 1.457e-5 daly/$ = 0.0146 years of healthy life per 1,000 dollars (range 0.000–0.187, 21% of draws at or below zero, as audit-model prints them: the page's). Verdict: pass.
Model-sha: babcd595b65ab9325bdc007460935c690c75f16c44ff083215663e2cc0e6a547
Rules: 0.9.0
Scope: unchanged from round 1 (an idea; our version now framed as what KnowThat.ai and AIR lack: verification against Sybil reports and identity churn, operator linkage across networks, an open licence). Scoped verification of round 1's highs and mediums and the changes made for them.
Preflight: pass (one low line: generated/distributions.json out of date, the generic line).
Mechanical: audit-model prints no lint or invariant finding; the tornado's top judgments are ai_catastrophe_chance, the shared misuse catastrophe cut, mobiliser_share, win_years_counted, catastrophe_relevant_share and uptake_adj.

Previous round:
1. (high) KnowThat.ai and AIR not named; counterfactuals too high: resolved. Both are named in the summary, the write-up (with links), the version text and both counterfactual explainers; the version is reframed as what they lack; misuse_counterfactual 0.2 (0.07–0.45) and autonomous_counterfactual 0.3 (0.15–0.6), as asked; version V3 added as a ruled-out version route and a gap, with a quick estimate.
2. (high) One relevance share blended across the two parts, letting fraud work take the misuse preset's weight: resolved. catastrophe_relevant_share is now the misuse part's (0.08, 0.02–0.25), autonomous_relevant_share is new (0.3, 0.1–0.6), and ai_evidence_adj weights them by ai_misuse_value_share. The builder kept ai_misuse_cost_share at 0.6 as the share of all the record's work instead of re-judging it as the share of catastrophe-relevant work. Checked, and the builder is right; round 1's fix text was inconsistent on this point. With v = c·Mm / (c·Mm + (1−c)·Ma) (c the cost share, Mm and Ma the misuse and misalignment deaths per $1M), (c·Mm + (1−c)·Ma) × (v·r_m + (1−v)·r_a) = c·r_m·Mm + (1−c)·r_a·Ma: each part's value times its own relevance, so the fraud cut sits once, on the misuse part. Re-judging c down to the catastrophe-relevant split (~0.29) and also keeping the per-part r's would cut fraud twice (about ×0.29/0.6 on the misuse part). The explainer's equivalent (0.6×8% against 0.4×30%, 0.048/0.168 ≈ 29% misuse) is right and inside the template's 0–0.3. The one-question rule now holds. At default the misuse part still carries 97% of the value after relevance (ai_misuse_relevant_value_share 0.975, from 0.993 before), which comes from the shared presets (the misuse catastrophe cut is ~450× the misalignment one), not from this model. The identity is exact for deaths only (new finding 1, low).
3. (medium) Write-up said the misuse part carries nearly all value through fraud: resolved. "What drives the result" now says only the 8% catastrophe-relevant misuse is valued at the misuse cut, not fraud; the summary says the same. A wording slip remains (new finding 2, low).
4. (medium) Harms understated: resolved. speedup_harm_share −0.10 (−0.4 to 0), with the reference class (peers' −4% to −12%) and the dilution argument; hazard_harm_share −0.12 (−0.3 to 0), split into false trust and churn (−5%, ERC-8004 anchor), strategic good behaviour (−5%) and power concentration (−2%).
5. (medium) uptake_adj unanchored, high end above a typical project: resolved. 0.35 (0.1–1), anchored on KnowThat.ai's 214 operators (~1% of deployers), AIR and ERC-8004, the high end at a typical project with the output that would reach it named. The arithmetic is loose (new finding 3, low).

No new high or medium: the changes moved the result 0.0659 → 0.0146 (−78%), in line with round 1's scratch runs plus the lower uptake and larger harms.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | structure | ai_misuse_value_share, ai_evidence_adj, ai_misuse_relevant_value_share | The weight v is computed from deaths per $1M only, but the same ai_evidence_adj also scales ai_future_dalys. For the extinction cut, misuse's share of value is 0.6×1.039 / (0.6×1.039 + 0.4×0.771) = 0.67, not 0.993, so the future-generations part gets about 0.08 relevance where its own mix gives 0.15. The explainer's "exactly" holds only for deaths. At default (no weight on lives that never start) the effect is nil; with that weight on and a low discount rate the future part is understated by about half. | facts/catastrophe.json cuts per million; model rows | Apply the relevance per part where it acts: put r_m and r_a into ai_deaths_per_million and ai_future_per_million (c·r_m·Mm + (1−c)·r_a·Ma) and keep only uptake_adj in ai_evidence_adj; or compute v from w-weighted deaths and future DALYs. Drop "exactly" otherwise. | nil at default; up to roughly +25% at the future-generations slider's far end (estimate) |
| 2 | low | presentation | write-up "What drives the result" | "this small part still carries {{row:ai_misuse_value_share}} of the value before relevance" calls the 8% relevant share "this small part" but shows the pre-relevance share (99%). | write-up line 92 | Show {{row:ai_misuse_relevant_value_share}} (97%) and drop "before relevance". | text |
| 3 | low | source | uptake_adj | The anchor says ~1% of deployers report to KnowThat.ai, then "a few percent of operators, so about a third of that", which doesn't follow from the 1%. | explainer | State the step: the share a typical project's uptake implies against the registries' share, and the resulting 0.35. | none |
| 4 | low | presentation | write-up "How this model was checked" | Says round 2 is pending. | write-up line 124 | Record round 2's outcome. | none |

## Sources checked
Not re-fetched in this scoped round: KnowThat.ai and AIR were verified in round 1 and the builder's notes record re-checking them; the new explainer figures (214 operators, 8,400+ reports, 529 incidents) match round 1's verified quotes. The Integrity Institute Form 990 figures (finding 8 of round 1, a low) were not checked.

## Drivers
1. ai_catastrophe_chance and the shared misuse catastrophe cut (shared).
2. mobiliser_share and win_years_counted (shared sliders).
3. catastrophe_relevant_share (0.02–0.25): judgment, the misuse part's own share; now carries the fraud discount once.
4. uptake_adj (0.1–1): anchored on the nearest registries.
5. misuse_counterfactual (0.07–0.45): anchored on KnowThat.ai.
