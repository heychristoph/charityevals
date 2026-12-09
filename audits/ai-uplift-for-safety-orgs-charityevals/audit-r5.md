# Audit: ai-uplift-for-safety-orgs-charityevals, round 5 (scoped verification of round 4)
Result: 1.708e-4 daly/$ = 0.171 years of healthy life per 1,000 dollars (range −0.058–2.956, 30% of draws at or below zero, as audit-model prints them: the page's); cause median 0.336 (×0.51). Verdict: pass.
Model-sha: 45e760a9226606af2827c086b4553984427b3542c6bd143e073c1afc8467353c
Rules: 0.9.0
Scope: unchanged from round 4. This is an idea model: a vendor-neutral coaching programme for about 41 AI-safety organisations over five years, with the roll-out run as a staggered uplift trial. Budget about $3.79M, 29% of it on the measurement.
Preflight: passes (no blocking line). The peer-mention medium from round 4 no longer appears. Two lows remain. `fb_share_working`'s range swings the result past zero, as designed. The stored simulation is reported as out of date, even though the change notes say summaries.ts was re-run (L1 below).
Auditor: independent. Scoped to round 4's two mediums and the changes made for them.

Previous round (audit-r4.md, 0 high, 2 medium):
- M1 (the model's text still described the shared misuse share by its old anchor): **resolved**.
  - (a) `field_misuse_share`'s explainer now names the fact's anchor: "our coding of Coefficient Giving's and the Survival and Flourishing Fund's 2025 AI grants by whether they work against misuse". MATS's tracks (10%, 3% to 25%) are described as the anchor the shared figure used before it was re-coded. This matches facts/catastrophe.json `ai_safety_grants_misuse_share` (0.04 / 0.08 / 0.15, judgment, grant-coding source).
  - (b) `ai_misuse_spend_share` is now 0.04 (0–0.12), stated as half of the shared 8%. The MATS source is dropped, so the row's arithmetic gives its value.
  - (c) The write-up history (line 108) now ends: "re-anchored from MATS's mentor tracks to funders' 2025 grants, 10% to 8%, which lowered the result by about a sixth". The sources list (line 125) cites the grant coding, with MATS as the earlier anchor.
  - Effect: 0.1715 to 0.1708, −0.4%, as the fix predicted.
- M2 (peer mention "as in METR's randomised trials"): **resolved**. The opening paragraph now reads "since randomised trials of AI tools have found experienced developers slower with them (19% slower in 2025, [Becker et al.](https://arxiv.org/abs/2507.09089))", and preflight no longer flags it. The other mentions of METR in the write-up and rows cite it as the source of a figure, which is allowed.

Round 4's lows L1, L2 and L4 are fixed as proposed:
- the measurement route note says "about 2% of the value";
- the harm route note says "the row as a whole down to −10%";
- Impact Ops's unverified count is dropped from `orgs_per_year`.

For L3, the builder chose the second option: `fb_evidence_adj` stays at 0.55, and `fb_share_working` now says reason (3) counts only in its low tail. That is consistent with `fb_evidence_adj`'s own explainer.

No new high or medium. These changes are text, plus a 1-point move in a row that carries about 2% of the value. They add no new route, double count or shared-fact change.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| L1 | low | normalization | generated/distributions.json | Preflight still reports the stored simulation as out of date, although the change notes say summaries.ts was re-run. A concurrent change to a shared fact may have come after that run. | Preflight: "ai-uplift-for-safety-orgs-charityevals's simulation is out of date". | Re-run `npx tsx scripts/summaries.ts` just before merging. | Range only. |
| L2 | low | presentation | `ai_misuse_spend_share` | The explainer halves twice in words: "half the field's misuse share ... halved because ...". It also calls the high end of 12% "somewhat above the field's share at its high end", but the shared figure's high end is 15%. | Row explainer; facts/catastrophe.json (high 0.15). | Read "Anchor: the field's misuse share (...about 8%, 4% to 15%), halved because ...: 4%, from 0 (...) to 12% (somewhat above the field's central share)". | None. |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| field_misuse_share | facts/catastrophe.json `ai_safety_grants_misuse_share` | shared, read correctly | 0.04 / 0.08 / 0.15, Coefficient Giving's and SFF's 2025 grants coded by us. The row's text now names this anchor. |
| ai_misuse_spend_share | none (judgment derived from field_misuse_share) | n/a | The MATS quote has been removed. The value is half the shared figure, as stated. |
| fb_share_working, fb_evidence_adj, write-up opening | arxiv.org/abs/2507.09089 | verified (round 3) | "allowing AI actually increases completion time by 19%" |

## Drivers
1. `fb_share_working` (judgment, signed: −0.063 to 0.505). It is the main source of the 30% of draws at or below zero.
2. `ai_catastrophe_chance` (shared slider: 0.013 to 1.708).
3. `@catastrophe.ai_misuse_catastrophe_cut_per_million` (shared: 0.035 to 1.526). The model reaches it through `field_misuse_share`, which reads the shared 8%.
4. `mobiliser_share` and `win_years_counted` (shared).
5. Of the model's own judgments: `fb_work_years` (0.061 to 0.432), `orgs_per_year` and `fb_evidence_adj`.

What would most improve the model is unchanged: a pilot's measured change in output, which the staggered trial itself would provide.
