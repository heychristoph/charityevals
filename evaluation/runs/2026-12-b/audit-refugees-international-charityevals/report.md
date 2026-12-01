# Report: audit of refugees-international-charityevals, round 1

**Verdict: fix needed.** 3 high, 3 medium, 9 low. Findings: `sandbox/audits/refugees-international-charityevals/audit-r1.md`.

Result as audited: 0.0327 years of healthy life per $1,000 (page range 0.0063–0.165, 0% of draws at or below zero); cause median 0.570 (×0.057, traced to thin branches, the 30% mobiliser share, the 36% next-dollar share and 4.5–15% credit shares; no wrong row behind the gap beyond the findings). With the three formula/shared-figure fixes (#1, #3, #4) it would be 0.0335.

- High: (1) Costa Rica's branch omits its missing-data step (`cri_total_adj`), preflight-blocking, −7%; (2) no `gaps` list, preflight-blocking, with a 30% catch-all; (3) `sdn_displaced_share` typed (50%) in place of the shared `@humanitarian_response.funding_advocacy_displaced_share` (60%), −3%.
- Medium: (4) Haiti's evidence adjustment applied twice in `hai_total_adj`, +12%; (5) the write-up types stale results (0.11, 0.16, 0.13) against a live 0.033, and branch shares that the formulas don't give; (6) Costa Rica's 20% counterfactual is explained with timing reasons that `$win_years_counted` already covers (Convention 5), up to +28% if read that way.
- Low: Haiti's period (2023 launch, Haiti absent from the 2024 annual report, ~−8%); access branch assumes all blocked aid lost (NRC counts half reused); `sdn_counterfactual_adj` not anchored on the shared collective-advocacy figure; no host-country effects row; no implementation step for Costa Rica's decree; `cri_evidence_adj` repeats the 48-vs-60% doubt; CBP January quote not verbatim; UNHCR sources unreachable; stored simulation out of date.

## Sources I could not access

- UNHCR, Costa Rica Annual Results Report 2024 (https://www.unhcr.org/us/sites/en-us/files/2025-06/costa_rica_arr_2024_54.pdf): HTTP 403 (curl and web fetch). Sets `cri_permits_per_year`.
- UNHCR, Costa Rica factsheet January–June 2024: HTTP 403. Cited in `cri_share_due_to_reform`'s note.
- CBP monthly updates: 403 to curl and to `scripts/fetch.sh`; read through the web-fetch agent (verified). web.archive.org was not reachable through the proxy.

Everything else (the 2024 and H1-2025 accounts, the 2024 annual report, Refugees International's April 2026 Costa Rica report, World Bank API, OCHA FTS API, EconPapers abstract, IZA working paper) was read and matched.

## Skill: unclear, missing or wrong

- Severity of a 10–25% double count that is also a plain formula typo (#4) is not stated: section 6 gives "moves 10–25%" as medium and "any breach of section 2's rules" as high; I used the effect (medium).
- Convention 5 against a contribution-style counterfactual on a won reform: several site models pair `$win_years_counted` with a "share due to advocacy at all" counterfactual. Whether that is one question answered twice or a mixture (chance it needed advocacy × years brought forward) is not settled in templates.md or normalization.md 2.9; I filed it as medium with an explainer fix.
- One consistent way for **displaced aid's value** is not settled: NRC and JRS value displaced aid like the aid kept (humanitarian), Save the Children at `@aid_value.oda_vs_cash`; the shared displaced-share fact says the money comes from development aid, which points to the latter and would turn this model's Sudan branch negative. Normalization 2.20 needs one rule.
- Severity for an **unreachable** source on a non-top-10 reach input is not given (section 3 covers mismatch and unsupported only); I filed it low.
- The output header asks for the "range as audit-model prints them" but audit-model notes the stored simulation is stale (preflight low); it reruns the simulation itself, so I used its figure.

## Not modelled or improvised

What the model leaves out, folds into a catch-all or models with a stand-in (shares of the result at the defaults as built; of spending where stated):

- **Other campaigns, a catch-all** (`other_wins_ratio` 42% of the modelled branches = **~30% of the result**): Ukraine localisation of aid, the Gaza scorecard on aid obstruction, the US Sudan envoy, genocide determination and pressure on the UAE, the Destination Reception Assistance Act and #LetAsylumSeekersWork (neither passed), climate displacement (COP29, Uganda), LGBTQ+ refugees' jobs in Costa Rica, the Refugee Fellows, the Refugee Advocacy Lab, and family-reunification parole for Haitians and Cubans. No `gaps` list says so (finding #2).
- **Strategic outreach ($913k, 20% of programme spending)** has no branch of its own: treated as part of the same campaigns (a judgment the rights-advocacy family doc supports).
- **Grants to partners ($212k, 5% of programme spending)** folded into the advocacy cost; their partners (IRCA Casabierta) enter only through Costa Rica's attribution share.
- **Haitian parole (~35% of the result)** uses stand-ins throughout: parolees' US consumption is the shared resettled-refugee share (`@irap.destination_consumption_share`), their home consumption national accounts × the world-median survey ratio × a judged 1.5× (Haiti has no recent survey), the mortality gain is the adult death-rate gap from World Bank figures × a judged 70% (children's deaths valued at the 5–14 band using the adult gap), remittances and the skilled-worker loss are judgments, years in the US a judgment (4, 1.5–15). Host-country (US) fiscal and labour effects are not modelled (≈0 either way). The 2024 cohort is credited to 2024 spending though the processes began in January 2023 (~−8%).
- **Sudan funding (~21%)**: a dollar of the response valued at the shared humanitarian figure × a judged famine premium (1.5); advocacy's share of the funding (3%) a judgment; displaced aid a model-own judgment instead of the shared one (finding #3).
- **Sudan access (~4%)**: the share of aid unlocked by the Adre crossing (2%) a judgment; blocked aid assumed wholly lost (no reuse elsewhere).
- **Costa Rica work permits (~10% as built, ~5% once its missing-data step is applied)**: the effect is a stand-in from Colombia's PEP regularisation (Venezuelans), scaled by a judged 40% for a work permit alone; the permit count is from an unread UNHCR report; no implementation step for the decree's documented gaps.
- **Credit**: every branch's counterfactual and Refugees International's share of the advocacy are judgments with no study behind them; the next-dollar share (36%) is the shared next_dollar fact.
