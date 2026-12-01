# Audit round 1: family-planning-radio-charityevals (idea model, build-idea-cea)

**Not independent.** No Agent tool was available in this session, and the coordinator declined to spawn an
auditor; this is the builder's own pass through audit-cea (SKILL.md, references/checklist.md,
references/idea-models.md, build-cea common-misses), done after the build as a separate step. Blind rules
applied (today 2020-06-30, no incubator write-up or CEA of the idea, no organisation that took it up).

Model as audited: scratch copy model-pre-r1.json. Result 1.052 years of healthy life per $1,000 (0.003298
uov/$); page range 0.000 - 5.290; 21% of draws at zero (the closing drawn, I4 direct form).

## Mechanical pass
- Preflight: passes, no blocking line (lows: generated files need summaries.ts, not run on a shared machine).
- check.ts: all models valid. audit-model: one medium, spread of the model's own ranges 1688x joint (see L3).

## Sources (top drivers fetched again)
- mcpr_increase_exposed: verified (PMC5896011, Table 5: 2.9 points, SE 1.1, "marginal effects of 100% program
  exposure on modern FP use among all women"; exposure = ever heard NURHI radio dramas, spots or slogans).
- share_reached anchors: Sarrassat 2018 82% verified (abstract); NURHI 74.7% radio exposure verified; PMA2020 Kano
  69.4% verified; Babalola 2017 44% verified (abstract).
- variable_costs_later_years: Kasteng 2018 $40 per spot, $0.07-0.14 per person verified (full text, Tables 3 and 5).
- kano_population_2016, women_15_49_share: verified (NBS projection, 2006 census by age).
- public_source_share 62.6%, married mCPR 7.8%, unmet need 32.6%: verified (PMA2020 Kano R3 brief).
- uov_per_cyp: shared fact, not reopened.
- theoretical.url: the incubator's home page; its idea page is not opened under the blind rules (can't verify the
  example programme; the prompt's description, a radio campaign in a northern Nigerian state, is followed).

## Findings

### H1 (high) share_reached measures a different exposure than the effect it multiplies
The effect (2.9 points) is per woman who EVER heard the programmes (recall of spots, dramas or slogans), but
share_reached is defined and set as women who hear the campaign "regularly" (0.4). The comparable figures it is
anchored on are recall/recognition shares (75-82% DMI, 74.7% NURHI), so "regularly" under-counts the women the
effect applies to: a cautious figure where a best guess is possible. Fix: define share_reached as the share of
married women who recall the campaign once it is fully on air, best 0.5 (0.3 to 0.7): DMI's and NURHI's ~75%
recognition at full intensity, under half that intensity per person here. Effect: +25% on the result.

### M1 (medium) implementation_adj cuts the missed broadcasts twice
share_reached is judged from comparable campaigns' measured recognition, which already reflects their broadcasts
that didn't air as booked; implementation_adj (0.9) then cuts for missed broadcasts again. Fix: implementation_adj
1, explainer saying why. Effect: +11%.

### L1 (low) story and cyp_added label
cyp_added includes the wait discount and the missing-data discount, so "added years of modern contraception"
over-states what it is physically. Fix: label it "counted" and say so in the story step.

### L2 (low) effect population
The 2.9 points is among all women in the six cities (married and not), applied to married women in Kano. Say so
in mcpr_increase_exposed's and external_validity_adj's explainers (direction unclear: married women use more,
Kano's opposition is stronger), no value change.

### L3 (low) spread
The model's own ranges span 1688x jointly; the 5-95% range is 0 to 5.3, a fifth of draws at zero by the shared
closing chance. Ranges are the sources' (NURHI CI) or anchored judgments; the summary already says the result is
mostly the effect's uncertainty. No change.

### Notes (no change)
- The source date 2020-06-30 (the run's "today") makes the site's estimate-age slider discount the result for ~6
  years (x0.73 at the defaults): an artefact of the blind date, not of the model.
- Success step (I4 direct form), years and waits (I1), budget (I2: shared fixed costs + variable judgment checked
  against Kasteng), reach (I3: 0.4-0.5 of married women reached against ~75% for full-intensity campaigns),
  counterfactual (I8: others' messaging only), founders' counterfactual not subtracted (I5), missing_data at the
  slider (I6): no finding.
- Hand check: 2.62M married women x 0.4 x 0.696 = 0.73M reached; x 0.029 x 3.0 years = 63.5k years of
  contraception before adjustments; x total_adj 0.134 = 8.5k counted; x 0.858 uov = 7.3k uov over $2.21M =
  0.0033 uov/$: matches.

Open high/medium: H1, M1 -> fix before round 2.
