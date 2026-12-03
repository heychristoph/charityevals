# Audit: secret-loyalties-investigations-charityevals, round 4
Result: 2.562e-5 daly/$ = 0.02562 years of healthy life per 1,000 dollars (range 0.000–0.2543, 20% of draws at or below zero, as audit-model prints them: the page's); cause median 1.468 (×0.01746). Verdict: pass.
Model-sha: a2df3e0459c7947fdcdbcd9548e321d593c423602c085487083c9a26dfa4ec6a
Rules: 0.7.1
Scope: a scoped verification of round 3's one high (`ai_misuse_cost_share`) and the changes made for it (model as committed in feab0bed, unchanged since; write-up as of 2026-12-03 10:56). Programme unchanged: the source's version, a US nonprofit of about five that red-teams the five US frontier companies' data-poisoning defences and reviews who can change specs, data and pipeline code, $4.86M over five years. The source page (coefficientgiving.org/tailwind/initiatives/) returns 403 to scripts; read from the write-up's quotes and inventory/ideas-2026-11.md lines 139 and 153.
Preflight: pass (no blocking line). Output:
```
medium shared-fact team_size_at_scale: "Staff once at full size (full-time equivalents)" = 5 is typed into frontier-lab-accountability-charityevals too (team_size_at_scale): one figure belongs in a shared fact (facts/*.json, with its source and range) that both read; if they are different quantities, a waiver in src/engine/normalization-waivers.json, "shared-fact-pair": { "frontier-lab-accountability-charityevals team_size_at_scale = secret-loyalties-investigations-charityevals team_size_at_scale": "<why they differ>" }
low simulation ai_misuse_cost_share: alone at 0.00..0.100 it moves the result ×1.00 / ×10.5: a calendar year drawn, a remainder of large figures or a net near zero?
low generated generated/distributions.json: secret-loyalties-investigations-charityevals's simulation is out of date: run npx tsx scripts/summaries.ts
passes (no blocking problem)
```
The shared-fact line is round 3's low 3 (a false positive: two organisations' judged team sizes), still to waive. The simulation low is expected: the misuse share's high end is the cyber reading at Rethink's misuse cut.
audit-model: one medium, "far-below" (0.0175× the cause median), traced in rounds 2 and 3 to the misalignment-only cut (METR, Redwood and MIRI sit at the same level): explained, not a finding.

Previous round:
- Round 3 finding 1 (high, `ai_misuse_cost_share` 5% raised past its anchor): **resolved**. The row is {low 0, best 0, high 0.1}, kind judgment, and the explainer gives the family rule ("work aimed at both counts there"), Davidson's attackers and his paths ending in a power seizure, the owner rule, the poisoning-feasibility source (now cited by URL) and the 10% high end as the cyber reading. The outside-attacker route is `ruled-out` with share 0, its note giving the ×5.8 / ×10.5 sizes at the misuse cut. Result 0.1479 → 0.02562, as round 3's scratch copy predicted. The text that rested on the 5% is reverted: the summary names the AI slider, the typical cut and uptake as the biggest swings; the story question is back to "work against weapons or cyber misuse rather than a power grab"; the write-up's routes table, "Counting each change once", Effect bullet, "What drives the result" ("about tenfold" at 10%), "Misuse or not" and the gap (77-fold) all match the model; "How this model was checked" records that round 3 reverted the 5%.
- Round 3 lows 2–4: 4 is fixed (the "Misuse or not" paragraph now says the owner's rule, not another model); 2 (whitepaper threat-list quote) and 3 (team-size waiver) remain, builder's to fix.

No new high or medium introduced by the changes.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | routes / presentation | routes "Staff who go on to other AI-safety jobs"; write-up routes table and gaps | The left-out alumni route's quick estimate was re-done after round 3 at "the field's typical mix of AI-safety work (10% aimed at misuse, 3% to 25%)", giving +570% (share 0.827) where round 3's own list had +20% to +35% at the model's cut. The 10% field misuse share has no source, and at Rethink's 450× misuse multiple it carries almost all of the +570%. It moves no number (left out, pending the family proposal, allowed by "one consistent way"), but the write-up prints +570% as the route's size. | routes note; write-up line 23 and the gaps bullet | Name an anchor for the field's misuse share in the proposal (e.g. the share of the AI-safety field's FTE in dangerous-capability evaluations and misuse defences in McAleese 2025's breakdown) or print both figures in the write-up ("+54% at this charity's mix, up to +570% if alumni move to the field's typical mix"). | 0 |
| 2 | low | normalization | team_size_at_scale | Round 3 low 3 still open (preflight shared-fact pair, a false positive). | preflight | Add the waiver in src/engine/normalization-waivers.json: "different organisations' judged team sizes, each from its own budget anchors". | 0 |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| ai_misuse_cost_share | https://newsletter.forethought.org/p/ml-research-directions-for-preventing | verified in round 3 | The quotes now in the explainer are the ones round 3 verified (attacker list; paths ending in a power seizure). |
| ai_misuse_cost_share (feasibility) | https://www.anthropic.com/research/small-samples-poison | verified in round 3 | Now cited by URL in the explainer, as round 3 asked. |
| idea source | https://coefficientgiving.org/tailwind/initiatives/ | unreachable | 403 to scripts; inventory lines 139 and 153 and the write-up's quotes used. |

## Routes
Round 3's list stands (made from the source before reading `routes`). Its one mis-valued route, outside attackers' data poisoning at a 5% misuse share, is now ruled out as the same audits aimed at both kinds of attacker, valued at the misalignment cut by the family rule, with the cyber reading as the high end of the misuse share: status changed from "mis-valued" to "ruled out, reason holds". The other routes are unchanged (company controls modelled; standards bodies, research learning and everyday integrity in the +16% catch-all; procurement left out at +10%; alumni left out pending the family proposal, finding 1 on its printed size; timing and the two versions ruled out; harms −6% in the hazard row). No pair of modelled routes ends in the same change: one branch.

## Drivers
ai_catastrophe_chance (slider), @catastrophe.ai_extinction_cut_per_million (shared), mobiliser_share (slider), win_years_counted (slider), audit_uptake_adj (judgment with a reference class); ai_misuse_cost_share is now only a high-end swing (×10.5 at 10%). What would most improve the model: a company's agreement to be audited (sets uptake) and a sourced attack path from training-data poisoning to a mass-casualty cyber event (would settle the misuse share's high end).
