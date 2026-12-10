# Audit: cool-earth-charityevals, round 6 (scoped verification of rule ecosystem-earth-systems)

Result: 0.01604 years of healthy life per $1,000 (range 0.005560 – 0.05761, 2% of draws at or below zero, as audit-model prints them). Main (844622f8) was 0.01393 (+15%). Composition at the defaults (81.1 healthy years a year): cash 69%, species 12%, pandemic risk 12%, carbon 5%, pollination and breakdown risk 1%.
Verdict: pass
Model-sha: 6eb3343632b841dccb4b73a01970913f1b8a568c8493feaf8b05dbf84054252d
Rules: 0.10.0
Scope: only what rule ecosystem-earth-systems changed in this model (`git diff 844622f8..HEAD`, 38 rows): the tipping factor and species term in `dalys_from_tco2e`; the conservation rows (`for_intact_ha`, `for_amazon_share`, `eco_*`, `species_kept`, `existence_dalys`) and their sums; `for_unmodelled_benefits_adj` (−5% to −10%, biodiversity and water taken out); the summary, story step and write-up. Cash branch, cost and reach as in round 5, not re-audited.
Preflight: 1 blocking line (gaps), pre-existing on main, out of scope. No new blocking line. audit-model's far-above medium is pre-existing (21× on main).

Checks (all pass unless a finding says otherwise):
- Hectares: `for_intact_ha` = `for_lasting_loss_ha_per_year` (866,998 ha × 0.14% × permanence 0.5, the same hectares the pandemic rows use) × `protection_years` × 0.725, × `for_credit` (with counterfactual, evidence, missing data and the branch's unmodelled share), as the tonnes and pandemic rows: 25.7 intact hectares kept.
- Amazon share 70% (50-90%): Peru is 76% of the beneficiaries and the partnerships there are Amazonian (Asháninka and others); PNG and Cameroon outside. Right. Tropical richness, remote-forest pollination weight right.
- No double count: species per hectare only; S in `dalys_direct`, P+R in `uov_bridged`; biodiversity removed from the branch's unmodelled share where the rows were added.
- Text: summary, story and write-up recomputed from the rows (cash 55.9, species 10.0, pandemic 9.9, carbon 4.4, services 0.9 of 81.1): "about two thirds", "about a third", "an eighth each", "a twentieth", "a hundredth" all hold.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | low | presentation | writeup "What drives the result" | "The forest's judgments (the loss rate, what the support changes, permanence) barely move the total" is no longer true: `for_baseline_loss_rate` moves it −16% to +80%, `for_counterfactual_adj` −26% to +31% (already +53% on main). The swings list leaves out `$species_existence_value`, now the widest. | Replace the sentence with "The forest's judgments (the loss rate, what the support changes, permanence) move it by up to about four fifths", and add "the value of a species kept, a reader's setting" to the swings. | none |
| 2 | low | presentation | for_unmodelled_benefits_adj | Water was dropped from the positive side with biodiversity, though no ecosystem row counts local water; the write-up still lists water as not modelled. | Put "water" back in the explainer's positive list (net −10% can stay, as a judgment). | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| @ecosystem.*, @nature.* | facts/ecosystem.json, facts/nature.json | not re-fetched | shared facts, audited with the rule |
| for_amazon_share | (beneficiaries split in the model, Cool Earth annual report) | checked against the model's own country split | no new source |

## Drivers
`$species_existence_value` is now first in the tornado (0.014 at 4, 0.26 at 50,000); then the missing-data discount and the cash branch's judgments. The rule's model-specific inputs (Amazon share, intactness class) move the result under 1%.

Re-stamped (8 Dec 2026): per-model verification's text fixes (shares, sign sentences, explainers) and, for Sierra Club, the unread bridge added to the outcome. Mechanical: headline unchanged, against b36c2df4.

Re-stamped (10 Dec 2026), rule ecosystem-earth-systems: Species value default 400 → 20,000 healthy years (owner, 10 Dec 2026; rules 0.16.0): summary and write-up composition recomputed; no row or value of the model changed. Mechanical: headline 0.01604 → 0.1161 (+6.2e+2%), 24 rows changed, against e2c8e91f.
