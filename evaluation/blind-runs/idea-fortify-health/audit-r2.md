# Audit: wheat-flour-iron-fortification-charityevals, round 2

**Not independent.** As in round 1, no subagent tool was available, and the coordinator said to run the audit-cea skill as a fresh pass by this agent and log it as not independent. This round checks round 1's findings and the changes made for them, and looks again over the rows those changes touched (value_per_death, the new ntd_death_share_neonatal, the story, the summary and the write-up).

Result: 0.002473 uov/$ = 0.6493 years of healthy life per 1,000 dollars (range 0.000–3.076, 21% of draws at or below zero, as audit-model prints them); cause median 0.3218. This includes the site's estimate-age discount from `source.published` 2016-06-30 (without it, about 1.08). Verdict: pass.
Model-sha: 3fe06dd67449005386b83687578a492df7f2fbbafcbfa4ec7e9c051d8c0db503
Rules: 0.5.8
Scope: as in round 1. The new charity supplies premix, dosifiers and technical help to roller flour mills in India's wheat-eating north, pays for the premix itself, and is counted over the shared five years.
Preflight: pass (audits/preflight-r2.txt. The only lines are low: stale-fact warnings from the blind date, and generated summaries not rebuilt). check.ts: all models valid.
Previous round: audit-r1.md (1 high, 1 medium, 4 low).

## Round 1 findings

| # | Round-1 severity | Status | Check |
|---|---|---|---|
| 1 | high | resolved | `ntd_death_share_neonatal` 0.8 (0.6–0.95) is now a ranged judgment, anchored in its explainer on Blencowe 2010 Tables 1 and 3. `value_per_death` = (share × `@moral_weights.givewell_neonatal` + (1 − share) × `@moral_weights.givewell_age_post_neonatal`) × `$life_value_multiplier`, which is about 87 uov rather than 116.3. `share_under5` stays 1, and its explainer points to the finer bands. Result 0.6674 → 0.6493 (−2.7%), close to the −3% expected. |
| 2 | medium | resolved | "What drives the result" now gives anaemia over half, earnings more than a quarter and neural tube defects about a seventh (changed to "an eighth" in this round, after the neonatal fix). The typed 60% and its range are now `{{row:iron_flour_vs_trials}}` and `{{range:iron_flour_vs_trials}}`. The counterfactual clause reads "no other organisation's work on these mills to subtract ({{row:counterfactual_adj}} of the flour counted)". The NTD bullet now says how deaths are valued (first 28 days, rest of the first year). |
| 3 | low | resolved | story.questions are flour_tonnes_per_mill, share_of_mills_partnered, flour_kg_per_person_year, implementation_adj, iron_flour_vs_trials and iq_gain_lasting_share, which are the tornado's top model inputs after the shared sliders. |
| 4 | low | resolved | mill_support_cost_per_mill's source title cites "the Zambia costing table". |
| 5 | low | resolved / left | delay_years now cites the shared new-charity figures as its anchor and stays a judgment. theoretical.url is left as is, because the incubator's page may not be read in the blind run. |
| 6 | low | left | flour_mills_india stays a point value, because share_of_mills_partnered's range carries the uncertainty about how many mills are reached. It has no effect at the default. |

## New checks (no finding)
- The model's own explainers no longer type numbers that a row holds (`{{row:mortality_reduction}}` replaces the typed 46%).
- Deaths and stillbirths are each counted once. Stillbirths use `@givewell_shared.uov_per_stillbirth`, and live-born deaths use the age-band value above. Neither appears in other_unmodelled_share.
- Value shares after the fix: anaemia about 58%, earnings about 30%, neural tube defects about 12% (deaths 365 + stillbirths 158 of about 4,390 uov, worked from round 1's figures with deaths valued 26% lower). The write-up now says "about an eighth" for neural tube defects rather than "a seventh".
- The write-up's "How this model was checked" says the audit was not independent and lists the round-1 fixes.

## Drivers (tornado, after the fix; shared sliders aside)
1. flour_tonnes_per_mill: 0.32–1.03
2. share_of_mills_partnered: 0.36–0.96
3. flour_kg_per_person_year: 1.04–0.47
4. implementation_adj: 0.39–0.82
5. iq_gain_lasting_share: 0.49–0.91
6. iron_flour_vs_trials: 0.46–0.84

No high or medium findings remain.
