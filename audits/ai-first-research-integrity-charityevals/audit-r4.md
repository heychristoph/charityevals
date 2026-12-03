# Audit: ai-first-research-integrity-charityevals, round 4
Result: 0.001041 daly/$ = 1.041 years of healthy life per 1,000 dollars (range 0.000–10.16, 20% of draws at or below zero, as audit-model prints them: the page's); cause median 0.3333 (×3.12). Verdict: pass.
Model-sha: f7bd361e43e51afed31a54bf635b61d081d44ec052ef19522e34c2e24592a723
Rules: 0.7.1
Scope: an idea with no accounts: our AI-first version of the Coefficient Giving incubation RFP line on strengthening research integrity through replication and fraud detection, including AI-enabled tools, filled in as screening the trials behind WHO's maternal and newborn guidelines and their Cochrane reviews. The RFP page returns HTTP 403 to scripts; the idea's text was taken from inventory/ideas-2026-11.md lines 113-131 and the write-up's quote. This round fully audits what changed after the steelman route audit (diffed against the round-3 model, sha 77356db3…, kept in /home/user/wt-pr76): a birth asphyxia and newborn sepsis branch (`nb_dalys_world`, `nb_dalys_per_year`, `nb_burden_share_guided`, `nb_research_dalys`, `nb_value_per_death`, `nb_yld_share`), entering `uov_bridged` and `dalys_direct`; five new shared facts in facts/death_ages.json (`newborn_asphyxia_sepsis_dalys_world_2023`, `_deaths_per_daly_world`, `_yld_share_world`, `_share_neonatal_world`, `_share_postneonatal_world`); `unmodelled_benefits_adj` 0.15 → 0.27 (stillbirths added, +12%); a `routes` list (10); summary and write-up updated. The budget, the screening chain and every maternal and preterm row are as round 3 passed them.
Preflight: pass (no blocking line). Output:
```
# ai-first-research-integrity-charityevals
low generated generated/distributions.json: ai-first-research-integrity-charityevals's simulation is out of date: run npx tsx scripts/summaries.ts
passes (no blocking problem)
```
Previous round: round 3 passed with no open high or medium. Result moves 0.7197 → 1.041 (+45%): the newborn branch adds 9,265 DALYs before adjustments to the maternal and preterm branch's 26,793 (+33% in value: 170,750 of 694,397 uov bridged), and the catch-all ×1.27/1.15 = ×1.10.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | source | `unmodelled_benefits_adj` (stillbirths) | The 1.9 million stillbirths that size the new +12% are cited only in the explainer and write-up (data.unicef.org), which returns HTTP 403 here; the row's source doesn't carry it. | https://data.unicef.org/topic/child-survival/stillbirths/ → 403. | Cite the UN IGME stillbirth report PDF (childmortality.org) with the 2023 figure and its page, in the row's source note. | none |
| 2 | low | presentation | `share_questions_changed` explainer | Its last sentence ("No neonatal sample was found: most of the field's burden is preterm birth … extrapolated") now also carries birth asphyxia and sepsis, whose trials (cooling, resuscitation, antibiotics, chlorhexidine) it doesn't mention. The best guess still holds (it sits below the obstetric samples), but the reader can't see that the newborn branch reuses it. | Explainer; `nb_research_dalys` reads `share_burden_addressable`, which reads it. | Add: "The same figure is used for birth asphyxia and newborn sepsis, whose trials are likewise a mix of large multicentre trials (cooling, resuscitation) and small single-centre ones (antibiotic regimens, cord care)." | none |
| 3 | low | missing-route | `routes` | Two routes from my list are not in `routes`: a guideline held back while a flagged trial is investigated delays good recommendations (a harm of the flags, beside the panels' time), and the infertility-review version (Tang et al. 2025: 41% of trials with concerns; value mostly money redirected from ineffective IVF add-ons in rich countries). Both are small: the first a few percent within the panels'-time harm, the second below the maternal version per dollar of team time. | Route list below. | Add the delay to the left-out "Time review groups … spend acting on the flags" route's name and note; add "Version: infertility and gynaecology reviews" as `ruled-out` with the quick estimate. | none |
| 4 | low | presentation | generated data | Stale simulation (preflight low). | Preflight. | Run `npx tsx scripts/summaries.ts` at merge. | none |

## Sources checked
New facts, checked against WHO's GHE API (https://xmart-api-public.who.int/DEX_CMS/GHE_FULL, causes 510 and 520, both sexes, 2023; I summed every country's rows, 183 countries, 4,026 rows a cause):

| Row | URL | Status | Note |
|---|---|---|---|
| `newborn_asphyxia_sepsis_dalys_world_2023` | GHE_FULL cause 510 and 520 | verified | Cause 510 TOTAL: deaths 506,850, DALYs 51,354,456, YLD 4,420,732; cause 520 TOTAL: deaths 237,716, DALYs 24,649,715, YLD 2,628,464. Sum of DALYs 76,004,171, exactly the fact. |
| `newborn_asphyxia_sepsis_deaths_per_daly_world` | same | verified | 744,566 / 76,004,171 = 0.0097964. |
| `newborn_asphyxia_sepsis_yld_share_world` | same | verified | 7,049,196 / 76,004,171 = 0.0927475. |
| `newborn_asphyxia_sepsis_share_neonatal_world` | same | verified | D0T27: 482,336 + 236,302 = 718,638; / 744,566 = 0.965177. |
| `newborn_asphyxia_sepsis_share_postneonatal_world` | same | verified | M1T11: 21,285 + 145 = 21,430; / 744,566 = 0.0287819. The remainder (4,498) is 4,233 at 1-4 and 265 older, so the 1-4 weight for it is right. |
| `nb_burden_share_guided` | https://pmc.ncbi.nlm.nih.gov/articles/PMC12460252/ | context (judgment) | Du et al. is cited only to say WHO's asphyxia burden errs low; the 30% is half the field's 60%, a judgment with its reasoning. Not a top-10 swing. |
| `unmodelled_benefits_adj` (stillbirths) | https://data.unicef.org/topic/child-survival/stillbirths/ | unreachable (403) | #1. `@givewell_shared.uov_per_stillbirth` is read as a shared figure in the reasoning (21 against 84 for a newborn death). |
| Idea | https://coefficientgiving.org/funds/effective-giving-and-careers/request-for-proposals-incubation/#program-team-ideas | unreachable (403) | Text from inventory/ideas-2026-11.md lines 113-131 and the write-up's quote. |

## Routes
My list, made from the RFP line ("replication and fraud detection, including AI-enabled tools") and the lenses before reading `routes`:

| Route (your list, made before reading the model's) | Quick estimate | In the model? | Status |
|---|---|---|---|
| Maternal and preterm care follows corrected guidance | 110M DALYs × 0.75 × 0.7 × 0.05% × 0.3 × years: three quarters of the modelled | branch | modelled |
| Birth asphyxia and newborn sepsis care follows corrected guidance (same reviews) | 76M DALYs at half the guided share: +33% of the first branch | branch | modelled (new) |
| Stillbirths prevented by corrected antenatal and intrapartum care | 1.9M × 21 / 84 of a newborn death at half the guided share: +12% | catch-all | catch-all |
| Other neonatal conditions (congenital anomalies, jaundice) | small, less trial-decided | left out | left-out |
| Research waste avoided, deterrence, open tools reused by other review groups | +18% | catch-all | catch-all |
| Replication of doubtful findings (named by the source) | another programme's cost | ruled out | ruled out; reason holds |
| Version: another field of LMIC guidelines | the team has no spare time | ruled out | ruled out; reason holds |
| Version: infertility and gynaecology reviews | money redirected in rich countries, below the maternal version | not listed | missing from the list (#3, low) |
| AI systems: medical answer engines stop citing retracted trials | small, inside the open-tools part | catch-all | catch-all |
| Harm: wrong corrections from false flags | 15% of changes wrong, netted | modelled | modelled |
| Harm: false flags hurt honest researchers | −3% | catch-all | catch-all |
| Harm: panels' and journals' time | a few % | left out | left-out |
| Harm: guidelines held back while flags are investigated | a few %, inside the above | not named | #3, low |

Counted once: the two branches count WHO's separate causes (preterm complications; asphyxia and trauma; sepsis), so no condition's burden is in both; a guideline question covering several conditions counts each condition once through `decision_coverage`, as both overlap notes say. The newborn branch adds no screening hours because `field_trials` already included the newborn reviews (round 1's explainer: "with the newborn and gynaecology reviews WHO also uses"), so the earlier model paid for screening it didn't credit; the new branch fills that gap rather than adding reach. Stillbirths are not in either branch's DALYs (GHE counts no DALYs for stillbirths). Ceiling: the model's yearly DALYs before the chance of adoption are under 0.05% of the screened conditions' burden.

No steelman inflation: no existing parameter moved; the new branch takes half the field's guided share (30% against 60%) and the shared chain otherwise; the catch-all's low end moved only by the stillbirths' +3% low. Harms: the wrong-correction harm scales with the new branch (it is inside `net_correct_change_share`), so harms got the same treatment.

Write-up and summary against the model: "for a quarter of the result, for babies with birth asphyxia or infections" holds (3,730 of 15,786 DALYs after adjustments, 24%); the routes table's shares match `routes`; live tokens; no comparison with other charities.

Peers: ×3.12 of the cause median, within 10×.

## Drivers
1. `mobiliser_share` (shared slider).
2. `missing_data_discount` (shared slider).
3. `years_brought_forward` 4 (1–10), judgment (round 1).
4. `uptake_change` 20% (5–40%), judgment with three anchors (round 1).
5. `share_unmasking` 10% (3–30%), judgment anchored on Xu et al. 2025 (verified in round 1).
`nb_burden_share_guided` is not among the twelve largest swings. A neonatal sample of trustworthiness screening (Cochrane Neonatal reviews screened with TRACT) would improve the new branch most.

Re-stamped (3 Dec 2026): 0/0 guard on the newborn branch (Codex review); no value changes. Mechanical: headline 1.041 → 1.041 (−2.2e-14%), against HEAD~1.
