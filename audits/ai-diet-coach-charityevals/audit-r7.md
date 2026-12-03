# Audit: ai-diet-coach-charityevals, round 7
Result: 12.84 ced/$ = 0.001466 years of healthy life per 1,000 dollars (range 0.000–0.01160, 22% of draws at or below zero, as audit-model prints them: the page's; generated/distributions.json is out of date, so the range is audit-model's own run); cause median 1.676e-4 (×8.749). Verdict: pass.
Model-sha: a273fd785bcec2430bf9f735edfbb8160b0d9558fea0f01284c5a259c33ccf9c
Rules: 0.7.1
Scope: a scoped verification (round 2+ rules) of round 6's medium and low and the changes made for them (the working-tree diff against 21cb7965 of the model and writeups/ai-diet-coach-charityevals.md: partner_signups, the route shares, the partner route and US version notes, the write-up's route table, partner paragraph and history line), plus any new high or medium those changes introduced. The programme is unchanged: an AI coach (WhatsApp and web) taking Brazilian ad recruits through a 30-day challenge, plus the same coach offered free to Veganuary Brasil's sign-ups; years 2–5 cohorts; about $2.7M over five years. charities/ai-diet-coach.json and the facts are unchanged. Unchanged parts that passed rounds 1–6 were not re-audited.
Preflight: pass (no blocking line, no high or medium). Output:
```
# ai-diet-coach-charityevals
low generated generated/distributions.json: ai-diet-coach-charityevals's simulation is out of date: run npx tsx scripts/summaries.ts
low generated generated/usage.json: out of date for @cpi.usa_2025, @cpi.usa_2016, @brazil.nutritionist_cost_per_hour, …: run npx tsx scripts/summaries.ts
passes (no blocking problem)
```
Previous round (6):
- Finding 1 (medium, `partner_signups` best guess a three-year list as a yearly flow): **resolved** as asked. Value {8,000, 20,000, 60,000}, `kind: "judgment"`, the quote unchanged ("Inscritos na newsletter em português: +60 MIL"), explainer word for word the fix's text (opt-ins to the e-mail series, three campaigns 2021–2023, Meio & Mensagem 14 January 2022 with its URL, 8,000 as a tenth-largest country's 1% of 706,965, 60,000 as the whole list in one year). The preflight's `kind` medium is gone. Result 0.001496 → 0.001466 (−2.0%), exactly round 6's scratch figure. Partner route note: "About 20,000 sign-ups a year (a 60,000 list after three campaigns) … about 1% of the result"; share 0.024 → 0.008. Checked: with the partner branch removed (partner_signups 1 in a scratch copy) the result is 0.001451, so the branch is 1.0% of the result; the other shares were rescaled by about ×1.017 (0.539 → 0.548, 0.195 → 0.198, 0.118 → 0.12, 0.063 → 0.064) and all shares add to 0.999. Write-up route table: 55%, 20%, 1% ("about 1% of the result"), 12%, 6%, matching the model; history line "Round 6 read the 60,000 list as three years of sign-ups: about 20,000 a year (the result fell about 2%)" is right. Two places the fix did not reach are low findings 1 and 2.
- Finding 2 (low, 706,695): **resolved** in both route notes (partner route and the US version now say 706,965); the same typo remains in the write-up's partner paragraph (finding 1).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | write-up, "The version modelled" paragraph | The paragraph still says "That branch is small in Brazil, about 3.5% of the result" and "(Veganuary's 706,695 sign-ups worldwide in 2023)". The branch is now about 1% (route share 0.008; 1.0% by removing it), and the survey says 706.965. | writeups/ai-diet-coach-charityevals.md line 48; scratch without the partner branch 0.001451 against 0.001466; Pesquisa oficial de participantes Veganuary 2023 (BR), p. 2 (round 6). | Write "about 1% of the result" and "706,965". | 0 |
| 2 | low | presentation | routes: the six "Version:" notes; write-up placement table and routes table | The versions' ratios to Brazil were computed against 0.001496 and are now about 2% low, since Brazil fell to 0.001466 while every version keeps its own partner (Argentina 15,000, Mexico 20,000, Germany 120,000, the US and UK Veganuary's English sign-ups). Reproduced: Argentina 0.001623 = ×1.107 (note ×1.08) and at Brazil's meat-meal share 0.001514 = ×1.033 (note ×1.01); the US 0.000815 = ×0.556 (note ×0.54). The placement still holds on the stated reason (about a tenth higher on weaker figures, about level at Brazil's meat-meal share; the summary's "Argentina about a tenth higher" is right). The Argentina note's reason "a partner of known size" for Brazil no longer fits a judged 20,000 a year. | Scratch copies of the current model: net 18.7, land-use 2, meat-meal share 0.65 (0.6), partner 15,000 → 0.001623 (0.001514); round 6's US reproduction 0.000815. | In the model's version notes and the write-up's two tables, write Argentina ×1.11 and "about level (×1.03)", the US ×0.56, Germany ×0.55, the UK ×0.53, Mexico ×0.47, India ×0.16 (each note's own figure / 0.001466); in the Argentina note write "a partner with a published list" for "a partner of known size". | 0 |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| partner_signups | https://veganuary.com/wp-content/uploads/2023/12/Kit-Veganuary-de-Apoio-Empresarial-2024.pdf | verified in round 6 | Quote unchanged; now the anchor of a judged yearly flow, not the best guess itself. |
| partner_signups (Brazil's start and rank) | https://www.meioemensagem.com.br/opiniao/veganuary-uma-grande-oportunidade-para-empresas | verified in round 6 | Cited in the explainer with its date, as round 6 asked. |
| partner low end, US version (706,965) | https://veganuary.com/wp-content/uploads/2023/03/PESQUISA-OFICIAL-PARTICIPANTES-VEGANUARY-BRASIL.pdf | verified in round 6 | Explainer and both route notes now 706,965; the write-up still 706,695 (finding 1). |

## Routes
Scoped: no route added or dropped. The partner route's share follows round 6 finding 1 (0.024 → 0.008, about 1% of the result, checked by removing the branch); the rest were rescaled with it and add to one. The version results are unchanged in absolute terms (Argentina 0.001623 reproduced); their ratios to Brazil moved about 2% (finding 2), which leaves Brazil's choice on its stated near-tie. Nothing in the change pushes the result up: the only value changed lowered it by 2%, on the sources round 6 checked.

| Route | Quick estimate | In the model? | Status |
|---|---|---|---|
| Own ad recruits: animals, climate and air pollution, health | about 99% of the result | modelled | unchanged |
| Veganuary Brasil's sign-ups get the coach | about 1% (20,000 a year) | modelled, share 0.008 | resolved (round 6 finding 1) |
| Exports take up part of the fall | about −8% | left-out, share 0.064 | unchanged |
| Versions: Argentina, US, Mexico, Germany, UK, India | ×1.11 (×1.03 at Brazil's meat-meal share), ×0.56, ×0.47, ×0.55, ×0.53, ×0.16 | ruled out | ratios stale by about 2% (finding 2); choice holds |

## Drivers
Unchanged from round 6: missing_data_discount (slider), tail_years (judgment), deaths_per_tco2e (shared), @diet_effects.health_dalys_per_kg_meat (shared), discount_rate (slider), then evidence_adj, rel_reduction_3m, ai_coach_vs_trial_app, cost_per_registration_2016, ad_spend_full_year, @diet_effects.meat_per_meal_kg and @diet_effects.air_pollution_weight (tornado 0.001006–0.003694). partner_signups is not in the top 12 (the branch is about 1%). Peers: ×8.75 the animal-welfare median, traced in round 5 to the climate and health bridges; not a finding. What would most improve the model is unchanged: a current Brazilian cost per sign-up, an origin-specific air-pollution weight, and Veganuary Brasil's or SVB's own yearly sign-up count, which would make partner_signups observed.

Re-stamped (3 Dec 2026): Value-preserving lows of the passing round fixed (version-ratio wording, write-up typo); headline as the round printed it (0.001466). Mechanical: headline unchanged, against HEAD.
