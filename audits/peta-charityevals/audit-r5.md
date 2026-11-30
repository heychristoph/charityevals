# Audit: peta-charityevals, round 5
Result: 6.882e-4 ced/$ = 7.857e-8 years of healthy life per 1,000 dollars (range 6.508e-9 – 5.394e-7, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 1.234e-4 (×6.4e-4). Verdict: pass.
Model-sha: eaec4cc90989078c5fe0f1961958727e1fcd50d961861ea26f46b88927bd8355
Rules: 0.5.1
Scope: This is a scoped verification (round 5). It covers r4's one medium and the changes made in `git diff 65f3ac0d 19287ea8`. The scope is unchanged: PETA, Inc., the year to 31 July 2025, the company and institution campaigns, program_spend $19,530,000 in cash.
Preflight: pass. The output was read from the r5 preflight file (08:12 on 30 Nov). The `implementation_adj` medium lint is the checked false positive from r3 and r4. The pledges stop buying a material or a test, for which no shared fulfilment record exists, and the owner proposal is filed. The lows are that generated/ is out of date. audit-model shows `far-below` (×6.4e-4). This was traced in r3 and r4 and is supported: about 12,000 animals a year net, each spared days to weeks.
Previous round (r4):
- r4-1 (medium, the summary still said "10,000 silicone frogs replaced dissected ones"): **resolved**. The summary now says "about 8,000 silicone frogs given to teachers, some used in place of dissected frogs". This is the write-up's wording, and it matches `lab_frogs_given` 8,000 × `lab_frogs_used_share` 0.5.
- r4 lows 2–3: fixed. The `lab_others_per_year` question now says "mice, rats and other animals", and a `lab_frogs_used_share` question has been added. `frog_raw` is multiplied by `(1 + $discount_rate) ^ -1`, and its label says why. The result moves from 7.873e-8 to 7.857e-8 (−0.2%), within the < 0.5% r4 predicted.
- No new high or medium came from these changes. The discount applies to every use of a model, including the first one, which happens in the year. That over-discounts a branch worth 5% of the result by about 2%, which is negligible.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|

No open findings.

## Sources checked
No source changed in this round. The summary's new wording matches the rows that r3 verified: `lab_frogs_given` (Form 990 Part III 4b) and `lab_frogs_used_share` (PETA release, 17 March 2025).

## Drivers
These are unchanged from r4: `$chicken_vs_person`, `$mobiliser_share`, `@welfare_ranges.pig_vs_chicken`, `$win_years_counted`, `$daly_per_sad` (shared), and the fur branch's judgments (`fur_shein_share`, `fur_not_bought_elsewhere`, `fur_partner_share`, `fur_vonmaur_share`). Two things would most improve the model: the retailers' own fur volumes, and PETA's count of Kind Frogs ordered for classes against those handed out.
