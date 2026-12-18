# One scale, evaluators' models intact

Implemented October 2026 (the rules below are enforced by src/engine/invariants.ts). Every charity on the site ends up in **years of healthy
life per $1,000**. This note sets out how each model gets there by the same visible steps, while the
evaluator's own model still reproduces its spreadsheet.

Numbers below are engine output at today's defaults (`headline()` in src/engine/model.ts, loaded as
scripts/summaries.ts does), unless marked as an estimate. GiveDirectly (GiveWell, Kenya) = 4.36.

## 1. The principle

**The evaluator owns everything up to the outcome they report, in the unit they report it. We own
everything after it, and those steps are the same for every model that reports that kind of
outcome.**

Each model has up to four layers, in this order:

| Layer | Whose | What it holds | How it is checked |
|---|---|---|---|
| **E. Evaluator** | theirs | Rows that reproduce the source sheet, ending at the *native row*: the evaluator's own bottom line (SADs/$, units of value/$, WELLBYs/$, DALYs/$). | `expected` values reproduce in the evaluator view (`npm run check`). |
| **A. Accounting** | ours, shared | Choices that apply to every model: credit by share of resources (`donor_cost_share`), discount rate, value of a life. Written as model rows because they act inside the model, but every one reads a shared assumption and is pinned to the evaluator's choice in the evaluator view. | Pins in `evaluator.assumptions`; INV-5. |
| **B. Bridge** | ours, model-specific | Only where the evaluator stops before a standard outcome: papers (WAI), people reached (Good Food Fund), years of farmed life (ACE 2016). Our judgments, each with a range and a reason. | Own section, no `expected`; INV-7. |
| **C. Conversion** | ours, standard | The native outcome to years of healthy life. A fixed recipe per kind of outcome: the unit's `to_common` in assumptions/default.json, plus, for animals only, a fixed species step (section 2.4). | INV-2, INV-3. |

Where the line is drawn:

- **Inside layer E we change nothing silently.** Where our number differs from the evaluator's
  (a shared fact, a correction), the row carries our value and the evaluator's as `published`, and
  says why. The evaluator view uses `published`, so the sheet still reproduces.
- **One consistent way (owner, 2026-10-31).** Our view never keeps an evaluator's own conversion,
  exchange rate, weight or definition where the site has a shared version: an exchange rate between
  outcomes, the value of a death, a depression weight, a cash benchmark, a currency rate, a time
  discount rate, a species weight. The row reads the shared assumption or fact, `published` holds
  the evaluator's figure, the explainer says "changed for consistency" and why, and the evaluator view
  (pins and `published`) still reproduces every `expected`. Where the site has no shared version and
  two models use the concept with different values, a shared fact is created (section 2.7). Two
  things are not overwrites: an evaluator's measurement (what a program does, in its unit) and
  undoing the evaluator's own conversion of a figure it only published converted. Rows that read a
  cross-cause rate are still forbidden (INV-2b): `$uov_per_daly` only with the evaluator's implied rate
  pinned. Checked by INV-2c (an evaluator's conversion as an input), INV-2d (a constant beside a lever
  inside a formula), INV-13 (the same concept answered two ways across models) and INV-14 (a constant
  copied into five or more models with no shared fact), so every slider moves every model it should.
- **A species weight is a conversion, not part of the evaluator's model.** AIM's SADs come with
  AIM's species weights built in; we take them out and put ours in, in the same rows for every
  animal model. The evaluator view keeps AIM's.

Why not normalise inside each model? Because "we reproduce GiveWell/ACE/HLI exactly" is the
site's credibility, and a reader must be able to find the exact cell where we stop agreeing.
Why not leave conversion to each model? Because then every model reaches the scale by its own
route, which is what we have now for animals (section 4).

## 2. Standard conversion per kind of outcome

Healthy years per $1,000 = native result per dollar × conversion × 1,000. `headlineNode` already
builds this from the unit's `to_common` and cancels `uov_per_daly`; the recipes below are what each
`to_common` must say.

### 2.1 Income and other GiveWell value: units of value (`uov`)

`healthy years = UoV / $uov_per_daly` (default 51.0609 since 2026-12-02, calibrated on life satisfaction (below); GiveWell's 2.3
in its evaluator views and until then).

GiveWell's own moral weights (116.25 UoV per under-5 death, 1/ln 2 per doubling of consumption,
2.3 UoV per DALY, its Moral Weights page, 2025) stay in layer E, linked to `$life_value_multiplier`,
`$uov_per_ln_consumption`, `$uov_per_daly` and pinned in the evaluator view. Say plainly on /method
that a "healthy year" from a GiveWell model is GiveWell's value divided by 2.3, not a counted DALY.

**Calibrated on life satisfaction (owner, 2026-12-02).** People whose income doubles report about 0.3 points more
life satisfaction (0–10) while it lasts: 0.2 to 0.4 in studies of individuals (McGuire, Happier Lives Institute,
2026, "Income is irrelevant or almost all you need for wellbeing, depending on which study you believe",
https://forum.effectivealtruism.org/posts/6BRM4iW9Ck88ynn2k/income-is-irrelevant-or-almost-all-you-need-for-wellbeing;
`@wellby_factors.ls_points_per_doubling`, 0.3, 0.2–0.4). A point of life satisfaction for a year is 0.0652815
healthy years (2.3, calibrated on depression), so a doubled-income year is 0.3 × 0.0652815 = 0.0196 healthy years:

```
$uov_per_daly = 1 / (@wellby_factors.ls_points_per_doubling × $daly_per_wellby) = 1 / (0.3 × 0.0652815) = 51.0609
range 38.2957–76.5914 (0.4 and 0.2 points per doubling); slider 1–100, GiveWell's 2.3 within it
```

Income, health and life satisfaction then agree three ways: depression counts the same in WELLBYs and through the
GBD weights, a doubling counts the same as income and as life satisfaction, and so health and income are on the
scale the life-satisfaction evidence implies. GiveWell's 2.3 values income 22 times higher than that; the two
can't both hold with the depression anchor. Moving the WELLBY rate instead (a point-year worth 1.45 healthy years)
was tried and set aside: WELLBY-measured mental health would have counted 22 times the same therapy measured in
DALYs. What moves: everything counted as income, in units of value, falls to 2.3 / 51.0609 = 1/22.2 (cash, deworming's
and nutrition's later earnings, AIM's income rows, money moved in proportion to its destinations' income share);
DALYs, WELLBYs and deaths don't move (deaths are in healthy years through `$daly_per_child_death`, whose
`$life_value_multiplier` cancels `$uov_per_daly`; INV-10), nor the deaths and health inside a multiple of cash,
split first by what it buys (2.27). The "Big bets" value set keeps its lean on health
(2.885 / 2.3 of the default). GiveWell's evaluator views keep 2.3.
src/engine/wellby-calibration.test.ts keeps the default in step with the facts.

### 2.2 Health: DALYs (`daly`)

`healthy years = DALYs`. (`to_common = $uov_per_daly`, which cancels.)

### 2.3 Life satisfaction: WELLBYs (`wellby`)

`healthy years = WELLBYs × $daly_per_wellby` (0.0652815 at the default; the unit's `to_common` is
`$daly_per_wellby * $uov_per_daly`, whose units of value cancel).

**Calibrated on depression (owner, 2026-10-31).** Most WELLBYs on the site are HLI's psychotherapy
results, and the same therapy is also modelled in DALYs (SoGive). Until October 2026
the rate was a calibration on GiveDirectly (1.15, fixed), and one standard deviation of depression for
a year was then worth 2 × 1.15 / 2 = 1.15 healthy years through HLI but 4.21 × 0.031 = 0.13 through the
GBD weights: 8.8 times apart. The owner anchored depression on the GBD disability weights, so the
WELLBY rate is now a slider ("1 point more life satisfaction for a year vs a year of healthy life", `$daly_per_wellby`, Exchange
rates, kind judgment) whose default makes the two routes agree:

```
one SD-year of depression, GBD route    = @depression.phq9_sd × @depression.dalys_per_phq9_point_year
                                        = 4.211710187 × 0.031 = 0.13056 healthy years
one SD-year of depression, WELLBY route = @wellby_factors.wellbys_per_sd_year × $daly_per_wellby = 2 × d
equal when d = 4.211710187 × 0.031 / 2 = 0.0652815 healthy years per WELLBY
```

**At any healthy-year rate (late October 2026).** The slider was first stated in units of value per WELLBY
(`$uov_per_wellby`, 0.130563), so the equivalence held only at `$uov_per_daly` = 2: moving "Healthy year vs
doubled-income year" moved the WELLBY models (∝ 1/`$uov_per_daly`) and not the DALY ones. It is now stated in
healthy years (`$daly_per_wellby`, "1 point more life satisfaction for a year vs a year of healthy life"), so
both routes agree at any value of a healthy year and WELLBY models, like DALY models, don't move with that
slider (INV-10). Old links are restated (÷ 2, src/lib/assumption-state.ts `LEGACY`). Nothing moves at the
defaults.

- `@depression.phq9_sd` (new, 4.21, range 3.5–5.5): the spread of PHQ-9 scores among people starting
  therapy, from METAPSY via SoGive; SoGive's StrongMinds model reads it too. One SD of depression is
  this many PHQ-9 points in every model.
- The default is a number (sliders have no formulas); src/engine/wellby-calibration.test.ts fails if it
  drifts from the facts, and checks that the unit converts in healthy years.
- Plausible range 0.05–0.275 healthy years (the GBD route at 0.0244 a point; HLI's own
  2021 moral-weights work, 0.55 doubled-income years at 2 a healthy year). Slider 0.025–1.5: it reaches
  HLI's own rate and the GiveDirectly calibration.
- **GiveDirectly, one figure.** The old calibration point is now the evaluator view: every HLI model
  pins `daly_per_wellby` at 0.575 (1.15 units of value at 2 a healthy year) in `evaluator.assumptions`, the rate at which HLI's GiveDirectly (7.55
  WELLBYs per $1,000) equals GiveWell's GiveDirectly in Kenya (`givedirectly`, 8.7 units of value per
  $1,000, 4.36 healthy years): HLI's results relative to cash, as HLI presents them. The site uses the one
  Kenya figure wherever it needs "GiveDirectly" as a calibration or benchmark (`common.benchmark`,
  `#givedirectly` in the meta models, this pin): HLI's cash estimate rests on Kenyan trials, so it is the
  like-for-like comparison. GiveWell's 2024 five-country aggregate (5.46, `givedirectly-cash-poverty-relief-2024`)
  is GiveWell's ranked figure for the charity, a different programme mix; calibrating on it would give
  0.72 (1.45 units of value). HLI's figures (WELLBYs, every `expected`) are unchanged.
- What it costs: at the default, HLI's GiveDirectly is 0.49 healthy years per $1,000 against GiveWell's
  4.36. HLI's and GiveWell's figures can't agree on both cash and depression; the owner chose depression.

**Deaths in WELLBY models.** A death is valued the site's way, `@moral_weights` for the age band ×
`$life_value_multiplier`, never through HLI's deprivationist WELLBYs (years × life satisfaction above a
neutral point; the neutral point stays in the evaluator view). The deaths' value, in units of value, sits in
the row `uov_valued_outside_wellbys` (an `ours` section; 0 in the evaluator view), and enters the WELLBYs
only through one fixed row, `wellbys_from_uov = uov_valued_outside_wellbys / ($daly_per_wellby * $uov_per_daly)`,
which the unit's conversion multiplies back: the deaths count exactly their shared value (÷ `$uov_per_daly`,
like GiveWell's deaths) at any WELLBY rate, and only the WELLBYs HLI measured move with the WELLBY slider.
It is the one row a model may read the WELLBY rate in (INV-2b's exception, checked by INV-17; INV-10
holds the deaths at 0 when it tests WELLBY models' shape). Until late October 2026 the deaths were put into
WELLBYs at a fixed anchor fact (`@wellby_factors.uov_per_wellby_anchor`, now removed), so under another WELLBY
rate the deaths in AMF-HLI and Taimaka-HLI moved with it. Deaths averted now are not discounted; grief averted
is part of what a death costs (as in GiveWell's weights) and is not added.

### 2.4 Animal suffering: chicken-equivalent pain days (new unit `ced`)

The chicken is the reference animal. One **chicken-equivalent pain day** is one day of disabling
pain in a chicken.

```
days of disabling pain, species s  = animals × days × intensity (disabling-equivalent share)
chicken-equivalent days            = Σ_s  days_s × welfare range_s / welfare range_chicken
healthy years                      = chicken-equivalent days × $chicken_vs_person × $daly_per_sad
```

- `$chicken_vs_person`: the chicken's weight against a person, stored as the real number: by default
  0.0023237, about 1/430 (what people's own spending on chicken welfare implies, below), 0.332 (Rethink
  Priorities' median) in the Animal-focused value set. Old `animal_moral_weight` links are mapped to it.
  **Grounded in the spending data (owner, 2026-12-03).** The studies (docs/chicken-value-revealed-preferences.md)
  value a hen-year out of a battery cage: shoppers pay about €25 a year more for a hen's cage-free eggs, against
  €100,000 for a person's healthy year, so about 10,000 such hen-years (4,000 to 16,000) are worth one healthy
  year. This weight multiplies days of disabling pain, not hen-years: a year out of a cage spares a hen
  16.9 days on Ambitious Impact's 2026 SADs (battery cage 29.5, cage-free 12.6; `@sad_factors.sads_per_hen_year_cage_to_aviary`
  7.841 over `@aim_sads.chicken_2024`, the "2026 basis" below), each `$daly_per_sad` = 0.0011416 healthy years at
  the default. So the spending gives `$chicken_vs_person` = 1 / (10,000 × 16.9 × 0.0011416) = 0.0051832
  (0.0032395–0.012958 for 16,000–4,000). From 3 to 9 December 2026 it was anchored on the 2024 figure (37.70 days,
  0.0023237); before that the default was 1/10,000 itself. The default is a number (sliders have no formulas): it
  holds at the default `$daly_per_sad` and the hen figure, and a change to either should restate it
  (src/engine/chicken-calibration.test.ts checks it).
- Dogs and cats (November 2026, companion-animal models): Rethink Priorities publishes no figure, so
  `@welfare_ranges.dog_vs_chicken` and `cat_vs_chicken` are a ranged judgment anchored on Rethink's
  pig, the mammal it estimated (as cattle are: below), labelled as ours.
- `$daly_per_sad`: healthy life lost per day of a person's disabling pain (0.0011, about 10 hours).
- `to_common` for `ced` = `$chicken_vs_person * $daly_per_sad * $uov_per_daly`.
  1 chicken-equivalent day per dollar = 0.00265 healthy years per $1,000 at the default (0.00011 at
  the 1/10,000 default before 2026-12-03), 0.365 at Rethink Priorities' 0.332.
- The units `sad` and `animals_spared` stop being ranked units. They stay as native units in layer E.

**Shared species table** (new facts/welfare_ranges.json). Rethink Priorities' welfare range
estimates, medians and 90% intervals, already adjusted for probability of sentience (Fischer et al.
2023, <https://rethinkpriorities.org/publications/welfare-range-estimates>):

| Species | RP median (vs person) | 5th–95th | vs chicken (median ÷ 0.332) | Use for |
|---|---|---|---|---|
| Pig | 0.515 | 0.005–1.031 | 1.55 | pigs; anchor for cattle (below) |
| Chicken | 0.332 | 0.002–0.869 | **1** | hens, broilers; proxy for turkeys, ducks |
| Octopus | 0.213 | 0.004–1.471 | 0.64 | |
| Carp | 0.089 | 0–0.568 | 0.27 | farmed fish (with salmon) |
| Bee | 0.071 | 0–0.461 | 0.21 | insects (upper) |
| Salmon | 0.056 | 0–0.513 | 0.17 | farmed fish (with carp) |
| Crayfish | 0.038 | 0–0.491 | 0.11 | |
| Shrimp | 0.031 | 0–1.149 | 0.093 | farmed shrimp |
| Crab | 0.023 | 0–0.414 | 0.069 | |
| Black soldier fly | 0.013 | 0–0.196 | 0.039 | insects (central) |
| Silkworm | 0.002 | 0–0.073 | 0.006 | insects (lower) |

Store the absolute RP figures; compute "vs chicken" as species ÷ chicken median, with the species'
5th/95th ÷ chicken median as its range, so the chicken's own uncertainty lives only in the slider.
Do not multiply by a probability of sentience again: RP's table already includes it.

**AIM SADs already include a species weight.** One SAD is a day of a *person's* disabling pain:
AIM multiplies each species' intensity-weighted pain days by AIM's welfare range for it. To put a
SAD on our scale, take AIM's weight out and ours in:

```
ced_s = sads_s / @aim_sads.s_v * if($rp_species_weights, @welfare_ranges.s_vs_chicken,
                                                         @aim_sads.s_v / @aim_sads.chicken_2024)
```

`v` is the SAD version (2024, 2025 or 2026) whose weights are built into the figure the row divides in
our view: AIM's weights changed between versions (a hen 46.4% of a person in 2024 SADs, 34.7% in
2025), and dividing a 2025 figure by a 2024 weight would leave part of AIM's weight in. ACE's 2024
sheets and its 2024 meal sheet use 2024 SADs; its 2025 sheets use 2025 SADs; its 2026 sheets use AIM's v2 SADs, intensity-weighted days with no species weight (`@aim_sads.<s>_2026` = 1). **Pain intensities in 2026 SADs** (decided 2026-12-02): every figure of ours in 2026 SADs, a shared fact or a model's own judgment, weights a day of pain by AIM's v2 pain scaling, as its Pain Scaling sheet gives it and ACE's 2026 sheet applies it to every species: annoying 0.057, hurtful 0.245 (`@sad_factors.pain_weight_annoying_2026`, `pain_weight_hurtful_2026`), disabling 1, excruciating about 11.2. Not a tenth and a hundredth, which no source gives. A judgment anchored on another species' suffering takes Ambitious Impact's 2026 figure for it, as ACE's 2026 SADs summary gives it (a fast-growing broiler 5.2 days, a slower-growing one 4.3, a wild-caught fish's capture and death 0.027), not a 2024 or 2025 SADs figure with the hen or fish weight taken out, which sits on AIM's earlier pain scaling (decided 2026-12-02). A judgment built from hours by pain level shows the arithmetic with these weights; one stated directly in days of disabling pain says which levels it counts. Each `@sad_factors` fact
states its basis, and a range end from the other version is restated on it (×
weight of its version / weight of the other). A model with figures of both versions for one species
gets a second pair `sads_s_v` / `ced_s_v` (The Humane League: battery-cage hens on the shared 2024
figure, enriched-cage hens and broilers on ACE's 2025 ones). The evaluator branch divides every
version by the 2024 hen, the weight `$chicken_vs_person` is pinned to, so ACE's SADs count as SADs.

In the evaluator view `$rp_species_weights` = 0 and `$chicken_vs_person` is pinned to
`@aim_sads.chicken_2024`, so the evaluator headline equals SADs × 0.0011 × 1,000, exactly as today.

What AIM's weights are (facts/aim_sads.json). AIM publishes the table its SADs use, linked from its
SADs post: <https://docs.google.com/spreadsheets/d/1bgnTeETRkpnyKZZXDhO5OBl6L2a0OYN1ntnYHL6vz34/edit>
(probability of sentience in "Sentience estimates", welfare range given sentience in "Welfare range
estimates", one pair of tabs for 2024 SADs and one for 2025). ACE's 2024 and 2025 sheets use the 2024
SADs (its 28.94 SADs per caged hen is 62.38 intensity-weighted days × the 2024 hen weight):

- Chicken, 2024 SADs: 0.464 = 80.6% × 57.6% (ACE's CHKD sheet, 'SADs Estimate'!B8:B9; AIM's 2024 tabs
  agree to three figures).
- Pig: 0.633 = 91.4% × 69.2% (2024 tabs, row "Pigs"). 2025 SADs: 0.516.
- Fish: salmon 0.264 = 50.5% × 52.2%, fish in general 0.281 = 50.6% × 55.6% (2024 tabs). ACE's meal
  figures mix salmon and cleaner fish; the fact's best guess, 0.274, mixes the two by their SAD shares,
  with the two as its range.
- Shrimp, 2025 SADs: 0.199 = 43.3% × 46.0% (2025 tabs, which ACE's 2025 SWP review uses); 2024 SADs:
  0.30 × 0.62 = 0.186 (ACE's ALI sheet). Both shrimp models divide the shared 2025 figure in our view.
- Chicken, 2025 SADs: 0.347 = 87.6% × 39.7% (2025 tabs, row "Layer hens"), divided out of ACE's 2025
  figures (broilers under the BCC, enriched cages to aviaries).
- AIM's per-species hours of pain behind each SAD figure (sow, piglet, salmon) are not public; ACE's
  sheets paste the SAD totals. ACE's 2025 SADs sheet is private; that it uses AIM's 2025 weights is
  inferred.
- × 3.18 in some pig and shrimp SADs (Sinergia 'SADs per animal'!D6:E10, ALI 'SADs Estimate'!B16):
  AIM's stand-in for pain intensity growing exponentially between categories (ALI's B16 cell
  comment), applied where the figure was built without it. A pain term, not a species weight; it
  stays.
- AIM changed method in 2026 (v2; docs/eval-skills.md notes it moves SWP's SAD factor a lot). Each
  `@aim_sads.*` fact records the version, and each ACE model says which version its sheet used.

So, on shrimp, AIM puts a shrimp at 0.199 / 0.332 = 0.60 of a chicken and RP at 0.093: 6.4 times
less. Rebasing multiplies shrimp SADs by 0.093 × 0.332 / 0.199 = **0.156**.

**2026 basis (rule sads-v2, owner 2026-12-09).** One SAD method everywhere: Ambitious Impact's v2 (April 2026), as
ACE's 2026 SADs summary gives it per animal (<https://docs.google.com/spreadsheets/d/14D-LlxdO88dVXyY9FlNJd6oJfX9PCCIJCKavTERTQEU/edit>).
Every shared fact that sat on 2024 or 2025 SADs (`sad_factors`, `lives.sads_per_*`, `aim_wp.pain_days_per_wp_year`) is
restated as v2 days and stored in its stated basis (v2 days × the AIM weight of that version), so each row that divides
it by that weight yields v2 days and no model formula changes. v2 cut chronic low-level states and fish most (a
battery-caged hen 62.4 days on the 2024 basis, 29.5 on v2; a farmed fish 299 days as ACE's 2024 salmon stand-in, 13–44 on
v2; a wild-caught fish's capture and death 68 days on 2024, 0.027 on v2), so the chicken slider is re-anchored on the
v2 hen-year (above): cage-free results hardly move, figures built in v2 days (traps, labs, fur, insects, tail docking)
count 2.2 times more than before, and diet change counts much less.

*Replaced meal.* Rebuilt from a person-year of the average diet (ACE's 105 vertebrates a year) on v2 days per animal,
over 1,095 meals: wild-caught fish 78.77 eaten plus those caught for fishmeal and oil (56% of wild finfish by number,
Mood & Brooke 2024) plus 25% unrecorded catch and discards, about 224 a year × 0.027 days; farmed fish 13.82 × 14 days
(tilapia, pangasius and catfish 10–14, carps taken alike, salmon 44); birds 10.97 broilers × 5.2 and 0.65 hens × 24.4;
mammals 0.61 (pigs with their sows' share, dairy cows 852.9 days a life, beef cattle 76.5, sheep 8.8). That is about 288
days a person-year, 0.09 SADs (2024 units) a meal, 56% fish, 34% chickens, 10% mammals (`sad_factors.sads_per_meal_replaced`
and `meal_sads_share_*`; `lives.sads_per_person_year` 98.4). Farmed shrimp are not in the mix yet (about +10% on the fish part).

*Cattle and live transport (rule cattle-transport, 2026-12-10; corrected by rule cattle-transport-fixes the same day).*
Cattle have their own figures, built item by item in hours of pain by intensity at v2 pain weights
(scripts/_cattle-transport-facts.py; each item sourced in the fact's note): a dairy cow's life 342 days (91–853), a
dairy cow-year in the milking herd 65.4 (15–166; lameness, heat stress and confinement the largest parts), a dairy calf's
first weeks 1.73 (1.2–3.2), a veal calf 2.49, a beef animal 30.6 feedlot-finished and 44.4 pasture-raised, with its share
of its dam's year. Each range is the 5th to 95th percentile of the row's components combined: each component drawn
independently between its own low and high, as the simulation draws a ranged number (not the sum of every end at once).
*Itemised builds against an evaluator's figure:* where our itemised build and an evaluator's figure for the same animal
differ more than twofold and neither can be reconciled item by item (the evaluator publishes no breakdown), the best guess
is their geometric middle, taken at the level the evaluator publishes, and the larger is the high end; the itemised 5th
percentile is the low end. Two cases so far: the broiler (rule sads-v2: AIM's breed-change figure and Welfare Footprint's,
two external estimates) and cattle (rule cattle-transport: our build against AIM's dairy cow, 852.9 days a life, and beef
cow, 76.5). The dairy cow is blended over her life (itemised 137, √(137 × 852.9) = 342); her cow-year is what that life
leaves for her 5.06 years in milk once her calf weeks and rearing years are taken out at our figures. Live transport is a
per-animal, per-journey term (`sad_factors.sads_transport_*_2026`: broilers 0.039, pigs 0.061 short and 0.18 long, cattle
0.13 short, 0.36 long and 1.1 by sea, sheep 0.048 short and 1.4 by sea), from loading to unloading; lairage, stunning and
slaughter stay in the slaughter rows (which count breaches only: lawful slaughter is in no row), and laying hens' journeys
are in their figure already. The meal mix's own judgments are ranged with anchors in the meal's note: 4.5 calvings a dairy
cow and 3.5 calves sold (FAO GLEAM's herd parameters), a quarter of beef animals dairy-bred (GLEAM: 44% of beef from the
dairy herd, culled cows included), valued at the feedlot figure without the dam, 30% of beef-bred animals feedlot-finished
(USDA NASS against FAOSTAT's world slaughter), and journeys per animal (EU TRACES via EFSA's transport opinions, live-export
counts). Cattle's welfare range is our judgment, `@welfare_ranges.cattle_vs_chicken` 1.48 (0.014–3.1): the pig's times
AIM's chance cattle are sentient over a pig's (0.955), the pig's high end kept. The replaced meal has four shares, each
stored to four figures: fish 0.5740, chickens 0.3579, pigs and other non-ruminant mammals 0.0398, and cattle, sheep and
goats 0.0283 (`meal_sads_share_cattle`, stored at AIM's 2024 cattle weight, `@aim_sads.cattle_2024` 0.586), 0.0868 SADs a
meal (`lives.sads_per_person_year` 95.1; beef animals are FAOSTAT's cattle slaughtered less the culled dairy cows, which
are the dairy part, rule cattle-lows); every model that counted cattle as pigs has `sads_cattle` and `ced_cattle`, and
the lives-added rows (`animal_dalys_per_person_year_*`, 2.25) read the cattle share too, in three parts over the world's: dairy cows (`sad_factors.meal_cattle_dairy_part`)
by the group's milk (`lives.dairy_supply_*`), sheep and goats (`meal_cattle_sheep_part`) by their meat
(`lives.sheep_goat_supply_*`) and beef animals by beef and buffalo meat (`lives.beef_supply_*`, all FAOSTAT): a person-year of the world's average
diet is 133 chicken days (141 before the rule). The dairy serving is the cow's life, her 3.5 calves sold and their
journeys over 4.5 lactations of 2,750 kg, 0.0041 at the cattle weight (0.00071–0.010: the cow's figures and the yield,
2,000 to 9,000 kg, drawn separately; it was 852.9 days at the pig weight, 0.0109).

*Broiler breeders (rule broiler-breeders, 2026-12-09).* `sads_per_broiler_bcc` adds the parent stock's chronic hunger, which slower-growing breeds' parents are largely spared (Welfare Footprint, broilers ch. 6: at least about 1,800 h disabling and 2,700 h hurtful a breeder female, 130 broilers each, 0.79 days a broiler on v2 weights), to the broiler's own 1.4 days. The space-only, alarm and selection facts stay on the broiler's own part.

*Not restated:* the 2025-basis shrimp stunning figure (v2 has no shrimp slaughter row; 2025 SADs sit close to v2 for the
species v2 covers), AIM's 2025-basis per-animal figures inside AIM imports (alt-protein, supermarket ratio, keel bones:
within ±30% of v2 except cattle), and ACE's own pig constants in its 2025 Sinergia sheet (reproduced as published).

**Counts that aren't SADs** (bridges): fill the first line of the recipe yourself, by species
(`ced_s = disabling_days_s * @welfare_ranges.s_vs_chicken`). "Animals spared" becomes animals
spared by species × days each would have lived × intensity, never a single all-species ratio.

**AIM's welfare points (2018–2023)** are a count that isn't SADs: one point of AIM's −100 to +100 welfare
score for one animal for one year, times AIM's probability that the animal is sentient (no other species
weight). The bridge (facts/aim_wp.json, ours): divide by the sheet's own sentience figure, times
`@aim_wp.pain_days_per_wp_year` (2.1 days of disabling pain per welfare-point-year, range 1.09–9.09), giving
`pain_days_<s>`, then the raw template. The 2.1 is AIM's own two metrics on one change: a hen moved from a battery
cage to an aviary gains 17.86 points a year (−57.14 to −39.29, CE's 2018 welfare-point sheet) and is spared 37.5
days of disabling pain a year (17.4 SADs over the 2024 hen weight). The high end is Vasco Grilo's reading (100
points for a year = one healthy year, 9.09 days at 0.0011). AIM's co-founder and funding counterfactuals (what the founders and the money would have achieved at other
charities) are left out of our view for every AIM model (decision of 2026-10-31, below); AIM's figure stays in the
evaluator view.

*Young fish (November 2026).* Animals counted at a life stage whose capacity to suffer is in doubt, fish larvae and
fry in hatcheries and nurseries, carry one shared stage weight, `@sad_factors.young_fish_capacity_vs_adult` (50%,
15–100%, a judgment anchored on larval zebrafish's responses to noxious stimuli), in their effect rows; the species
step is unchanged. Animals counted through their whole farmed life (broiler chicks, shrimp from post-larva) take
their species' weight alone. The weight sits in sad_factors.json because only `ced_*` rows read welfare ranges (INV-3).

### 2.5 Climate: tonnes of CO₂-equivalent averted (`tco2e`)

Added October 2026 (issue #15); one unit since October 2026. A tonne of greenhouse gas kept out of
the air is worth the deaths that tonne would cause, each valued like any other adult's death on the
site, and discounted like any other future good. Every tonne avoids its heat deaths; a tonne that
comes from burning less fossil fuel near people also avoids air-pollution deaths, and how much depends
on the fuel and the place. So there is one unit, and each model says how much air pollution its
tonnes carry, in one row the conversion reads:

```
heat factor   = (1 + $discount_rate) ^ -$climate_heat_death_delay
V_heat        = Σ_band @death_ages.heat_share_<band> × @moral_weights.<band>           (59.7 UoV)
V_air         = Σ_band @death_ages.air_pollution_share_<band> × @moral_weights.<band>  (47.6 UoV)
methane heat  = @climate.methane_heat_deaths_vs_co2 × (1 + $discount_rate) ^ -@climate.methane_heat_death_delay
ozone factor  = 1 / (1 + ln(1 + $discount_rate) × @climate.methane_lifetime_years)
healthy years = tonnes × [ $deaths_per_tco2e × $climate_heat_share × ((1 − methane_share) × heat factor + methane_share × methane heat)
                             × (1 + $side_effect_weight × @climate.nondeath_damages_vs_deaths) × V_heat
                         + ($deaths_per_tco2e × (1 − $climate_heat_share) × air_pollution_weight + extra_deaths_per_tco2e
                             + methane_share × @climate.ozone_deaths_per_tco2e_methane × ozone factor) × V_air ]
                × $life_value_multiplier / $uov_per_daly     (= $daly_per_child_death / 116.25: no $uov_per_daly left)
              + tonnes × @climate.tcre_c_per_tco2 × @nature.extinction_share_per_c × @nature.species_total
                × ((1 − methane_share) × heat factor + methane_share × methane heat) × $species_existence_value
                                                             (species a tonne's warming costs, 2.28; since 8 Dec 2026)
```

**Methane (November 2026), one rule for every model with methane tonnes.** Each model (and each tco2e bridge) has a
row `methane_share` beside `air_pollution_weight`: the share of its CO₂e tonnes that is methane, weighted by tonnes a
year before waits (a conversion row reads no shared assumption, INV-2b). The conversion gives that share methane's own
warming and its ozone. Warming: the IPCC's standard pulse responses (AR5 8.SM.11; methane's 11.8-year lifetime, AR6),
with heat deaths following the warming, give a discount-weighted delay at 4% of 60 years for CO₂ (the site's figure)
and 23 for methane (`methane_heat_death_delay`, judgment 18–30), and a methane CO₂e tonne 0.51 of a CO₂ tonne's warming
to 2300 (`methane_heat_deaths_vs_co2`, judgment 0.5, 0.3–0.8: GWP100 equals the gases over 100 years only). Ozone:
`ozone_deaths_per_tco2e_methane` (EPA/McDuffie to the Global Methane Assessment), discounted over the methane's
lifetime as an exponential decay (`methane_lifetime_years`, 0.68 at 4%). At the defaults a methane tonne is worth 4.3
CO₂ tonnes (heat 2.1, ozone about as much again). INV-10 checks proportionality to `$deaths_per_tco2e` with
`methane_share` at 0, since the ozone rate is methane's own. Evaluators that value every tonne alike keep 0 in their
view. Shares: Clean Air Task Force (ours) 0.81, computed from its wins (before: its ozone in `extra_deaths_per_tco2e`,
undiscounted); Feeding America 0.95 (landfilled food); The Nature Conservancy 0.003 (PRANA's residue burning, 80%
methane, 0.33% of the tonnes); every other climate model 0. Before → after (our view): Clean Air Task Force 0.0064 →
0.0066; Feeding America and The Nature Conservancy unchanged at three figures.

**Deaths by age (late October 2026).** Each death is valued by the age it comes at, like every death on the
site (decision 2026-10-31 #4): GiveWell's moral weights by age (`@moral_weights`: under five 116.25, 5–14 134,
15–49 104, 50–74 42, and 42 above 74 where only broad age bands are known; deaths at 70 or older in rich countries
take GiveWell's five-year weights, 70–74 and 75–79 against 80 and over, mixed by a `*_80plus_of_70plus_*` share) over the ages of the deaths (facts/death_ages.json,
GBD 2023 via Our World in Data: heat deaths 7% under five, 2% 5–14, 17% 15–49, 74% 50 and over; ambient
air-pollution deaths 3%, 0.2%, 5%, 92%). Today's heat-death ages stand in for the late-century deaths (our
judgment; older populations then would lower the value a little). Before: every death at GiveWell's all-ages
value for malaria deaths over five, 73.19. Heat deaths ×0.82, air-pollution deaths ×0.65. The same ages value the
deaths inside Ambitious Impact's GBD DALYs (Neev's kiln smoke, Concentric's tobacco, ARMoR's resistant
infections): our view splits each DALY into its illness part (`@death_ages.*_yld_share`, a judgment) and the
deaths behind the rest (`@death_ages.*_deaths_per_daly`, GBD 2023 / GRAM 2021), valued by age ×
`$life_value_multiplier` (row `gbd_daly_revaluation`, `published` 1), so the value-of-life slider moves them too.

**Deaths an evaluator counts itself** (`extra_deaths_per_tco2e`, a row every climate model has, 0 unless the
evaluator counts deaths beside its tonnes). They are added per tonne at the air-pollution value, so they share the
tonnes' wait and credit steps, move with the value of a life and not with `$deaths_per_tco2e` (a waiver records that
for INV-10). The row is taken per year brought forward, so it reads no shared value (INV-2b).

**Damage beyond deaths (15 Nov 2026, owner; growth and other routes 9 Dec 2026).** `@climate.nondeath_damages_vs_deaths`,
2.05 (0.38–6.8) times the heat deaths' value, is three facts (a test keeps them equal):

- Lost output as the standard models count it (`@climate.market_damages_vs_deaths`, 0.6, 0.3–1.1): labour, crops,
  energy and coasts, from EPA's 2023 social cost of carbon split by impact category (Table 3.1.4), non-mortality over
  mortality in its two sectoral damage modules together (DSCIM 0.30, GIVE 1.11). A level loss: the economy grows on
  from the lower point.
- Times its persistence (`@climate.growth_persistence_multiplier`, 3, 1–10, judgment): part of a hot year's loss
  lasts and compounds. Nath, Ramey & Klenow (2025) find losses three to six times the level estimates (effects that
  last but fade); we take the low end because Newell, Prest & Sexton (2021) find no significant effect on growth (the
  low end, 1). High: Bilal & Känzig's global-shock estimate (a social cost above $1,200 from output alone) is about
  14 times the level loss (10 against GIVE's $115, 22 against DSCIM's $54); we cap the high end at 10 because it is one
  contested study. Kotz et al. (2024) is retracted and not used. Rethink Priorities' Model 2+ uses 2 (conservative)
  and 5 ("mid-upper range") on its whole figure.
- Plus deaths and harm the models leave out (`@climate.other_damages_vs_deaths`, 0.25, 0.08–0.8, judgment):
  undernutrition, malaria and diarrhoea (WHO 2014: 203,000 a year by 2030 besides heat, mostly young children), about
  a tenth as many deaths as the heat count, at about twice the value each (young children's deaths), 0.2; conflict
  (Mach et al. 2019) about 0.03; storms' and floods' deaths about 0.02. Migration is a response to the other damages,
  whose cost they carry, so not added.

Ends: the low end takes every part's low (the smaller module with no persistence is one coherent view, Newell et
al.'s); the high end takes the high multiplier on the middle level loss, because Bilal & Känzig's figure is a total
output loss, not a multiple of one module. Cross-check (2030 tonnes, 2%): about $140 of mortality damage a tonne in
EPA's modules × 3.05 is about $430 a tonne (low about $195, a little under EPA's own $230 for a 2030 tonne; high about
$1,100, under Bilal & Känzig's about $1,600 with their mortality); Moore et al.'s (2024) synthesis of 147 studies has a
mean of $283 for a 2020 tonne (5–95%: $32–874). Limitation: the parts are ratios of EPA's dollars (deaths at a value of
a statistical life scaled by income, no weighting of poorer people's losses), read on the site's scale as multiples of
the heat deaths' value; the site values deaths alike everywhere and income by its log, so the ratio in its own units
could differ either way (poor countries bear more of both the output loss and the deaths). A side effect (2.16): the conversion reads it as
`1 + $side_effect_weight × ratio` on the heat part, the one place it enters (every tonne and every tco2e bridge copy
alike), except where the tonnes are themselves a side effect (2.16: a model whose cause isn't climate), whose
bridge reads it as `1 + ratio`, so the weight applies once; air-pollution deaths are not multiplied. Before 15 November 2026, 0; until 9 December 2026, 0.6 (the level
loss alone). Healthy years per $1,000 at the defaults, 0.6 → 2.05: a tonne with no smoke ×1.9 (SilverLining 0.064 →
0.11, Woodland Trust 0.0014 → 0.0026; Carbon180 ×3.6, its net of costs and tonnes), with smoke ×1.15–1.75 (Clean Air
Task Force 0.0025 → 0.0039, EDF's climate 0.00071 → 0.0011, Earthjustice 0.00083 → 0.0013, Sierra Club Foundation
0.0020 → 0.0029, UCS's climate 0.00049 → 0.00079, Evergreen 0.00083 → 0.0014), less where tonnes are a part (diet
change ×1.05–1.2, cage-free a little lower since cage-free hens emit more: inventory/rule-changes/climate-growth-damages.md).

**Judgments, labelled.** A cost per tonne that is an
organisation's past budget over its past wins is an average; a model built that way multiplies tonnes per dollar
by the one shared next-dollar figure (2.10: since November 2026 each charity's own, in facts/next_dollar.json)
(`published` 1). Woodland Trust (cost per tree delivered) doesn't take it.
Since late October 2026 the same factor applies in every cause (2.9, "Past average, every cause").
Evaluators' subjective best guesses are filed as `judgment`. Won policies count the years they came earlier for their kind of reform (`@reform_speedup.<kind>`, 2.9),
discounted.

Before → after (healthy years per $1,000, our view at the defaults): Woodland Trust 0.0029 → 0.0024. Neev 2.0 → 1.9,
Concentric Policies 17.4 → 14.7, ARMoR 9.1 → 8.1 (evaluator views unchanged).

- `air_pollution_weight` (a row of the model, fixed id): the air-pollution deaths each of the model's
  tonnes avoids, as a multiple of the fossil-fuel average behind Rethink's rate (1.46 per 10,000
  tonnes). It is the share of the tonnes that come from burning less fuel near people (`fuel_share`)
  times, where the fuel differs from the average, that fuel's smoke per tonne relative to it
  (`fuel_smoke_factor`, per-fuel evidence such as deaths per TWh, not the world average). It sits in the
  model's conversion section (kind `ours`), each input with a source or a labelled judgment and a
  low/high range, so the sensitivity and uncertainty tools vary it like any other input.
- The mechanism: `to_common` may name rows of the converted model by bare id (and shared facts by
  `@key`), and the engine evaluates the conversion with the model's computed rows (`toCommon`, `headline`, `bottomLine`, uncertainty).
  `buildLibrary` records these as the model's `conversionRows`; a `tco2e` model without
  one of the rows it names (`air_pollution_weight`, `extra_deaths_per_tco2e`, `methane_share`) is a build error, and `rowsFeeding` follows them, so the row's inputs count as
  on the path. The shared rates stay shared: INV-2b still forbids any row from reading a cross-cause
  rate, and also checks that a conversion row sits in an `ours` section and that neither it nor
  anything feeding it reads a shared assumption. The model supplies only how much of the shared
  air-pollution rate applies to its tonnes; the rate itself is never in a row.
- `$deaths_per_tco2e`: "Deaths caused by one more tonne of CO₂", the climate slider. Default 1.9 per
  10,000 tonnes, Rethink Priorities' median for heat deaths (0.43, from its own run of the GIVE
  model, counted to 2300 without discounting) plus fossil-fuel air-pollution deaths (1.46)
  (Clare & Vargas 2026, facts `climate.deaths_per_tco2e*`; Rethink's undiscounted figure stays the
  default and the source). Range 0.43 (heat only, Rethink's own scenario) to 5.1 (the tops of
  Rethink's two 95% intervals, deaths only: damage beyond deaths is the separate fact
  `@climate.nondeath_damages_vs_deaths`, so the high end is no longer read as a stand-in for all damage).
- `$climate_heat_share` (fixed, 0.2279): Rethink's heat deaths over heat plus air-pollution deaths.
  It splits the slider into deaths that come late (heat) and deaths that come at once (air pollution:
  fuel not burned saves them the same year, so they aren't discounted).
- `$climate_heat_death_delay` (judgment, 60 years, range 30–100, under Timing): when the heat deaths
  come, as one discount-weighted delay. Bressler (2021) and Rennert et al. (2022), quoted by Rethink,
  find them "concentrated at the end of the century"; no source gives the year-by-year profile. At 4%
  a heat death 60 years away counts 0.095 of one today. This applies the site's rule that every
  model discounts future good at `$discount_rate`; at 0% the units give Rethink's undiscounted values.
- `@moral_weights.<age band>` over `@death_ages.*` (above; until late October 2026
  `@moral_weights.uov_per_death_over5`, 73.1914), read by `to_common` from the facts themselves (a unit's conversion may
  read shared facts, its one source; the `sad` unit likewise reads `@aim_sads.chicken_2024`, and no
  unit conversion holds a literal standing in for a shared figure). src/engine/normalization.test.ts
  fails if the slider's default and range or the heat share drift from the `@climate` facts.
- `$life_value_multiplier` makes climate move with the same weight on lives as GiveWell's and HLI's
  models (decision 8's lever, here applied in the conversion because no evaluator's climate model
  counts deaths).
- At the defaults (9 December 2026: tipping, species and damage beyond deaths at 2.05 in): a tonne with
  `air_pollution_weight` 0 = 0.00036 healthy years (about 3.2 hours), so $1 a tonne = 0.36 healthy years per
  $1,000; each 0.1 of weight adds 0.0003, up to 0.0034 (about 1.2 days, 3.4 per $1,000) at weight 1.
- Cross-checks, not read by models: the social cost of carbon, $185/t (Rennert et al. 2022), of which
  $90 is the same heat deaths valued at income-weighted, 2%-discounted prices (Rethink Priorities' re-run; a cross-check, no longer stored as a fact since no model reads it);
  Giving What We Can's 2016 estimate, 258,200 tonnes per life (a cross-check, no longer stored as a fact),
  about 50 times below our default because it leaves out air pollution.
- **Tipping-point feedbacks (8 December 2026, issue #37).** The heat part is multiplied by
  `(1 + @climate.tipping_feedback_vs_heat_deaths)`, 0.10 (0 to 0.25): Dietz et al. (2021, PNAS) element by
  element. Permafrost carbon adds 8.4% to a tonne's damage, which the climate model behind the heat deaths (FaIR)
  captures only in part; deaths from an AMOC collapse and from sea-level displacement add about 1.6% per tonne
  (`@climate.tipping_tail_deaths_vs_heat_deaths`, arithmetic on the site's Earth-systems facts, 2.28).
  Methane hydrates (+13.1%) are contested (the US EPA's 2023 report leaves them out) and enter only at the top of
  the range. Albedo, sea ice and the AMOC's effect on temperature are already in the CMIP6 models FaIR is fitted
  to, so they are not added again. A fact with a range, not a slider: an empirical question. Every model's copy
  of the conversion (its bridge rows) carries the factor; applied by scripts/_ecosystem-earth-systems.py. A model
  that counts tipping-event deaths in channels of its own (2.28) multiplies its tonnes by
  `(1 + tipping − tail) / (1 + tipping)`, so those deaths count once.
- What it leaves out: deaths that lower incomes cause in turn (Bilal, Känzig & Lisiecki 2026 find most of
  warming's mortality runs through the economy; the output loss is valued as income, not as these deaths), except
  children's undernutrition when harvests fail, counted in `other_damages_vs_deaths`, and the tipping points not in the
  factor above (hydrates at the best guess; Amazon dieback's carbon, +0.1% in Dietz, below materiality).
  Biodiversity is counted per hectare, not per tonne (2.28). Air pollution per
  tonne differs by fuel and place; each model's `air_pollution_weight` carries that. Methane is valued by its own timing and ozone (Methane, above).
- **The wait is discounted.** Most tonnes are avoided years after the grant (a policy that takes
  effect later, plants re-powered later, trees growing for decades). Every climate model has a row
  `years_until_avoided` in its `ours` section (from the evaluator's own dates, or a labelled judgment,
  with a range), and tonnes per dollar = `1 / cost per tonne × (1 + $discount_rate) ^ -years_until_avoided`;
  the unit's conversion then discounts the heat deaths from the year the tonne is avoided, so nothing
  is discounted twice.
- **Evaluator view, one rule for every climate model:** `evaluator.assumptions` pins neither
  `$discount_rate` nor `$life_value_multiplier`. The evaluators state dollars per tonne and take no view
  on discounting or on what a tonne is worth, so their layer reads neither; the wait and the
  conversion are ours in both views, and the two views differ only in the evaluator's own rows and the
  accounting toggles. (Pinning `$discount_rate` to 0, as Woodland Trust did, also undiscounted the
  shared heat-death delay in the unit's conversion: no longer.)
- The evaluator's own figure ($ per tonne) is the native row; the model's
  output is tonnes per dollar (`1 / cost per tonne`, in an `ours` section, then our credit steps) in
  `tco2e`, with `air_pollution_weight` and its inputs in the same section; the write-up says what the
  weight rests on. `deaths_per_tco2e`, `climate_heat_share` and `climate_heat_death_delay` are
  cross-cause rates (INV-2b): no model row reads them. INV-10: climate models move in proportion to
  `$deaths_per_tco2e` and `$daly_per_child_death` and are independent of `$uov_per_daly` (a tonne is
  worth its deaths, in healthy years); every other model is independent of the climate rates. INV-9
  counts the levers the unit's conversion applies (`$life_value_multiplier`, so the life slider) as on
  the path.

### 2.6 Anything else, and outcomes in several units

Research papers, people reached, courses, policy wins: these are not outcomes on the scale. They
must go through a bridge (layer B) into one of the units above, and the bridge's rows are ours,
in their own section, with ranges. A model with no bridge is shown but not ranked, as today.

**Several units in one model (November 2026).** A programme whose good comes in more than one unit
(a social service's wellbeing, income and health; a conservation programme's tonnes, illness,
livelihoods and catastrophic risk; illness in DALYs beside deaths in units of value) counts each
outcome in its own unit, sums it in an input row, and puts it into the model's output unit in one
**bridge row**, in an `ours` section, whose formula is exactly

```
<input> * (<to_common of the input's unit>) / (<to_common of the output unit>)
```

(`src/engine/bridges.ts` `bridgeFormula`; a factor of 1 is left out). The headline multiplies the
output unit's conversion back, so each outcome reaches the healthy years through its own unit's shared
conversion and moves with its own sliders only: a WELLBY bridged into a DALY model moves with
"1 point more life satisfaction…" exactly as in a WELLBY model, and not at all with "Healthy year vs
doubled-income year". The WELLBY models' `wellbys_from_uov` is the bridge from uov into WELLBYs (2.3).
Rows a bridge reads besides its input (a tonnes bridge's `air_pollution_weight` and
`extra_deaths_per_tco2e`) follow the conversion-row rule of 2.5. The build-cea families that count in
several units report in `daly` (domestic-services, humanitarian-relief, medical-research,
conservation, rights-advocacy); direct-health bridges illness in DALYs into uov (`uov_from_daly`), the
sanctioned route for illness averted in a charityevals model, which INV-2b used to block by forbidding
`$uov_per_daly` in any row. INV-2b, INV-10 and INV-17 check bridges (section 3); the lint refuses a
row named like a bridge (`dalys_from_<unit>`) that isn't the exact formula.

### 2.7 Shared conversions: one consistent way (October 2026)

The shared versions every model's view reads (section 1, "One consistent way"):

| Concept | Shared version | Value (range) | Source |
|---|---|---|---|
| Healthy year vs doubled-income year | `$uov_per_daly` (in rows only with the evaluator's implied rate pinned, or inside `$life_value_multiplier`) | 51.0609 (38.2957–76.5914; slider 1–100), calibrated on life satisfaction since 2026-12-02 (2.1); GiveWell's 2.3 (Moral Weights, 2025) until then and in its evaluator views; 2 until November 2026 | judgment, assumptions |
| Income | `$uov_per_ln_consumption` | 1/ln 2 | GiveWell |
| Life satisfaction | `$daly_per_wellby` (healthy years per WELLBY; unit conversion only, slider; deaths in WELLBY models enter through `wellbys_from_uov`, INV-17) | 0.0652815 (0.05–0.275; slider 0.025–1.5) | calibrated on depression: a PHQ-9 SD-year worth the same via WELLBYs and via GBD weights at any `$uov_per_daly` (2.3); evaluator view of HLI models 0.575 (GiveDirectly, Kenya) |
| A young child's death in healthy years | `$daly_per_child_death` (slider, "Saving a young child's life is worth … years of healthy life"); `$life_value_multiplier` = `$daly_per_child_death * $uov_per_daly / @moral_weights.uov_per_death_under5`, worked out, no slider | 50.54 (30.3–70.8), GiveWell's 116.25 at 2.3 | GiveWell moral weights; judgment |
| A death | `@moral_weights.<age band>` × `$life_value_multiplier`, the band of the death's age (an age mix from `@death_ages` where deaths of many ages are counted together: climate, GBD DALYs); `_over5` only for deaths of unknown age | 116.25 / 134 / 104 / 42 UoV | GiveWell moral weights |
| A death in a GiveWell sheet by finer age | `@moral_weights.givewell_age_<group>` (early, late and post-neonatal, 1–4, then five-year groups to 85+) and `givewell_neonatal` (84), × `$life_value_multiplier`; a sheet's age-weighted figure for a programme's deaths (diarrhoeal deaths, Bangladesh's over-fives, alcohol deaths) is the band's value × a measured `*_age_mix` row | 83.6 … 134.3 … 12.4 UoV | GiveWell's 2020 moral weights by age, as its sheets carry them; INV-2d |
| GiveWell's house constants | `@givewell_shared.*`: resource sharing (2), treatment costs averted (20%), investment of income gains (5%; nets 2.5%, vitamin A 3%, deworming 10%), years long-term gains last (40) and until they start, wage gain per IQ point, value of government / Global Fund / Gavi money, income-to-mortality ratio, value of a year of contraception by country (deaths part × `$life_value_multiplier`), a stillbirth (21), indirect deaths per diarrhoea death, GiveWell's discount rate for figures it states discounted | as listed | facts/givewell_shared.json, GiveWell's current sheets; every GiveWell sheet, and every other evaluator's true copy (SoGive's deworming, Ambitious Impact's LaBri and Lead Research for Action) reads them; INV-13 |
| Disability weights | `@gbd_disability_weights.*` (tuberculosis, HIV on and off treatment, near vision loss) and `@depression.dw_*` | GBD 2019 | facts/gbd_disability_weights.json; every sheet that types a GBD weight reads it (Novah's depression and HIV weights since late October 2026) |
| Figures GiveWell's sheets share | `@givewell_common.*`: 293 figures typed under the same label into five or more of GiveWell's sheets (and SoGive's copies): supplemental adjustments, the GiveDirectly investment block, vaccine and net parameters, GBD death rates by age and cause (Bauchi state, the first column of GiveWell's New Incentives sheets), trial data | as typed | facts/givewell_common.json, generated from the sheets (INV-14); no value changed. Since 2026-11-02 each has a plain label, a unit, an explainer (what it is, where GiveWell uses it, the sheet and cell it is read from) and a section (/data groups them: vaccines, malaria, water, syphilis, deworming, cash, government spending, funding risks, value of information, development scoring, discount rate); the sheet's own row label is kept in `source.quote`, which INV-4 matches copies against. Kinds were reviewed by hand: 109 judgments (GiveWell's adjustments, weights, guesses and assumed shares), 94 estimates (studies, GBD, derived figures), 90 observed (survey coverage, trial counts, programme parameters, spending shares) |
| Staff pay below market | `@staff_pay.*`: share of cost and pay gap by kind of work (goods, staff-delivered help, research and policy, advocacy, media; GiveDirectly's and New Incentives' own) | as listed | facts/staff_pay.json, our judgment, read by 487 staff-pay rows; only matters with "Credit by share of resources" on |
| Past average vs the next dollar | `@next_dollar.<charity>` (each charity's own; `@next_dollar.no_evidence` in templates) | per charity (no evidence: 49%, 20–90%) | estimate; every model whose `estimate_basis` is `past_average` (2.10) |
| Depression on the PHQ-9 | `@depression.dalys_per_phq9_point_year`; one SD = `@depression.phq9_sd` PHQ-9 points (4.21, 3.5–5.5) | 0.031 (0.0244–0.0435) | GBD 2019 weights for mild 0.145, moderate 0.396, severe 0.658 placed at the middle of the PHQ-9 bands (Kroenke et al. 2001; moderate covers 10–19), least-squares slope |
| "1× cash" | `@cash.uov_per_dollar` (new) | 0.00335, no range | GiveWell's benchmark in 142 sheets: a unit (what multiples of cash are stated against), not an estimate |
| A dollar to GiveDirectly (where shifted money would have gone) | `#givedirectly`, live | 0.00872 | GiveWell's Kenya model, the site's cash benchmark; every meta model reads it, never `@cash` |
| A dollar to GiveDirectly (where money goes) | `#givewell:givedirectly`, live | 0.00993 | GiveWell's figure for the charity on the rankings, as every destination (2.8) |
| Currencies (pounds, euros, kroner, rupees; naira, Kenyan and Ugandan shillings, Rwandan francs, kwacha, meticais, leones) | `@fx.usd_per_<cur>_<year>` (its reciprocal where a sheet states local currency per dollar) | yearly averages | IRS where it lists the currency (2021–25 live table, 2015–20 archived), else World Bank WDI, official exchange rate (LCU per US$, period average, PA.NUS.FCRF); the year the evaluator's rate is for. A rate for a particular day (a grant date, "Google, 12 July 2024") stays the evaluator's in `published`; our view uses that year's average. `scripts/link-fx.py` |
| Prices over several years (a past average's yearly spending) | `@cpi.<iso3>_<year>`: amount × `@cpi.<iso3>_<Y>` / `@cpi.<iso3>_<year>`, then year Y's `@fx` | index, 2010 = 100 | World Bank WDI, consumer price index (FP.CPI.TOTL), 2005–2025. `scripts/link-cpi.py` |
| Time preference | `$discount_rate` | 4% (0–8%) | judgment |
| A new organisation's chance of success | `@meta.success_chance_new_org` for every not-yet-proven organisation, meta models and idea models (build-idea-cea) alike, through src/engine/moved-money.ts's one success step; an idea's single event is only the closing, `@new_charity.survival_chance`, the rest a share of its reach | 55.7% (50–63.5%); survival 80% (70–90%) | Ambitious Impact (Better Futures Guide CEA, Probability of Success) |
| Household spillover of psychotherapy | `@wellby_factors.household_spillover_ratio_psychotherapy`, times the household of the place (next row) | 16.24% each | HLI (StrongMinds, Friendship Bench); read by HLI's and SoGive's StrongMinds and HLI's World Spine Care |
| Household size | `@household_size.<place>`: one fact per place, the latest DHS Program survey (mean usual members per household; rural areas where the sheet counts rural households, a Nigerian state for New Incentives' state models); Botswana from its 2022 census; IRD's Sindh districts GiveWell's own | Uganda 4.7, Zimbabwe 4.1, rural Kenya 4.2, Northwest Nigeria 5.9, India 4.4 … | facts/household_size.json (2026-11-02); every model's household size reads its place's (INV-13 `household-size`), the evaluator's figure in `published`. Measured households of a programme's own participants (Bandhan, Village Enterprise's trial, GiveDirectly's Khongoni and Nampula surveys, PxD's farmers) and single Indian states' figures are other places or populations, waived with that reason |
| Earnings from learning (low- and middle-income countries) | `@education.earnings_gain_per_sd_adult_skills_lmic` × `@education.test_gain_persistence_to_adulthood` | 20% (10–30%) × 40% (20–70%) | estimate × judgment; every LMIC education branch (rich-country youth programmes read `@youth_programmes.earnings_gain_per_sd_childhood`) |
| Years a won reform comes earlier | `@reform_speedup.<kind>` (2.9), one row per kind of reform | pledges 5 (2–12); animal laws 7 (2–15); health laws 7 (3–12); other health and social policy 5 (1–15); climate policy 4 (1–10); AI and biosecurity policy 3 (1–10); institutional food 4 (2–8); other 5 (1–12, a temporary fallback) | estimate for health laws, judgment otherwise; the evidence is in the fact (facts/reform_speedup.json) |
| Help in kind against cash | `@aid_value.inkind_food_vs_cash`, `_goods_vs_cash`, `_housing_vs_cash`, `_services_vs_cash` (by kind of help; a mix weights them by value) | 0.8 (0.6–0.95); 0.7 (0.45–0.9); 0.8 (0.6–0.95); 0.8 (0.5–1) | Whitmore 2002 and Cunha 2014 (food), Wydick et al. 2018 (goods), Olsen 2003 (housing), judgment (services); read by every model of ours valuing help in kind (2026-11-15). Kept apart: goods abroad against US value (Samaritan's Purse, World Vision, USA for UNHCR), Save the Children's UK pound, United Way's health care (Medicaid, net of care given anyway), All Hands and Hearts' schools (a public building) |
| Water-fetching time saved | `@water.time_saved_consumption_share` | 0.75% of consumption (0–3%) | UNICEF/JMP trip times, 15 hours a person a year over a 2,000-hour year; every water model of ours |
| A night's shelter, US | `@united_states.shelter_night_value_2024` | $20.74 ($10–40) | BLS Consumer Expenditure Survey 2024, poorest fifth's shelter and utilities per person-night (Red Cross, Salvation Army); the Refugee Council's UK £18 stays its own |
| A volunteer hour, UK | `@united_kingdom.volunteer_hour_value_2025` | £17.96 | ONS, median hourly pay, April 2025 (Macmillan) |
| Tobacco control | `@tobacco.*`: smoking and second-hand-smoke DALYs (US, UK, CTFK's ten countries), quitters' share of a policy's effect and the quit and never-start lags, the US share of smoking averted by a year's wins with its evidence and enforcement figures, vaping's harm relative to smoking, the UK Tobacco and Vapes Act's cohort, effect, timing and campaigners' share | 0.5; 8 and 40 years; 0.25%; 10% … | GBD 2023 via Our World in Data, the DHSC impact assessment, Lyle and Hendrie 2024, judgment; facts/tobacco.json (2026-11-14), read by every model valuing smoking averted (Cancer Research UK, British Heart Foundation, American Cancer Society, Campaign for Tobacco-Free Kids); each charity's credit share stays its own |
| Pledges kept | `@sad_factors.commitment_fulfilment_cage_free` / `_broiler` | 0.77 (0.38–0.96) / 0.3 (0.15–0.5) | Chicken Watch (Open Wing Alliance 2025), North America's rate as a judgment for pledges weighted by hens (decided 2026-11-02); judgment from CIWF ChickenTrack |
| Production per meal not eaten | `@sad_factors.production_response` | 0.76 (0.56–0.91) | Norwood and Lusk 2011 |
| Species | `@welfare_ranges.*` (2.4) | | Rethink Priorities |
| A dollar a meta charity moves | `moved_dollar_value` / `moved_dollar_net_value` (2.8): destinations read live (`#model`), `@meta.*` | 0.0413 global health (units of value per $); livelihoods and The Life You Can Save's split live | GiveWell 2024 funding; the organisation's own split |
| New money among money moved | `@meta.new_money_share` | 50% (35–80%) | Ambitious Impact, Effective Giving Incubation report |
| A new meta organisation's chance of success | `@meta.success_chance_new_org` | 55.7% (50–63.5%) | Ambitious Impact, Better Futures Guide CEA |

**The value of a life (November 2026).** A death is valued in units of value, GiveWell's moral weight
for its age (`@moral_weights`) × `$life_value_multiplier`, everywhere. Until November 2026 the multiplier
was a slider of its own, shown as doubled-income years (×116.25), so it overlapped with "One healthy year
is worth … years of double income": moving the healthy-year rate also changed how many healthy years a
death counted as. The reader now sets the value of a young child's life in healthy years,
`$daly_per_child_death` (default 116.25262 / 2.3 = 50.54, GiveWell's value at its rate; range 0.6–1.4×),
and the multiplier is a **derived assumption**: an assumptions row with a `formula` over other assumptions
and facts in place of a value, `$daly_per_child_death * $uov_per_daly / @moral_weights.uov_per_death_under5`
(1 at the defaults then, so no result moved; about 22.2 since the healthy-year rate became 51.06 on 2 December 2026, 2.1). A death's value is then the slider's healthy years × the
healthy-year rate × the age profile of GiveWell's weights relative to under five: the healthy-year rate
moves only what is valued through income, the life slider only deaths. Formulas keep naming
`$life_value_multiplier`; the engine reads any derived assumption as its formula wherever it is named
(`expandDerived`: model rows and units' conversions), so the headline, the tree, sensitivity, uncertainty and
the list of sliders a model reads all see the two sliders, and a derived assumption has no value of its own
and no slider. An evaluator view never pins it (buildLibrary refuses): it pins `$daly_per_child_death` =
116.25262 / the evaluator's healthy-year rate and that rate (`$uov_per_daly`, GiveWell's 2.3 where the evaluator states
none), so the multiplier is exactly the evaluator's 1 whatever the reader sets. Links that set the old
slider (`a.life_value_multiplier = x`) are read as `$daly_per_child_death` = x × 58.13 (116.25 ÷ 2,
the healthy-year rate's default when those links were made).

**Depression.** An evaluator that leaves its own unit for health turns depression into DALYs its own
way: SoGive counts 23 points for a year as a full healthy year (1 / 23 = 0.0435, its "rather
experience nothing" score). Our view uses 0.031 a point; a model measured in standard
deviations multiplies by the shared PHQ-9 spread, `@depression.phq9_sd` (4.21). HLI (StrongMinds,
Friendship Bench, Shamiri, Pure Earth's cosmetics) measures in SD-years × 2 WELLBYs (`@wellby_factors`) and
stays in WELLBYs; since 2026-10-31 the WELLBY rate's default is calibrated on this same conversion (2.3),
so one SD-year of depression is 0.13 healthy years in every model. Household spillovers of therapy are
counted the same way in all three StrongMinds models (`@wellby_factors` ratio, `@household_size.uganda`; Founders
Pledge's sheet counts none, so its model gets the household multiplier in our view, 1 in `published`).
Ambitious Impact's Kaya Guides counts QALYs per participant taken from economic evaluations (0.028 a year),
not a depression scale, so it has nothing to convert (unchanged, 1.07); its Novah sheet types GBD's moderate
weight 0.396, which reads `@depression.dw_moderate` (the same number). No GiveWell psychotherapy
model is imported.

**Two GiveDirectly figures, two concepts.** `@cash.uov_per_dollar` (0.00335) is the benchmark old sheets divided
by to state a result as "×cash": wherever it is used the multiple is multiplied back by the same figure, so it
cancels and only the sheet's units of value remain. `#givedirectly` (0.00872) is what a dollar given to
GiveDirectly does today on this site: the meta models use it for money that would have gone to cash (money that
goes to GiveDirectly is a destination, at the figure the rankings show, `#givewell:givedirectly`, 2.8).
Neither replaces the other; no row reads `@cash` for a real dollar to GiveDirectly.

**Multiples of cash.** A result published only as a multiple of cash ("10× GiveDirectly") is
multiplied by `@cash.uov_per_dollar`. Where a sheet made the multiple by dividing its units of value by
its own cash figure, that figure reads `@cash.uov_per_dollar` too (the sheet's in `published`), so the
benchmark cancels and our units of value are the sheet's. GiveWell's 2017 and 2019 sheets count everything in under-five life-equivalents and price one at
GiveDirectly's $11,663 (2019: $12,298), at that year's moral weights between deaths and income. Our view
re-prices it with the shared versions: GiveDirectly's cost per life-equivalent reads
`@moral_weights.uov_per_death_under5 * $life_value_multiplier / @cash.uov_per_dollar` (about $34,700), the
sheet's figure in `published`. A step stated as a multiple of cash keeps its multiple (the figure cancels);
a cost per life-equivalent that GiveWell labels as a multiple of cash (IDinsight's and Evidence Action
Beta's $2,000 / $5,000 / $10,000 / $1,000, "~5x / 2x / 1x / 10x cash") is a multiple of cash at GiveWell's own ratio
($11,663 / $2,000 = 5.83×, the label only says it is a cash multiple): GiveDirectly's cost divided by that
ratio, GiveWell's dollar figure in `published`, so it is valued through `@cash`; only a figure
with no cash meaning (Evidence Action India's $10,000 for the government's alternative use of funds) is
valued as an under-five death; per-outcome rows the sheet has
(Fortify's 2019 incubation sheet: a death at GiveWell's 2019 47.22, a year lived with disability at 2.84)
read `@moral_weights` and `$uov_per_daly` (pinned 2.84). Four of the five sheets (Evidence Action India,
Evidence Action Beta, IDinsight, IDinsight's New Incentives value of information) have no outcome rows at
all: they are leverage or value-of-information sheets whose only outcome is money moved, in multiples of
cash or life-equivalents, valued as above.

Inventory of evaluator-internal conversions outside AIM's models (October 2026; AIM's are handled in
their own pass). "Before → after" is healthy years per $1,000 in our view at the defaults; the evaluator
view is unchanged unless stated.

| Evaluator, model | Conversion | Theirs | Shared version | Before → after |
|---|---|---|---|---|
| SoGive StrongMinds (March 2024) | depression: 23 PHQ-9 points = 1 DALY; household 5.3 × 15% | 0.0435 a point | 0.031 a point × `@depression.phq9_sd`; `@wellby_factors` 4.73 × 16.24% | 0.816 → 0.582 → 0.568 |
| GiveWell, 141 grant sheets | our multiply-back of the multiple of cash | 0.00335 literal | `@cash.uov_per_dollar` | none |
| GiveWell, 63 grant sheets | sheet's own cash figure behind the multiple (0.0033545, 0.003355, 0.00333, 0.00344, 0.0034, 33.5, 38.4, 334, 344, 3.4…) | as listed | `@cash` × scale; cancels | up to +15% (Fortify 2019 incubation 21.7 → 24.9); most ±0.1–2.7% |
| GiveWell Fortify Health iron consolidation | 1 DALY = 3 ln(consumption)-years | 4.33 UoV/DALY | `$uov_per_daly / $uov_per_ln_consumption`, pin 4.33 | 22.5 → 12.8 (evaluator view 24.4 → 11.3: it now converts at the sheet's own 4.33) |
| GiveWell Healthy Futures | neonatal death = 33.07 DALYs | 33.07 | GiveWell's own neonatal weight (84 UoV, already in the sheet) / `$uov_per_daly`, pin 2.54 | 4.92 → 5.40 |
| GiveWell Malengo | time discount 4% typed in; €→$ | 0.04; 0.8458 €/$ | `$discount_rate` (pin 0.04; 6.5% for later cohorts = ours + GiveWell's 2.5-point uncertainty premium); `1 / @fx.usd_per_eur_2021` | 8.96 → 7.42 |
| GiveWell, sheets with 2017/2019 life-equivalents | GiveDirectly cost per life-eq.; Fortify 2019: under-5 death 47.22, YLD 2.84 | 11,663; 12,298 | `uov_per_death_under5 × $life_value_multiplier / @cash` ($34,700); `@moral_weights`; `$uov_per_daly` pinned 2.84 | EA India 20.9 → 14.2, EA Beta 14.6 → 12.5 (its time discounting on top of the decay rate), IDinsight 16.1 → 16.1, IDinsight NI 19.3 (cancels), Fortify 2019 incubation 24.9 → 21.7 (evaluator view 21.7 → 15.3: it converts at the sheet's 2.84) |
| HLI Taimaka | lives saved left out of HLI's bottom line (a bonus: 65 WBp1k deprivationist, neutral point 2; grief 2.88) | 0 | our step: lives saved (HLI's 65 ÷ 231 WBs a life = 0.28 per $1,000) × `@moral_weights.uov_per_death_under5` × `$life_value_multiplier` into WELLBYs through `wellbys_from_uov` (2.3, INV-17; until late October 2026 ÷ an anchor fact); no grief on top | 10.5 → 49.6 → 17.6 (WELLBY rate and deaths; deaths alone at the old rate 28.6) |
| Years of benefit at face value (ACE ProVeg 2016; GiveWell Vital Strategies, Pure Earth, Rice KMC, CHAI TSUs, EA India, EA syphilis ×2, CPSP) | no time discount | 0 | `pv_annuity_due(1, years_discount_rate, years)`, the rate reading `$discount_rate` with 0 in `published` | ProVeg 1.14 → 1.13, Vital Strategies 21.0 → 17.7, Pure Earth 30.7 → 27.4, KMC 43.8 → 42.3, TSUs 44.8 → 43.9, CPSP 92.6 → 79.6, syphilis 50.7 → 48.2 / 48.7 → 44.3 |
| "Opportunities get worse" sheets (EA Beta, Accelerator, CHAI incubator, Fortify VoI 2021, IRD threshold, IRD ZM) | decay only, no time preference | | decay kept, `$discount_rate` on top (0 in `published`) | 15.7–42.6, each −7% to −20% |
| GiveWell age-specific moral weights (100.7, 127.3, 116…) | value of a death | | they are the shared curve (× `$life_value_multiplier`) | none |
| ACE The Humane League, Shrimp Welfare Project | £→$ | 1.2781 | `@fx.usd_per_gbp_2024` 1.277 | <0.1% |
| ACE Animal Welfare Observatory; Dansk Vegetarisk Forening | €→$; DKK→$ | 1.0822; 0.1452 | `@fx.usd_per_eur_2024` 1.0823; `@fx.usd_per_dkk_2023` 0.14514 | <0.1% |
| GiveWell New Incentives 2023-11, 2024-10, March 2025, Niger/Yobe; IRC (New Incentives template) | ₦ per $ (Central Bank of Nigeria, 25 April 2024) | 1,165 | `1 / @fx.usd_per_ngn_2024` 1,478.97 (WDI) | 35.5 → 35.2, 31.0 → 30.7, 40.7 → 40.5, 14.2 → 13.9, 45.6 → 45.3 |
| GiveWell New Incentives June 2023, 2024-04 sheet | ₦ per $ (Google, June 2019) | 362.3 | `@fx.usd_per_ngn_2019` 306.92 | 32.1 → 32.3, 35.1 → 35.3 |
| GiveWell New Incentives 2018 and 2019 sheets | ₦ per $ | 300 | `@fx.usd_per_ngn_2018` 306.08, `_2019` 306.92 | 17.1 → 17.2, 5.94 → 5.98, 14.1 → 14.1 |
| GiveWell One Acre Fund seedlings (2022, Rwanda VoI) | KES per $ (undated; the sheet's other rates are 2020 levels) | 108 | `@fx.usd_per_kes_2020` 106.45 | 16.6 → 16.9, 16.9 → 17.2 |
| GiveWell Malengo | UGX per $ 2021 (exchangerates.org.uk) | 3,586 | `@fx.usd_per_ugx_2021` 3,587.05 | <0.1% |
| GiveWell GiveDirectly 2024, v2 BOTECs | KES, MWK, MZN, RWF, UGX per $ 2017 (the World Bank's own) | WDI | `@fx.usd_per_<cur>_2017`, same figures | none |
| AIM Oxygen Access Project; Better Season Project; Opal Health | ₦ per $ (12 July 2024); $ per KES (Google, 5/12/2024); $ per old leone (undated, 2024 sheet) | 1,570; 0.00772; 0.0000508 | `@fx.usd_per_ngn_2024`; `@fx.usd_per_kes_2024` 0.007417; `@fx.usd_per_sle_2023 / 1000` 0.0000469 | 6.53 → 6.36, 62.6 → 64.1, 24.3 → 24.6 |
| HLI StrongMinds, Friendship Bench, Shamiri, Pure Earth | SD-years → WELLBYs (2), household spillover, household size | literals equal to HLI's | `@wellby_factors`; WELLBYs at the depression-calibrated rate (2.3) | StrongMinds 22.2 → 2.52, Friendship Bench 26.7 → 3.03, Shamiri 18.4 → 2.09, Pure Earth 20.0 → 2.27 |
| HLI AMF | a death in WELLBYs (years × wellbeing above neutral, 133 WBs); deaths from GiveWell 2022 before leverage (0.335/$1,000); improving effects at HLI's upper bound (29.97) | | GiveWell 2026's deaths (0.232 before, 0.196 after leverage and funging, the switch on `$resource_shares`), × `@moral_weights` (81% under five) × `$life_value_multiplier` into WELLBYs through `wellbys_from_uov` (2.3, INV-17); improving effects at the middle of HLI's cases (15.0, range 0–29.97), discounted (start 3 years, over 20); HLI's in `published` | 42.8 → 11.2 (at the old WELLBY rate: 34.2 midpoint; about 29 with shared deaths) |
| HLI GiveDirectly, ACTRA, icddr,b, Pallium, Fortify Health, World Spine Care | WELLBYs at the GiveDirectly calibration | 1.15 | depression-calibrated rate (2.3) | 4.34 → 0.49, 17.8 → 2.03, 16.9 → 1.91, 20.2 → 2.29, 11.0 → 1.25, 9.88 → 1.12 |
| SoGive RNLI, Breast Cancer Now, MND, Versus Arthritis, Compassion, deworming | life, QALYs, £ | | already shared (`@moral_weights`, `@fx`, `$uov_per_ln_consumption`); Versus Arthritis' 50 DALYs per life cancels | none |
| SoGive Woodland Trust | wait until tonnes are avoided not discounted; pinned 0% | | `(1 + $discount_rate)^-years_until_avoided`; no pins (2.5) | 0.0039 → 0.0029 (evaluator view 0.110 → 0.0029) |

Left as the evaluator's, on purpose: evidence, not conversions, such as disability weights for single
diseases each used by one model (DMI's GBD weights, No Means No's PTSD 0.133), fade and "opportunities get
worse" rates, and GiveWell's costs averted per DALY. (Earnings per standard deviation of learning and HLI's
death values were on this list until 2026-10-31; both now read the shared versions, above.)

### 2.8 Money moved, success and career changes: one method (October 2026)

Meta charities (evaluators, fundraisers, effective-giving and research organisations) produce no outcome
of their own: they move money, and sometimes people, to charities that do. Before this section the
site valued a moved dollar three ways: CEARCH (Ambitious Impact) as EA dollars × 8 × GiveWell's cash
benchmark (our judgment 2–15), Better Futures Guide (Ambitious Impact) with Ambitious
Impact's 35% new money at 3× its pre-2024 GiveDirectly and a 55.7% chance of success, CEARCH with our
own 60%. Counterfactual shares, destinations and success chances differed for no reason. Now every
meta model values money one way, in a section of its own (`moved_money`, kind `ours`) whose rows are
written word for word from src/engine/moved-money.ts (`python3 scripts/moved-money.py <model> <global-health|livelihoods|tlycs> [net]`)
and checked by INV-12. Donors, funders and people who change jobs are mobilised: the net, shifted and
career formulas below are each multiplied by `mobiliser_share` (2.24).

**Reading another model live: `#model-id`.** A formula may read another model's result per dollar in
common units (units of value), in our view, under the reader's current values: `#against-malaria-foundation`.
The engine (src/engine/model.ts `modelResult`) computes the referenced model's `bottomLine(...).common`
with the reader's assumption values (never the referencing model's evaluator pins, and never the
reader's page edits), caches it per set of values, and stores it beside the rows as `"#id"`, so the
tree, uncertainty and derivations read the same number; `inputs["#id"]` overrides it like an input.
`buildLibrary` reports an unknown model, a model without a result in common units, and any cycle of
references (and a cycle yields NaN at run time, never a loop); a model rebuilt on its own (a bulk
model's page) passes `{ models: lib.models }`. Model ids contain hyphens, so a minus after a reference
needs a space (`#givedirectly - x`). The browser's stand-ins (scripts/summaries.ts) keep every row that
reads a model live, and the reference itself, so a page computes the same result under any values;
`npm run check` fails when they are stale.

*Sliders and ranges.* Every slider the referenced models read moves the meta model (`usedAssumptions`
adds them, so the sensitivity ranges swing them too; INV-10 expects no independence from them). The
referenced models' own inputs and facts are not varied inside the meta model's range: it uses each
destination's result at the reader's values, so the meta model's range covers its own inputs, the
shared meta facts and the shared assumptions, not the destinations' input uncertainty. Deliberate: a
destination's own range is shown on its own page, and adding ten models' input ranges into one joint
low/high would make every meta range meaningless.

**The method** (facts/meta.json):

```
value_global_health = Σ GiveWell 2024 funding share × #givewell:<charity>   (AMF 49.5%, Malaria Consortium SMC 28.7%,
                                                                             Helen Keller VAS 17.8%, New Incentives 4.0%)
V = moved_dollar_value
    one cause:      value_global_health  (an organisation that only moves money to global health and poverty)
                    value_livelihoods, value_tlycs_recommended (below)
V_before = prior_dollar_value = @meta.prior_vs_cash × #givedirectly          (1×, from 0 to 3×)
           another cause x:   @meta.prior_vs_cash × #givedirectly / #cause:global-health × #cause:x
net      = moved_dollar_net_value = s × (new × V + (1 − new) × (V − V_before))   new = @meta.new_money_share = 50% (35–80%); s = mobiliser_share (2.24)
success  = @meta.success_chance_new_org = 55.7% (50–63.5%)                   for an organisation not yet proven
```

- *Destinations.* GiveWell's Top Charities weighted by what GiveWell directed to each in 2024
  ($150m, $87m, $54m, $12m of $303m, GiveWell's 2024 metrics post). At today's defaults: global health
  0.0413 units of value per dollar (20.7 healthy years per $1,000). GiveDirectly 0.00872.
- *Which destination.* Where the organisation's money goes: its own published split (The Life You Can
  Save), else the cause it works in (global health and poverty: CEARCH; livelihoods: Better Futures Guide).
  The across-causes mix this section first had (Giving What We Can's 2020–22 split, ACE's Recommended
  Charities, longtermist causes at 0) was removed on 2026-11-02 with its facts (`@meta.dest_share_*`,
  `@meta.value_longtermist`, facts/ace_fund_weights.json): since late October no model used it. An
  organisation that moves money across causes values its own split (below, November 2026).
  Better Futures Guide's charities don't exist yet; Ambitious Impact assumes they reach GiveWell's bar
  (3× GiveDirectly's new estimate), so GiveWell's Top Charities stand in.
- *Shifted money.* Money given anyway, now to a better charity, earns only the gain. Where it would
  have gone is GiveDirectly's live result (Ambitious Impact's assumption), times a shared multiple
  with a range from 0 (ordinary charities) to 3 (GiveWell's bar). For a model filed under another
  cause, an ordinary charity of that cause (below, November 2026). Money all shifted (a grantmaker's)
  earns `shifted_dollar_value = mobiliser_share × (moved_dollar_value − prior_dollar_value)` and adds no new money to the credit by share of resources.
- *A result already counterfactual.* CEARCH's bottom line is in dollars of "equivalent donations to
  today's top-tier EA charities", already net of what the money would have done: it is multiplied by V
  and by `mobiliser_share`, not by the net value.
- *An evaluator's own valuation inside its layer* (Better Futures Guide): the sheet's rows stay; our
  bottom line divides out the value per dollar moved its rows imply (`aim_value_per_dollar_moved`) and
  multiplies by ours (`moved_money_revaluation`, `published` 1 so the evaluator view keeps the sheet's).
  The sheet's new-money share and chance of success read the shared facts, the sheet's figures in
  `published`.

**Career changes** (the mirror of staff pay below market). Staff who take less than they could earn
elsewhere give the difference in kind; it is credited at $1 of the employer's cost per $1 forgone
(`salary_sacrifice`, 273 models, on with credit by share of resources). A programme that moves people
into high-impact jobs is the other side: per career changed,

```
career_change_value = career_forgone_pay × career_years × career_employer_value × career_counterfactual_share × mobiliser_share
```

forgone pay a year (what they could earn elsewhere less what they take), the years they stay, the
new employer's live result per dollar (`#employer-model`, or `moved_dollar_value` where the jobs are
spread over many employers), and the share of the changes the programme caused (its own survey or a
labelled judgment, with a range). No model on the site uses it today (High Impact Professionals'
model was removed); INV-12 requires it of any model with a row on its path about career changes.

**Before → after** (healthy years per $1,000 at the defaults; plausible range in brackets):

| Model | Our view | Evaluator view | What changed |
|---|---|---|---|
| CEARCH (Ambitious Impact, 2021) | 53.2 [0.42–313] → 99.4 [1.3–978] | 104 → 210 | 8× cash benchmark (2–15) → V across causes, live (0.0539); our 60% success (40–80%) → shared 55.7%. The evaluator view also uses V (Ambitious Impact gives no value for its EA dollars) and the sheet's 100% success and 0% discount. |
| Better Futures Guide (Ambitious Impact, 2025) | 27.9 [9.5–71] → 62.7 [7.6–308] | 27.9 → 27.9 | the sheet's 35% new money and 3× its old GiveDirectly (0.0165 per dollar moved) → 50% and GiveWell's Top Charities live (0.0370), × 2.25; success already 55.7%, now read from the shared fact. Evaluator view unchanged. |

**Late October 2026: destinations by evidence, one success step, one credit formula.**

- *Where the money goes, by evidence.* The Life You Can Save publishes its money moved by charity: its 2025 split
  (facts/meta.json `tlycs_moved_2025_*`, $24.1M, 19 charities modelled here for $13.4M, the rest valued at their
  average) replaces GiveWell's Top Charities (`value_tlycs_recommended`). Charities GiveWell ranks by several
  programmes (Evidence Action, Malaria Consortium) are read at GiveWell's programme-weighted figure, the one the
  rankings show, through `#owner:charity` (`#givewell:evidence-action`: one evaluator's figure for a charity,
  computed live from its ranked programme models and their locations, src/engine/ranking.ts `evaluatorFigure`);
  before, each was one sheet (Evidence Action's syphilis sheet, 0.0963 units of value per dollar, now 0.0591;
  Malaria Consortium's single SMC location, 0.0490, now 0.0803). Better Futures Guide recommends
  livelihoods charities and has published none yet: the livelihoods portfolio (`#cause:livelihoods`, GiveWell's
  livelihoods grants), not GiveWell's health charities. CEARCH's research and grants are global-health policy (hypertension and salt, lead,
  tobacco and alcohol taxes): global health, not the across-causes mix. No model used the mix after this, and it
  was removed on 2026-11-02 (above).
- *Leverage, latest and marginal.* The Life You Can Save's 3-year ratio is 9.19 (2025 report); a ratio of money
  moved over all costs is an average, and the next dollar moves less: its next-dollar figure (2.10; CEARCH's estimates for Giving What We Can 0.18 and 0.43, Giving What We Can's own view ~1), the same
  figure the retrospective climate models take (2.5). CEARCH and Better Futures Guide model a new organisation's
  whole costs, so they don't take it.
- *One success step* (`SUCCESS_ADJUSTMENT_FORMULA`): an expected value over success and failure for benefits and
  costs alike; a failed organisation moves `@meta.failure_money_share` (Ambitious Impact's 20%) and spends for
  `@meta.failure_years_run` (3) years. Better Futures Guide's sheet already does this (its 20% now reads the fact);
  CEARCH used to multiply benefits by the chance and charge all five years of costs.
- *One credit-by-share-of-resources formula* (`META_DONOR_COST_SHARE_FORMULA`): staff's forgone pay shares the
  outcome; the donors whose money is moved are mobilised, under the mobiliser's share (2.24, since 17 November
  2026; before, their new money, `moved_per_dollar × new_money_share`, sat in this formula).
- *Labelled judgments*: `prior_vs_cash` says "our judgment" on the model rows; Ambitious
  Impact's subjective inputs in CEARCH and Better Futures Guide are filed as `judgment`.

| Model | Our view before → after | Evaluator view | What changed |
|---|---|---|---|
| CEARCH | 99.4 (84.0 after 2.9) → 114 | 210 → 161 | global-health destination; one success step (+50%) |
| Better Futures Guide | 62.7 → 27.4 | 27.9 | livelihoods charities live (0.0206 vs 0.0413 UoV per dollar) |

**November 2026: its own split, its own effect, pledges** (first used by Giving What We Can's model).

- *Its own split.* An organisation that publishes where its donors' money went writes `value_destinations`
  (`moved_dollar_value = value_destinations`, `python3 scripts/moved-money.py <model> own-split net`), from
  its money by recipient or cause (`@meta.<org>_moved_*`), live results and the shared destination rows only
  (`isDestinationMix`, INV-12). A recipient with a model is read live, at its figure on the rankings (below); a fund that follows an evaluator, at
  that evaluator's charities (`value_global_health`); a recipient without a model, at its cause's modelled
  average within the split, or, when none of the cause's recipients is modelled, at the cause's portfolio
  (`#cause:x`, below); other meta charities and causes the site has no published model for, at
  the average of the rest (they drop out); recipients below the organisation's own bar, at
  `@meta.prior_vs_cash × #givedirectly`, an ordinary charity, so shifted money to them gains nothing.
- *Its own effect.* Money moved counts only the giving the organisation caused: recorded donations × the
  share unrecorded giving adds × its own effect (`@meta.own_effect_share`, 30%, 15–45%, from Giving What We
  Can's donor surveys, or the organisation's own survey). New money against shifted money is a second
  question, the shared `new_money_share`.
- *Pledges are a flow.* New pledges × yearly giving × the discounted years they keep giving, by the shared
  persistence curve `@meta.pledge_recording_*` (59% giving in the first year, falling 48% a year towards a
  28% floor; Giving What We Can's cohorts), at `$discount_rate`.

**November 2026: every destination at the figure the rankings show.** A destination is read at its charity's
figure on the rankings, its primary evaluator's programmes and locations weighted by funding (`#owner:charity`,
src/engine/moved-money.ts), never one model of it: Helen Keller Intl's and New Incentives' median-location
sheets were 0.015 and 0.008 units of value per dollar against their ranked 0.082 and 0.051. Global health
0.0409 → 0.0615. A model by its id only where the charity has no ranked figure (Raising the Village) or its
only model is an unpublished evaluator's. The cash benchmark for shifted money stays `#givedirectly`. Giving
What We Can's Deworm the World ($463K, at Evidence Action's figure) and Unlimit Health ($399K) now read their
own figures instead of the average.

| Model | Our view before → after | Evaluator view |
|---|---|---|
| Giving What We Can (ours) | 37.3 → 54.3 | — |
| CEARCH | 43.5 → 65.5 | 160 → 242 (reads V) |
| Better Futures Guide | 7.44 → 7.97 | 27.9 |

**15 December 2026 (owner): read at the lead, checked (INV-29).** A destination's `#owner:charity` names the
evaluator the charity's page leads with (src/engine/ranking.ts `primaryModel`), so a reference goes stale when a
coverage rule moves the lead (2.17, 14 December: The Humane League's lead moved from ACE's import to our own
models, while eight meta models kept reading `#ace:the-humane-league`). INV-29 fails on any reference to a
non-lead figure. The one exception: a model of an evaluator reads that evaluator's own figures for the charities
it recommends (the ACE model at ACE's, GiveWell's at GiveWell's; owners.json `charity` names the evaluator's
record where it differs from its id). Fixed by rule lead-figure-refs: The Humane League at our own models in
FarmKind, 80,000 Hours, Consultants for Impact, Effektiv Spenden, First Domino, Giving What We Can and High
Impact Professionals; the Good Food Institute at Giving Green's in FarmKind; One Acre Fund at The Life You Can
Save's in its own model. FarmKind 0.00294 → 0.00164 (−44%); the others move under 1%.

**November 2026: a cause's portfolio (`#cause:x`).** Money to a cause with no recipient named is valued at
the cause's portfolio: named charities weighted by what a published fund gave them for that cause's work
(assumptions `portfolios`, each with its source and the share of the fund's money its members cover), each
at its primary evaluator's figure on the rankings (src/engine/ranking.ts `causeFigure`). It moves with the
reader's values, never with which charities are on the site. Members are the fund's grantees that the site
models and that do the work, whatever cause the site files them under; money movers (80,000 Hours, Longview)
are left out, as they value moved money through these portfolios. Sources: GiveWell's Top Charities (global
health) and livelihoods grants, ACE's Recommended Charity Fund, the Giving Green Fund, Coefficient Giving's
AI, biosecurity and catastrophic-risk funds, and for nuclear and democracy, where no donor fund publishes its
grants, the Carnegie Corporation's. The reading model's own charity is left out; under
`$ignore_old_estimates` a member with no estimate left drops out and the others' weights are renormalised.
buildLibrary reports a cause without a portfolio and a member not on the site. Replaced (23 Nov 2026) the
equal-weight mean of every ranked charity in the cause, under which adding any charity to the site moved
every model reading it. Not changed: named recipients without shares (GiveWell's influenced money), CEARCH
(GiveWell's Top Charities) and The Life You Can Save (its own split).

Where money is spread over named charities in proportion to what they spend, a formula weighs them by
`#spending:<charity>`, the charity's programme spending in USD from its accounts (`spending.programme`,
ranking.ts `spendingOf`), in `wavg(w1, x1, w2, x2, ...)`: Ambitious Impact's average of the charities it launched, whose money each
charity spends. Spending is recorded, never guessed: from the charity's accounts, or, without published
accounts, the annual programme cost its evaluator's model is built on (the source names model and row).
A reference to a charity with none is an error (a first try filled them with a cause median: seven young
charities carried 96% of the weight).

| Model | Our view before → after | Evaluator view |
|---|---|---|
| Giving What We Can (ours) | 54.7 → 56.2 (catastrophic risk: 4 → 12 charities) | — |
| Effektiv Spenden (ours) | 25.1 → 25.7 (catastrophic risk 10 → 12; democracy 4) | — |
| 80,000 Hours (ours) | 1.07 → 1.20 (AI 5 → 7; biosecurity and nuclear 2 → 5, the two areas half each) | — |
| Better Futures Guide | 7.97 → 16.7 (livelihoods: GiveDirectly, One Acre Fund, Precision Development, Better Season Project; Raising the Village has no ranked figure) | 27.9 |

**New charities at charities like them (4 December 2026).** A cause's portfolio is the value of money to
the field's established, recommended charities. Money the charities an organisation founds will raise is
valued at what new charities in the cause have done: the charities an incubator has launched that the site
ranks, each at its figure on the rankings, weighted by spending, as our model of Ambitious Impact values its
founded charities (`wavg(#spending:<charity>, #<owner>:<charity>, ...)`). The portfolio stays for money given to
existing charities and for side effects that reach them. The lint flags a model whose founded charities'
money (`founding_counterfactual_share` and `raised_per_charity_to_date` on the path) reads `#cause:` in
`value_destinations` (`founded-destination`, high). The AI-first animal incubator idea read the animal
portfolio (Animal Charity Evaluators' Recommended Charity Fund): now Ambitious Impact's launched animal
charities (Shrimp Welfare Project, Animal Policy International), and its open tooling for established
charities, at the portfolio's higher value per dollar, +25% in place of +10%.

| Model | Our view before → after (defaults) | Animal-focused values |
|---|---|---|
| AI-first animal incubator (idea) | 0.0116 → 0.0047 | 387 → 75 |

**November 2026: shifted money in the mover's own cause.** Shifted money was compared with GiveDirectly
everywhere, so an animal mover's shifted dollar (a thousandth of GiveDirectly's in units of value) was a
loss for a choice between causes its donors never faced; Animal Charity Evaluators' model priced it with
rows of its own. Now `prior_dollar_value` for a model filed under a cause other than global health is an
ordinary charity of that cause, standing to the cause's charities on the rankings as GiveDirectly stands to
global health's: `@meta.prior_vs_cash × #givedirectly / #cause:global-health × #cause:x` (0.60 of the
cause's mean at the defaults; `priorDollarValue`, `python3 scripts/moved-money.py <model> <scope> net <cause>`).
INV-12 checks it, requires `moved_dollar_net_value` on the path, and allows `prior_dollar_value` elsewhere
only as the gain of money all shifted. GiveWell's model counted Open Philanthropy's money, valued as all
shifted, as half new in its credit by share of resources: now donors' money only.

| Model | Our view before → after | Evaluator view |
|---|---|---|
| Animal Charity Evaluators (ours) | 0.0017 → 0.0011 (an ordinary animal charity 0.44 → 2.21 × 10⁻⁶ units of value: 60% of the ranked animal charities' mean, 3.69 × 10⁻⁶, against 13% of ACE's own picks, 3.38 × 10⁻⁶) | — |
| 80,000 Hours (ours) | 1.20 → 1.20 (moves no money) | — |
| GiveWell (ours) | 36.0 → 36.0; with credit by share of resources 28.4 → 28.6 | — |

**November 2026: spending research changed; a mover across causes.**

- *Research or advice that changes where money goes*, at a judged share of the money it informed, is
  all shifted money with the evidence and missing-data steps (2.12): `informed_money_value = informed_money ×
  shifted_dollar_value × evidence_adj × missing_data_adj`, in place of `moved_dollar_net_value`
  (`moved-money.py <model> own-split informed <cause>`). Every gain of money all shifted reads the shared
  `shifted_dollar_value` (GiveWell's and ACE's grantmakers' money too).
- *A mover whose split spans causes*: shifted money would have gone to an ordinary charity of each cause,
  in the split's shares: `@meta.prior_vs_cash × #givedirectly / #cause:global-health × Σ share × #cause:c
  / Σ share` (`priorDollarValueMix`; script cause `<share fact>=<cause>,...`).
- INV-12 checks both; Rethink Priorities' four waivers are gone, 80,000 Hours takes the split prior. No
  result moved.
- *Both kinds in one model* (Longview's funds and advice, Effektiv Spenden's platform and advice): the
  spending it changed is its own row, `informed_money`; `money_moved` stays the money moved gross, valued
  net. Neither enters the credit by share of resources (INV-12 checks `donor_cost_share` reads no money
  moved, 2.24). No result moved.
- *A second destination set* (Ambitious Impact: its founded charities, and the global health charities its
  giving organisations fund): the main set's rows word for word with `<set>_` before every set row and the
  set's own money rows (`gh_moved_dollar_value = value_global_health`, `gh_prior_dollar_value`,
  `gh_moved_dollar_net_value`, `gh_shifted_dollar_value`, `gh_informed_money_value`; `gh_money_moved`,
  `gh_informed_money`), over a shared single-cause destination (`moved-money.ts set <set> <destination>`).
  INV-12 checks every set by the main set's rules; a prior may also be read as a factor of a cost (money
  that would have gone elsewhere, spent on running costs). No result moved.

### 2.9 Won reforms: one way (October 2026)

A corporate pledge, a law or a regulation a campaign wins would probably have come some day anyway. Evaluators
answered "for how many years does the win count?" from 0.5 to 55 years for the same kind of win, discounted the
wait until it takes effect in some models and not others, used their own rate of pledges kept, and shared credit
in coalitions by rules that ignore the "Credit by share of resources" toggle. Now:

```
benefit of a win = per year once in effect × fulfilment × credit
                   × (1 + $discount_rate) ^ -years_until_effect
                   × pv_annuity_due(1, $discount_rate, @reform_speedup.<kind>)
```

- **`@reform_speedup.<kind>`** (facts/reform_speedup.json: "Years a won reform comes earlier than it would have"):
  an empirical quantity that depends on the kind of reform, not a value slider and not one number for every
  reform. Since December 2026 (rule `reform-speedup`) each kind has its own figure with a range and the evidence
  behind it in the fact (the sources are listed there; where a source could not be re-read it is marked secondary):

  | Kind (fact row) | Best (range) | Anchor |
  |---|---|---|
  | Corporate animal-welfare pledge (`pledges`) | 5 (2–12) | Open Philanthropy's "conservative" five years for cage-free pledges (secondary: quoted in an EA Forum critique, not re-read); the EU's 13-year battery-cage phase-out; ACE 3.9, Sinergia 7 |
  | Animal-welfare law or regulation (`animal_laws`) | 7 (2–15) | the EU cage law's 13 years; England's 7-year cage-ban wait (`@farm_animal_laws`); Ambitious Impact 3–12; judgment |
  | Health tax or health law (`health_laws`) | 7 (3–12) | WHO: 85 to 116 countries with sugary-drink taxes in two years; trans-fat policies in 53 countries 20 years after the first; UNEP lead-paint limits in 41% to 48% of countries in three years; GiveWell/LEEP 5.4–8. An estimate |
  | Other health and social policy (`social_policy`) | 5 (1–15) | no diffusion record; evaluators 1–47; judgment |
  | Climate and energy policy (`climate_policy`) | 4 (1–10) | World Bank: 75 carbon-pricing instruments in 34 years; US renewable standards 1983 to a wave in 1997–2009; judgment |
  | AI, biosecurity and other catastrophic-risk policy (`catastrophic_policy`) | 3 (1–10) | no record; policy windows in a fast technology are short; judgment |
  | Institutional food: menus, defaults, procurement (`institutional_food`) | 4 (2–8) | evaluators 5–10; 3–5-year renewal cycles; judgment |
  | Everything else (`other`) | 5 (1–12) | the old single figure, a temporary fallback flagged for a figure of its own |

  The figure is how much earlier the win came, never the whole wait a laggard faces (a campaign rarely removes all
  of it) and never how long an effect lasts. A model whose years are the duration of research, an evaluation, a
  trained person's career or a platform's use (field building, talent, giving) is not a won reform: it reads
  `other` until it has its own reasoned, ranged figure. A model that credits more than one kind (a pledge
  branch and a law branch) reads the fact of each branch's kind in that branch's own row. The default per family
  (templates): corporate campaigns `pledges`, diet change `institutional_food`, policy and research `social_policy`
  (climate: `climate_policy`), medical research and rights advocacy `social_policy`, catastrophic risk
  `catastrophic_policy` for a won policy and `other` for research and people. Every model that credits a won
  commitment or policy reads one in our view; the evaluator's years are in `published` (or, where the sheet works
  with dates, the "date without the campaign" row becomes `expected date + @reform_speedup.<kind>`, ACE's date in
  `published`: The Humane League, Animal Welfare Observatory). Ambitious Impact's year-by-year sheets weight each
  year by `max(0, min(1, years_counted - k))`, k counting from the year the sheet's benefit (or the government's
  payment) starts; a sheet's own yearly chance that the change would have come anyway is 0 in our view (its
  figure in `published`), the same question answered once. Sheets of totals (LEEP's) scale by the years
  brought forward over the evaluator's. Since 17 November 2026 every import that credits a won policy or
  commitment does (INV-23). Until December 2026 the figure was one slider for all of them (5, 1–20, the old
  slider); evaluators' own figures run from 0.5 to 55 years for the same kind of win, which the
  evidence does not support at the top. The ranges are sampled like every fact's, so the uncertainty stays
  visible without a slider.
- **The wait** until the reform takes effect is discounted at `$discount_rate` in every such model: rows
  `*_years_until_effect` (judgment, from the commitments' deadlines, with ranges) and a discount factor with
  `published` 1 where the evaluator doesn't discount it. Already done by the evaluator: The Humane League, Animal
  Welfare Observatory, Aquatic Life Institute (its years counted now start at the stunning date), Ambitious Impact.
  Zero for meal policies (Sociedade Vegetariana Brasileira, Dansk Vegetarisk Forening, ACE 2016 institutional work).
- **Fulfilment**: `@sad_factors.commitment_fulfilment_cage_free` (0.77 since 2026-11-02, was 0.92; 0.38–0.96: Open Wing Alliance / Chicken Watch
  2025, commitments due by 2024, by count) and `@sad_factors.commitment_fulfilment_broiler` (judgment 0.3, 0.15–0.5:
  no tracker publishes a rate; CIWF ChickenTrack reports progress only). They replace every evaluator's own figure
  (0.25–0.9) in our view, and are added (with `published` 1) where the evaluator had none (ACE 2016). Pig and shrimp
  pledges keep the evaluator's figure: no shared record exists.
- **Coalition credit** (among the groups that campaigned; the companies and governments that carry the win
  out are under `$mobiliser_share`, 2.24) follows `$resource_shares` like GiveWell's leverage and funging: off (default), the
  evaluator's credit share, filed as `judgment`; on, the charity's share of the resources all groups put into the
  win. Where the evaluator's split is already a share of the work (ACE's "% contribution made by other
  organisations", Sinergia's "% of Sinergia's collaboration", Aquatic Life Institute's "% of success contributed")
  the same share serves both modes. Where it is counterfactual responsibility (ÇHKD 100%, Dansk Vegetarisk
  Forening's 70% to others, ACE 2016's HSUS and ASF responsibility) a `*_resource_share` judgment with a range is
  used when the toggle is on. Wild Animal Initiative's credit per paper becomes, when on, a paper's cost over the
  field's spending until help arrives.
- **Diet change**: every meals-replaced or animals-spared path multiplies by `@sad_factors.production_response`
  (0.76, `published` 1), as charityevals' own diet template does, and, outside Latin America, by
  `meal_mix_vs_reference` (judgment; `published` 1): the shared per-meal figure was Sinergia's Latin American
  canteen meal until rule sads-v2 (December 2026) made it the world's average-diet meal on the 2026 SADs (2.4); the
  ratios below were judged against the old one and are within the new one's range. ACE's 2025 meal estimates have only Brazil, US and global tabs, in a later SAD version 9× lower, so
  only their ratio is used: US meals 1.5 (0.75–3); Denmark, Germany and China 1 (0.5–2), a labelled judgment.
- **ACE 2016 hens and broilers** read the shared SADs figures (decision 3): a cage-free hen-year 17.49 SADs (ACE 2016:
  its proportional improvement 0.105 × 28.9 = 3.03), a broiler under better standards 0.64 in 2025 SADs (ACE 2016:
  0.075 × 7/52 × 28.9 = 0.29), the broilers in a `ced_chicken_2025` pair. The ACE 2016 models are split by species
  (decision 5's condition), so they rank; HSUS's is now the highest animal figure on the site.
- **ACE's Recommended Charity Fund weights** were added here for the animal leg of the across-causes moved-money
  value (2.8); with that mix unused they were removed on 2026-11-02.
- **Also**: the cage-to-aviary hen figure's high end is now 28.94 (a caged hen's whole year), so the 17.49 best guess
  is the geometric middle of its range; the shrimp-stunning best guess stays at the bottom of its range, labelled as
  our judgment; stand-in species weights and the welfare-point bridge are labelled as judgments on every row that
  uses them.

Climate rows now read it (`pv_annuity_due(1, $discount_rate, @reform_speedup.climate_policy)`, the evaluator's years in
`published`, the wait being the model's `years_until_avoided`). Global health: GiveWell's Centre for Pesticide
Suicide Prevention `number_of_years_brought_forward` and Vital Strategies' years-forward rows read it (wave of
2026-10-31).

**Past average, every cause (late October 2026).** The shared `@meta.marginal_vs_past_average` (since November 2026 the slider `$marginal_vs_past_average`, 2.10; judgment, 50%,
18–100%) applies to every model whose cost-effectiveness is an organisation's past spending divided by the wins
that spending achieved: campaigns, policies, corporate commitments, research. That is ACE's 2024/2025
estimates for Animal Welfare Observatory, Aquatic Life Institute, ÇHKD, The Humane League, Sinergia Animal,
Sociedade Vegetariana Brasileira and Wild Animal Initiative, and SoGive's Breast Cancer Now (UK research spending
1970–2009 over the healthy years it is credited with). Each takes the factor in an `ours` row
`marginal_vs_past_average` (`published` 1), so evaluator views are unchanged; each falls by half at the
defaults. Unit-cost delivery (nets, treatments, stunners installed, trees, chef training, people reached:
Dansk Vegetarisk Forening, Shrimp Welfare Project, Good Food Fund) and forward-looking estimates (GiveWell,
Ambitious Impact, HLI, ACE 2016's projections) don't take it.

Before → after (healthy years per $1,000, our view at the defaults; evaluator views unchanged except Wild Animal
Initiative, whose bridge is ours in both):

| Model | Before → after | Main reasons |
|---|---|---|
| HSUS Farm Animal Protection Campaign (ACE 2016) | 213 → 746 | shared hen-year SADs (×5.8), broilers 0.64; years 3.87 → 5; fulfilment 0.92, wait 6 years; production response on meals |
| Albert Schweitzer Foundation (ACE 2016) | 48.6 → 150 | the same; wait 4 years |
| Sinergia Animal | 675 → 379 | cage-free years 15 → 5 and a 4-year wait; pigs 1–22 years → 5 from each deadline; fulfilment 0.53 → 0.92; production response |
| The Humane League (ACE) | 126 → 122 | years brought forward 3–15 → 5; fulfilment per shared figures |
| Animal Welfare Observatory | 22.5 → 26.3 | the same |
| Sociedade Vegetariana Brasileira | 32.9 → 23.5 | years 5.5 → 5; production response |
| Çiftlik Hayvanlarını Koruma Derneği | 42.5 → 17.3 | years 20.5 → 5, a 4-year wait; fulfilment 0.63 → 0.92 |
| Animal Policy International (AIM) | 55.3 → 13.2 | 35 years → 5 |
| Vegan Outreach (ACE 2016) | 9.41 → 10.7 | production response 0.76 × US meal 1.5 |
| Aquatic Life Institute | 3.83 → 1.88 | 15 years from 2023 → 5 from the stunning date |
| Dansk Vegetarisk Forening | 2.09 → 0.87 | years 10 → 5; production response |
| ProVeg Deutschland (ACE 2016) | 1.13 → 0.89 | production response; years 3.87 → 5 |
| Good Food Fund | 0.478 → 0.363 | production response |
| Wild Animal Initiative | 0.0204 → 0.0172 | the ten years sooner discounted |
| CEARCH (reads ACE's charities live) | 99.4 → 84.0 | its animal destinations moved |


### 2.10 The next dollar vs a past average: a slider, and every model says what its dollar is (November 2026)

The shared figure for how much the next dollar does compared with an organisation's past average was a fixed fact
(`@meta.marginal_vs_past_average`). It is now a slider under Your values → How impact is counted, "How much the next
dollar does compared with the average dollar so far" (`$marginal_vs_past_average`, judgment, 50%, 18–100%), and the
fact is gone. Every model that read the fact reads the slider in the same `ours` row, the evaluator's 1 in
`published`, so evaluator views are unchanged.

**The rule.** Every charity model declares `estimate_basis` (variants inherit it):

- **`past_average`**: the result is an organisation's (or a field's) past spending divided by everything that
  spending achieved, where the achievements are not items more money buys again at a known price: won pledges,
  laws and rules, research results, money moved, a fixed service's lives saved. It reads the slider on the path to
  its output.
- **`marginal`**: the evaluator estimates the next grant, the next dollar or planned work: GiveWell's grant and
  programme sheets (with their funging, leverage and funding-bar logic), Ambitious Impact's idea reports,
  the Happier Lives Institute's predictive and expansion estimates, ACE's 2016 projections, SoGive's copies of
  GiveWell's deworming model. It does not read the slider: diminishing returns are already in it.
- **`unit_cost`**: a price per item delivered (a net, a treatment, a course, a pupil, a tree, a stunner, a
  sponsored child) times what an item achieves; more money buys more items at about that price. It does not
  read the slider.

Checked by INV-18: every `past_average` model reads the slider on the path to its output, halving it lowers our
headline, and the evaluator view keeps 1; no `marginal` or `unit_cost` model reads it, and none moves with it
except through another model it reads live (a meta charity's destinations, `#id`).

**Classification:**

| Basis | Count | Models |
|---|---|---|
| `past_average` | 11 | ACE: Animal Welfare Observatory, Aquatic Life Institute, Çiftlik Hayvanlarını Koruma Derneği, Sinergia Animal, Sociedade Vegetariana Brasileira, The Humane League, Wild Animal Initiative. SoGive: Breast Cancer Now, **Royal National Lifeboat Institution**, **Motor Neurone Disease Association** (research part), **Versus Arthritis** (research part) |
| `unit_cost` | 12 | ACE: Dansk Vegetarisk Forening, Good Food Fund, Shrimp Welfare Project. HLI: Friendship Bench, GiveDirectly, icddr,b, StrongMinds, Taimaka, Shamiri. SoGive: Compassion UK, StrongMinds (March 2024), Woodland Trust |
| `marginal` | 188 | GiveWell: all 156. Ambitious Impact: all 17. HLI: ACTRA, AMF, Fortify Health, Pallium India, World Spine Care, Pure Earth (both). ACE 2016: Albert Schweitzer Foundation, HSUS, ProVeg Deutschland, Vegan Outreach. SoGive: the four deworming copies of GiveWell's model |

New past averages found by the audit (bold above), which the fact had missed: SoGive's RNLI (2019 spending over
2019 lives saved: the stations and campaigns already cover the coasts, so the next dollar saves fewer) and the
research parts of SoGive's two upper bounds (MND Association's £100 per healthy year is what past biomedical
research achieved; Versus Arthritis is credited with a share of all arthritis research's yearly result). The upper
bounds take the slider only on research's share of their healthy years, inside the factor that already discounts
the research lag. Borderline, kept as `unit_cost`: Dansk Vegetarisk Forening (chefs trained, though the meals count
for years like a won reform) and Shrimp Welfare Project (stunners installed under producers' commitments).

Before → after (healthy years per $1,000, our view at the defaults; evaluator views unchanged): the 20 models that
read the fact, none (same 50%). Royal National Lifeboat Institution 0.058 → 0.029 (ranked); Motor Neurone Disease
Association 1.45 → 0.84 and Versus Arthritis 8.40 → 7.59 (upper bounds, not ranked).

**What others do (sources in the slider's explainer).** GiveWell estimates the next grant and sets a funding bar in
multiples of cash that moves with the money available; ACE separates past cost-effectiveness from room for more
funding, and Giving What We Can's evaluation found that ACE "does not currently measure marginal cost-effectiveness
to a sufficient extent". CEARCH's estimate for Giving What We Can splits a budget into deciles with impact falling
from 10 to 1 (the last 30% of funding gives 6/55 of the impact, about 36% of the average per dollar) and gets a
marginal multiplier of about 13× against a 30× average. Rethink Priorities' cross-cause funding model uses a power
law, cost-effectiveness falling a fixed share per doubling of a fund's budget (10% for GiveWell, 46% for a
catastrophic-risk fund); under a power law the next dollar is (1 − elasticity) of the average whatever the size,
85% and 11% here. Open Philanthropy's prior for its own programmes is roughly logarithmic returns, under which the
ratio is (1 − B₀/B) / ln(B/B₀) for an organisation that has grown from B₀ to B: 63% after growing e-fold, 39% after
tenfold, 21% after a hundredfold. No evaluator adjusts the ratio by an organisation's age or size: there is no
age- or size-based adjustment here either (an open proposal, section 5, item 11).

**Per charity (November 2026).** The blanket 50% is a placeholder; each charity estimated from a past
average gets its own figure in facts/next_dollar.json, read by its models' `marginal_vs_past_average` row in
place of the slider (`published` 1 keeps the evaluator view at 100%). It is a product of three factors, each
from the charity's own evidence, with a range:
- *room* (0.3-1.0): is money the constraint? A stated funding gap or an evaluator's room-for-more-funding
  finding, reserves in months of spending, revenue against spending over recent years.
- *use* (0.4-1.0): what the next dollar buys against the average: the same proven work at the same cost, or
  harder ground (new countries, campaign targets that resisted, the easy wins already won).
- *run* (0.8-1.1): how well the organisation is run: an evaluator's assessment of its health and leadership,
  turnover, its record against its own targets. How well a charity is run is counted here, not separately.
Missing evidence gives the neutral factor (room 0.7, use 0.7, run 1.0) with a wide range. Room for more
funding moves within months, so each figure is dated (`source.retrieved`) and a model whose figure is over a
year old carries a caveat. Trial: The Humane League 51% (30-80%), Wild Animal Initiative 32% (15-60%: two
years of reserves), British Heart Foundation 39% (20-70%: reserves well above its own requirement). The other
past averages followed the same day (November 2026: 16 charities, 31-56% except St Jude 21% and The Nature
Conservancy 24%, both holding years of spending in reserve), and the slider was retired (15 November 2026): every past average reads its
charity's figure, and templates read `@next_dollar.no_evidence`, the neutral factors above (49%, 20–90%).

**One figure per average (4 December 2026).** A next-dollar figure compares the next dollar with one
average. When a charity's models start from different averages, and the "use" reason (what the next dollar
buys) is already inside one model's scope, that model reads its own figure, with room and run unchanged and
only the part of "use" its average doesn't already hold. ACE's estimate of The Humane League covers only
its accountability work on pledges not yet kept, which is the harder rest the charity-wide 51% cuts for, so
it reads `@next_dollar.the_humane_league_ace_accountability` (0.85 × 0.85 × 1.0 = 72%, 45–95%; only the
newer regions stay in "use"); our builds of its whole programme keep 51%. The Humane League (ACE) 0.057 →
0.080. A new figure's note names the model and the average it is for.

### 2.11 Old estimates count less: a slider for an estimate's age (November 2026)

The rankings use each evaluator's newest model of a charity however old it is (src/engine/ranking.ts). HSUS's
newest is ACE's 2016 review, which made it the top animal charity although HSUS isn't among ACE's current
recommended charities. Owner decision 2026-11-02: an old estimate gets a discount the reader sets, like the
discount rate for future good.

**The slider.** Your values → Timing, "Each year since an estimate was made, it counts less by"
(`$estimate_age_discount`, judgment, **5% a year, range 0–15%**). A model's result is divided by
`(1 + $estimate_age_discount) ^ age`, written like `$discount_rate`, where `age` is the years from the model's
`source.published` to `common.estimate_age_as_of` in assumptions/default.json (2026-11-02). That date is part
of the data, bumped when the site's data is refreshed, never the build's clock, so a result is the same whenever
and wherever it is computed (server, browser, CI). A date given as a year or a month alone counts from its middle
(1 July; the 15th); a date after the as-of date is age 0. Every model with an output has a date (all 348 did
already: 331 full dates, 11 months, 6 years); scripts/check.ts fails on a model without one, and buildLibrary on
one it can't read. Ours only: the evaluator view never applies it.

**One place.** `modelConversion(lib, m, view)` (src/engine/model.ts) is the unit's conversion
(`headlineConversion`) divided, in our view, by the age divisor (`ageDivisorNode`). Everything reads it:
`headline` (the rankings, charity figures, sensitivity's swings, the joint range), `bottomLine(...).common`
(what `#id` and `#owner:charity` read, so a meta charity's live destinations), `usedAssumptions` (the slider is
a lever of every dated model), uncertainty (the slider is a driver through the conversion), the tree
(`headlineExprOf`: its root ends in "÷ For the estimate's age", whose parts are 1 + the slider and "Years since
the estimate was made"), the bulk stand-ins (scripts/summaries.ts keeps `source`, so the browser ages them the
same) and history (below).

- **Meta charities**: each destination read live is discounted by its own age (its common result already is),
  and the meta model's own estimate by its own age on top. In the evaluator view neither applies: it reads its
  destinations at the reader's values with the slider at 0 (`readerValues`), however deep.
- **History** pages rebuild each past commit's library with that commit's assumptions. A commit from before the
  slider gets today's slider and as-of date (src/lib/history.ts `withAgeDiscount`): an estimate's age is how old
  it is now, so the line runs on into the page's headline instead of jumping at this commit.

**The default, from the site's data where it can.** Successive estimates of the same charity and programme by
the same evaluator, one per date, at least three months apart (programmes as `charities/*.json` declares them;
side sheets excluded), compared in the evaluator's own view:

| | GiveWell | HLI | ACE, SoGive, AIM |
|---|---|---|---|
| pairs | 41 (AMF, Evidence Action, Malaria Consortium, New Incentives, Helen Keller, …) | 1 (Pure Earth) | none: one estimate per charity on the site |
| median gap | 1.2 years | 0.6 | |
| median absolute change | 0.51 in ln (×1.67 or ×0.60) | 0.03 | |
| direction | 39% down; mean +0.08 in ln per revision, pooled +5.5% a year (our view −1.2%) | down | |

Revisions are large and not directional: GiveWell's estimates of a programme move by about two-thirds up or 40%
down per revision, and on average rise slightly. Noise without drift lowers how much an old estimate tells you
but not its expected value, so the revisions alone support 0%. What they can't see is selection: they only
cover estimates that were renewed. Evaluators re-check what they recommend every year or two (GiveWell revises
its top charities' models several times a year: the site has AMF models from 5 dates since 2023 and Malaria Consortium models from 7;
ACE moved its recommended charities to a two-year re-evaluation cycle in 2022; Founders Pledge says it
re-evaluates comprehensively about every two years) and some recommendations are withdrawn rather than renewed
(HSUS, ACE's other 2016 reviews). An estimate older than its evaluator's cycle is one the evaluator has not
re-affirmed. The data are too thin to measure that, so **the default is a labelled judgment**: 5% a year, so an
estimate inside its evaluator's two-year cycle loses under 10% (2 years: 0.91), and a ten-year-old one 40%
(0.61), less than one typical revision moves an estimate. 0% is the low end (what revisions support), 15% the
high (a ten-year-old estimate at a quarter, 0.25). The slider's explainer says the same.

Checked by INV-2a (headline = native × conversion × (1 + d)^−age; bottomLine's common result = headline ×
$uov_per_daly / 1000) and INV-19 (every model with a result in common units has a date; with the destinations it
reads live held, its headline at the default, 10% and 15% is its headline at 0 times exactly (1 + d)^−age; its
evaluator view, destinations included, never moves); src/engine/estimate-age.test.ts tests both on small
models, the tree, sensitivity and uncertainty.

**Before → after** (primary evaluator's figure, healthy years per $1,000, our view at the defaults): the median
ranked charity's primary estimate is 2.3 years old and its figure falls 11%. HSUS (ACE 2016) 637 → 391, Sinergia
Animal 166 → 153, Albert Schweitzer Foundation (ACE 2016) 130 → 80.0, CEARCH (AIM 2021) 114 → 87.1, SickKids
(GiveWell 2026) 70.2 → 67.8, Better Season Project (AIM 2025) 64.1 → 60.0, The Humane League (ACE) 51.1 → 48.7.

Animal welfare: the same top four; Vegan Outreach (ACE 2016) 10.7 → 6.59 falls from 9th to 10th behind Shrimp
Welfare Project; Animal Policy International (AIM 2022) from 6th to 8th. Global health: Helen Keller and Malaria
Consortium (GiveWell, September 2026) move up into the top 10. Biggest moves overall: Results for
Development (GiveWell 2019) 29th → 42nd, Vegan Outreach 68th → 78th, Better Futures Guide 26th → 34th, Pure Earth (GiveWell
2021) 27th → 32nd; recent GiveWell sheets rise (AMF 37th → 28th, New Incentives 28th → 23rd). HSUS stays first
across the slider's range (at 15%: 157 against Sinergia's 132); it drops below Sinergia only above about 17.5%
a year. The slider alone doesn't settle HSUS: whether ACE's 2016 projection should rank at all is a separate
question, left to the owner.

### 2.12 Missing outcome data: built from the literature, always discounted (November 2026)

Owner decisions 2026-11-03 and 2026-11-04: every programme of every charity is modelled; there is no
partial coverage and no "no comparable measure". A programme with thin or no outcome data is **not**
valued at other models' result (the proxy rows `proxy_peer_result = median(#a, #b, #c)` of the first
version are retired): its family's chain is built from the research literature on that kind of work
(meta-analyses and trials of the intervention: effect per person or per dollar, persistence), with the
charity's own spending and whatever reach it reports, and wide ranges. Other site models may appear only
as a cross-check named in the explainer, never as the value.

Missing data is always discounted, thin data included, one way: by one shared slider,

- `$missing_data_discount`, "How much we count a programme whose results aren't measured" (accounting;
  default 50%, range 10%–100%, our judgment): an outcome resting on the literature or on judgment
  rather than on the charity's own data is probably not the typical one (programmes that measure their
  results tend to be the ones that work), and carries none of the programme's own detail.

**Measured or thin.** A branch's outcome is *measured* when the charity's own count of who got the
intervention (its reports, monitoring, a tracker) meets an effect with a credible counterfactual: its own
controlled evaluation, or trials of the same intervention delivered the same way (doses delivered and an
RCT's effect: measured). It is *thin* when its reach is a judgment (spending over an assumed cost per
person, no count of its own), its effect is a judgment, or the effect comes from research on other
delivery than the charity's; always for a programme with no outcome data. Money moved is measured
dollars valued at the destinations' live results (2.8) and takes no step.

**Rows.** Every build-cea skeleton has the canonical row `missing_data_adj` in `adjustments`, a factor
of `total_adj`; a model with several branches (build-cea Convention 4) has one per branch,
`<branch>_missing_data_adj` in that branch's adjustments (the policy skeleton's career changes:
`careers_missing_data_adj`), the canonical row then their outcome-weighted average for reading only.
Each marker is exactly `$missing_data_discount` (thin) or `1` (measured, the measurement named in its
explainer); nothing else. The lint (src/engine/lint.ts) makes the marker required, keeps it on the path
to the result, refuses any other formula and a 1 without a reason, flags a 1 whose branch's reach or
effect rests on judgment inputs alone (no sourced input, no shared fact), and flags any `proxy_*` row or
a value taken from a median of other models (`median(#…)`); models published before 2026-11-04 get
these as medium until rebuilt (`MISSING_DATA_RULE_DATE`). src/engine/templates.test.ts checks every
skeleton's result moves with the slider. The auditor (audit-cea) checks the cases the lint can't see: a
thin branch at 1 under sourced-looking inputs, and a branch reading a peer model's result as its value.

**One rule for every model, imported ones too (owner, 2026-11-04).** Until now only our own builds took
the slider, which penalised them against imports whose results are no better measured. In our view (never
the evaluator view) every comparable model's result is now *measured share + thin share × the slider*, by
the same definition of measured and thin. Built like the age and distance factors:

- **The field.** Every imported model has `missing_data: { thin_share, note }` (variants inherit it): the
  share of its result that is thin and why. `missingDataNode` (src/engine/model.ts) is
  `1 − thin_share × (1 − $missing_data_discount)` (the slider itself for a wholly thin model), exactly 1 at
  a slider of 1; `modelConversion` multiplies it in after the age divisor and the distance weight, so the
  headline, `bottomLine(...).common`, the rankings, sensitivity, uncertainty, `usedAssumptions` and the
  tree ("× For the part of the result that isn't measured", whose part is the thin share) read the same
  number, and every model page has a line ("Not measured for this charity (all of the result): × 0.50 at
  your settings"). charityevals' own models have no field (their factor is 1): their branches'
  `missing_data_adj` rows carry the step, so it never counts twice. History pages give a past commit's
  imports today's classification and slider (src/lib/history.ts), so their lines don't jump here.
- **Models read live, as for distance.** A charity that moves money ("destinations") reads each
  destination with its own step (the good is the destination's, as well measured as it is) and is itself
  measured (counted dollars); a stand-in is read at a slider of 1 (`refValues`) and the reading model's
  own classification applies once. The evaluator view reads every model at 1 (`readerValues`). A model
  with beneficiaries of its own reads money it grants or moves (and that money's counterfactual) as a
  destination by naming the reference in `destination_reads`: its figure on the rankings, step included
  (Ploughshares' four grantees, Sentinel Bio's, the moved-money rows of the advocacy builds; the lint
  refuses a moved-money row or `#owner:charity` on the path read as a stand-in). Ploughshares 24.2 →
  23.6, Sentinel Bio 4.66 → 4.58 (its own `live_missing_data_adj` dropped, which had also halved the advice
  a second time; the prior now reads its cause's members with their steps).
- **Classification** by scripts/missing-data.ts, a default per evaluator and programme with a reason per
  model (`--table` prints them): measured where the charity counts who got the intervention (or its cost per
  person comes from its own past delivery) and the effect is from a controlled evaluation of the charity
  or trials of the same intervention delivered the same way; thin where the reach is a projection for work
  not yet delivered, the effect a judgment or research on other delivery. GiveWell's top-charity and
  established-programme sheets (nets, chemoprevention, vitamin A, New Incentives after its trial,
  GiveDirectly, deworming, chlorination) are measured; malnutrition treatment is thin, as in our own builds
  (no trial measures it against none: the deaths averted rest on case series); its value-of-information,
  threshold, pilot and new-partner grant sheets thin; ACE's campaign and policy estimates, Ambitious
  Impact's idea-stage ones and research funding thin; HLI and SoGive by model (an own RCT of the charity's
  programme, as for Friendship Bench and Shamiri: measured).
- **The evaluator's evidence adjustments stay** (internal and external validity, replicability, a
  non-randomised design): they ask how well the trials transfer, which our builds ask in `evidence_adj`. A
  generic haircut for weak or missing evidence asks this step's question, so in our view it reads 1, the
  evaluator's figure in `published` ("changed for consistency"): GiveWell's 25% "overall skeptical
  adjustment" on Evidence Action's own coverage guess in its two iron and folic acid sheets, its 20%
  skeptical adjustment on Nutrition International's projected rice-fortification coverage.
- **Our builds too (4 December 2026).** The same holds for `evidence_adj` in our own builds: it asks how
  well a study's effect holds here (internal and external validity: self-report, small or single trials,
  publication bias, ex-ante projections, carrying an effect to other people or delivery). Where no study
  measures the effect (a reasoned guess, a judged count, "no trial", "no evaluation"), it is 1: that the
  result rests on judgment is this step's question, and the judgments carry the doubt in their ranges.
  A double-counting audit found 58 rows in 22 builds that cut thinness both ways; they now read 1, or keep
  only the named validity part (Danish Refugee Council's and Jesuit Refugee Service's protection, the
  relief branches' harvests and markets). An evidence row that names both says which part is its own
  ("that it isn't measured is the missing-data step; this row is about …"). The lint flags an evidence
  adjustment below 1 on a thin branch whose only reason is that nothing measures the effect
  (`evidence-twice`, medium, src/engine/lint.ts).

Checked by INV-21 (every comparable model is classified: our builds by their markers and no field, imports
by `missing_data` with a reason and no row reading the slider; at 1 an import's factor is exactly 1 and an
own build's headline is its headline with every marker at 1; with live reads held an import's headline at
the default and 10% is its headline at 1 × (1 − s(1 − d)); the evaluator view never moves) and
src/engine/missing-data.test.ts (the factor, stand-ins and destinations, our builds, sensitivity,
uncertainty, the tree).

**Effect** (primary evaluator's figure per charity at the default 50%, against imports undiscounted and our
builds as they were): thin imports halve, so measured programmes rise past them. Top 10 after: HSUS (ACE
2016) 391 → 195, Sinergia 153 → 76.6, CEARCH (AIM) 87.1 → 43.5, Helen Keller 41.0 (12th → 5th), Jhpiego 40.0 (13th → 6th),
Albert Schweitzer Foundation 80.0 → 40.0, Malaria Consortium 39.4 (14th → 8th), SickKids (a GiveWell trial
sheet, thin) 67.8 → 33.9, Development Media International 33.8 (16th → 10th). Biggest moves: Better Futures
Guide 34th → 65th (21.0 → 5.43: thin itself and through its thin destinations), IRD Global 60th → 33rd, Nutrition International 70th → 44th, Precision Development 71st → 46th,
Unlimit Health 72nd → 48th, END Fund 73rd → 51st, GiveDirectly 85th → 70th, Sightsavers 31st → 20th, AMF 27th → 19th, Helen Keller 12th → 5th. Our
own builds (all thin or nearly) keep their figures and climb two to six places (Doctors Without Borders,
whose malaria, HIV, TB and hepatitis C branches are now measured, 0.501 → 0.668 and 104th → 98th).

### 2.13 Lives near and far: the reader's distance weight (November 2026)

Owner decision 2026-11-04: the reader can weigh lives, people's and animals', by how far they are from
them. Your values → Lives near and far:

- "Where you live" (`$home_country`, a dropdown, not a slider: the assumption schema's `control: "country"`):
  an ISO 3166 numeric code, **0 = not set**, which means no distance weighting at all. Stored as a number, it
  travels through the overrides, the URL (`?values=home_country:840`) and localStorage like any other value.
- "Each step further from you, a life counts less by" (`$distance_discount`, judgment, **default 0%**, range
  0–90%). Steps: your country (weight 1), the rest of your world region (× (1 − d)), the rest of the world
  (× (1 − d)²). Regions are the UN M49 sub-regions, Africa and Latin America split into their M49 intermediate
  regions (Northern America, Western Europe, Eastern Africa, South America …): facts/countries.json, with each
  country's alpha-3 and numeric code, name, region and 2024 population (World Bank; UN World Population
  Prospects 2024 where the World Bank has none).

**Where each model's beneficiaries are.** Every model with a result in common units has `beneficiaries`:
shares by ISO alpha-3 code summing to 1 (`{"KEN": 1}`, `{"USA": 0.5, "CAN": 0.25, "KEN": 0.25}`), with a
`"world"` share for a part spread by world population (`{"world": 0.94, "GBR": 0.06}`); `"world"` alone for a
benefit spread so (climate, research with global reach); or `"destinations"` for a charity whose good is the
money it moves. Animals count where the animals are. `beneficiaries_note` says where the field came from.
scripts/beneficiary-countries.ts fills it from what the models already carry, in this order: our own builds'
stated countries and their branches' shares of the result; climate and global research → world; a variant's
location; the family's shown location ("this page shows Togo"); the charity record's location entries; the
model's name; the location columns the evaluator's sheet reads (row labels "(Burkina Faso)"); country facts
read on the path; the summary; the sheet's notes; and only where nothing says, the charity's main country of
operation (a judgment; the script lists them). Several places from one source share equally; a variant that
names no other place inherits. A charity's figure over its programmes and locations needs nothing more: each
model's headline carries its own weight, so the combination follows from its parts.

**The weight, in one place.** `distanceNode` (src/engine/model.ts) is

    if($home_country = 0, 1, (1 − d)² + d × s + d × (1 − d) × S)

where s is the beneficiaries' share in the reader's country and S their share in the reader's region (the
country included; `region_of`, `population_share` and `region_population_share` in the formula language read
facts/countries.json). That is Σ share × (1 − d)^steps, written so it is exactly 1 with no country or at d = 0.
`modelConversion` multiplies the conversion (and age divisor) by it, so the headline, `bottomLine(...).common`,
the rankings, sensitivity, uncertainty, `usedAssumptions` and the tree ("× For where the lives it helps are",
whose parts name the shares in your country and region) all read the same number. The evaluator view never
applies it (`distanceNode` is undefined there, and `readerValues` reads other models with d = 0).

**Models read live (`#id`): one weight, never two.** A model reads another for one of two reasons, and the
rule follows:
- **A charity that moves money** (`"destinations"`: The Life You Can Save, Better Futures Guide, CEARCH): its
  good is each destination's, done where the destination works. It reads each destination with its weight
  (and the counterfactual, `prior_dollar_value = #givedirectly`, with GiveDirectly's), and has no weight of
  its own.
- **A stand-in** (every other `#id`: `proxy_peer_result`, 2.12, a US charity's unmeasured programme valued at
  GiveDirectly's result per dollar): the other model only supplies a value per dollar for this model's own
  work, whose beneficiaries are this model's. It reads the stand-in without its weight (`refValues`: d = 0),
  and its own weight applies once, to the whole.
- **A grant from a model with beneficiaries of its own** (`destination_reads`, 2.12): read at the grantee's
  figure with its missing-data step, age and risk but without its weight; the reader's own applies once.

Checked by INV-20 (every model with a result in common units has beneficiaries with known codes summing to 1,
or "world", or "destinations" only where it reads models live; with no home, or a home at d = 0, every
headline is exactly unchanged; at 50% with four homes and live reads held, the headline is the unweighted one
times the weight worked out country by country; the evaluator view never moves). src/engine/distance.test.ts
tests the weight, both kinds of live read, the evaluator view, sensitivity, uncertainty and the tree.

**Effect** (our view): at the defaults, none. Home United States at 50% a step: a US charity (United Way,
Habitat for Humanity, the American Red Cross) keeps its figure and every African programme takes a quarter,
so a US charity rises about 4× against AMF.

### 2.14 Consumption baselines and survivors' remaining life: one rule each (November 2026)

Owner decisions 2026-11-04, applied mechanically by script with the lint and invariants as the check (no
new audit rounds):

- **Consumption baselines** are the survey consumption of the people served wherever a survey exists: in
  the US the Consumer Expenditure Survey per person (`@united_states.ce_expenditure_per_person_2024`,
  $32,723, whose income-fifth ratios already scale it to the clients), in poor countries the World Bank's
  household-survey means (`@survey_consumption.*`). Where only national-accounts consumption exists, it is
  multiplied by the country's shared survey-to-national-accounts ratio (`@survey_consumption.survey_to_na_<iso3>`:
  the World Bank's survey mean over household final consumption per person in the same 2021 PPP dollars,
  ±15%; United Kingdom 0.84, Brazil 0.81, Mozambique 0.82, Ukraine 0.62, Bangladesh 0.52, and the median
  0.68 (0.52–0.82) for a country with no survey, Lebanon and Myanmar). A shared conversion, never thin data:
  it doesn't take `$missing_data_discount`. Templates (domestic-services, cash-income, humanitarian-relief)
  and our models: the American Red Cross (disaster relief: 0.00261 → 0.00454 years per $1,000, ×1.74),
  Habitat for Humanity US (×1.75), the Salvation Army US (×1.54), United Way (×1.16), and the drafts (St.
  Jude ×1.01, Habitat's awareness ×3.4: ×1.30 from its US branch and ×2.6 more once its verification round found the 13 Home Equals baselines still adding a share of the gap to the national accounts (the share, gap_top_share, is gone);
  the Red Cross's and Salvation Army's international work, whose shares were re-expressed on the survey
  scale, ×1.00). Amended 15 Nov 2026 (owner): one consumption scale for public money. Taxpayers, and
  everyone else once valued at "everyone's" consumption, go on the same survey scale as the recipients
  (the US Consumer Expenditure Survey; elsewhere the survey mean or national accounts × `survey_to_na_<iso3>`),
  real income differences staying as the payer multiples; the 1.8× US gap between the sources had counted as a
  false gain. Years per $1,000: Rewiring America 0.0278 → 0.0120, Wounded Warrior Project 0.0133 → 0.0064
  (both verified), Economic Security Project 0.0867 → 0.0689, Feeding America 0.0183 → 0.0169 and its advocacy
  0.104 → 0.087, Innocence Project 0.00060 → 0.00049, Macmillan 0.00211 → 0.00167, Prison Policy Initiative
  0.0603 → 0.0540, UCS climate 0.00180 → 0.00151 and food 0.00025 → 0.00045, EDF 0.00207 → 0.00199, Project
  Drawdown 0.00517 → 0.00490, Fair Tax Foundation 0.0562 → 0.0687, Tax Justice Network 1.25 → 1.29, Make-A-Wish
  0.00129 → 0.00156, the Bail Project 0.0125 → 0.0135 and its advocacy 0.00283 → 0.00305, Save the Children's
  advocacy 0.417 → 0.413, the Federation of American Scientists, Council on Strategic Risks and UCS
  catastrophic-risk models ×1.00. Habitat for Humanity's awareness model 0.0076 → −0.0010 (its Home Equals
  taxpayers on the survey scale too; a net harm, 2.22).
- **Survivors' remaining life.** A death averted is valued at its age band; where studies show survivors
  live shorter than their age group, × the condition's shared remaining-life ratio (facts/survival.json),
  elsewhere nothing: out-of-hospital cardiac arrest 0.8 (0.65–0.95; 84% relative ten-year survival),
  acute bleeding saved by transfusion 0.65 and transfusion-dependent patients 0.4 (Kamper-Jørgensen et al.
  2008), childhood cancer 0.86 (0.75–0.92; Yeh et al. 2020, 14% shorter life for 1990s diagnoses). Read
  by the Red Cross's blood and CPR branches (which had the same figures as their own judgments: no
  change), the British Heart Foundation's CPR and defibrillator branches (×0.98 for the model), St. Jude's
  care, global and graduate branches (draft ×0.86) and its cancer research branch (×0.91).

One model moved by more than 2×: Habitat's awareness and advocacy model (0.0021 → 0.0071 years per $1,000), above. The five models held back or changed after their last audit (the Red Cross's measles and international relief, St. Jude's patient care, Habitat's awareness, the Salvation Army's overseas work) then had a verification round of only those changes (build-cea step 4); all passed (two after one more fix and round) and are published.

### 2.15 Estimates over 5 years old leave the rankings (November 2026)

ACE told us by email it hasn't reviewed HSUS, the Albert Schweitzer Foundation, Vegan Outreach
or ProVeg Deutschland in many years, and suggested dropping them. The 5%-a-year discount (2.11) still
counted their 2016 estimates at 61%. Owner decision 2026-11-09: a toggle under Your values → Evidence,
"Leave out estimates over 5 years old" (`$ignore_old_estimates`), **on by default**, with the cutoff in
the data (`common.old_estimate_years`, 5).

**What it does.** With the toggle on, a model whose estimate is older than the cutoff (`estimateAge`, the
same age as 2.11) doesn't count on the rankings (`tooOld`, src/engine/model.ts). An evaluator with none
of its programmes' models left drops off the charity's line, and a charity with no evaluator left
leaves the rankings (src/lib/use-results.ts `computeResults`). A model's own result doesn't change, and nor does
anything that reads it live (`#id`, `#owner:charity`): a meta charity's destinations keep their value. A
cause's figure (`#cause:x`) is the rankings' and leaves them out (2.8). A
charity's own pages show every programme, old ones included (`pageEvaluator`). The age discount still applies to what's left, and to everything when the toggle is off.

**Effect at the defaults (as of 2026-11-02).** Of 123 ranked charities, 23 leave the rankings: ACE 2016
(HSUS, Albert Schweitzer Foundation, ProVeg Deutschland, Vegan Outreach); SoGive (Breast Cancer Now,
Compassion UK, RNLI, Woodland Trust); Ambitious Impact's CEARCH and Kaya Guides; GiveWell's 2018 Results for
Development sheet; and evaluator models since removed. Some lose one old model and stay ranked by their
others: ALIMA and Pure Earth (a GiveWell sheet).

### 2.16 Side effects: rows in the model, one weight (November 2026)

Owner decision 2026-11-10: side effects (good or harm beyond a programme's main chain: spillovers to
other people, effects on other outcomes, displacement, system effects) are estimated as rows like any
other, and one slider, "Side effects count … %" (`$side_effect_weight`, default 100%), says how much they
count. No unvalued lists.

**How.** A row marked `side_effect` (`added`: an amount or share added to the result; `factor`: a
multiplier) is read through the weight by every row that reads it: `$side_effect_weight × row`, or
`1 + $side_effect_weight × (row − 1)` (src/engine/model.ts `withRowWeights`). The row keeps its
own value, so an evaluator's sheet still reproduces, and the evaluator view counts it in full. A side
effect computed from another is an error (it would be weighted twice).

**What is marked** (by scripts at first, then by import-cea and build-cea): GiveWell's and SoGive's
supplemental intervention-level items (morbidity, developmental and treatment-cost effects, drug
resistance, herd immunity...), never their grantee-level adjustments (delivery risk) nor corrections
(exchange rates, inflation, subnational, trial conditions) nor credit (funging and leverage stay on
`$resource_shares`); spillovers to non-recipients, neighbours, household members and older children;
our builds' unmodelled-benefit shares. Failure, no effect and backfire stay in the main chain.

**Greenhouse gases outside climate** (owner decision 2026-12-11, rule climate-side-effect): tonnes a model
whose cause isn't climate (diet change, cage-free, aid, housing) counts through its own tco2e bridge are a side
effect: a tagged row on the tonnes' path (the tonnes themselves where a model tagged them before, or
`climate_side_effect` = 1 on `tco2e_bridged`), and every `$side_effect_weight` the bridge reads reads 1 there
(src/engine/model.ts), so the whole climate part counts at the setting once. Where a tagged spillover share sits
upstream, its climate is weighted twice, as its health and habitat are. A climate programme read as the climate
average (`#cause:climate`) counts as climate models do. At 100% nothing moves; at 0% the 18 models tagged by the
rule ×0.04–0.69 (median ×0.27); a test checks every such bridge is 0 at 0%.

**Effect** (November 2026). At 100% nothing moves. At 0%, 185 of 365 models move, median ×0.73.

### 2.17 Programmes from the accounts; every way of having impact in the model (November 2026)

**Lines.** A charity's programmes are `lines` in charities/<id>.json, its accounts' finest published split
(a line may group several accounts lines that one model covers as branches; its `source` says so),
each with its money (`dollars`) and the models of it (`models`, a pattern over model ids); a line may have
no model yet. `spending.programme` is the accounts' programme expenses, less consolidated sponsored or
incubated projects (their own money, not the charity's). The rankings combine a charity's
modelled lines by their money, as `programs` did (src/engine/ranking.ts); `coverage` is the money of the
modelled lines over programme spending, per evaluator: what each one's models leave out.
Every line gets a full model (owner decision 2026-11-10: no sampling, no short stand-ins). Figures stay
independent (owner, 2026-11-12): an evaluator's figure is only its own models, never filled in with
another's; charityevals' own model of a charity covers every line itself.

**Coverage: model scope against the line** (owner, 2026-12-14). A model counts for the whole of the line it
matches only if its scope (grant, country, project, years) is that line. Every ranked import says so in
`covers` (npm run check): `share` 1 with why it is the whole line; a share below 1 for one project inside a
line the accounts don't split, from the project's published money a year over the line's (a grant counted
as one year's money where its period isn't published, "at most"); no share where the part's money isn't
published, which always carries the caveat. An earlier period, or the same work with related entities, is
not a smaller scope (share 1). A model that divides the whole budget by the good of some of the work only
(GFI's and Sunrise's in Giving Green's) covers the share of the budget that work takes: `covers.share` that
share, and a row `modelled_work_share` in our section divides its per-dollar result by it (owner, 2026-12-15). Our own models carry no `covers`: their `gaps` "left-out" with a share of
spending lower their coverage, except a gap naming a line no model matches (counted once, as that line).
Every charity with a ranked model has lines with dollars from its accounts. Exceptions: a company whose
buyers' money buys exactly the modelled output (`buys_output`: Climeworks, BURN, Tradewater) covers all a
purchase does; a charity that publishes no accounts (`coverage_unknown`, with why) carries the caveat with no
share. Programme spending is never the cost an evaluator's model is built on (npm run check refuses the
model's own sheet as its source): that makes coverage full by construction. Where one evaluator's models
cover under 90% of the charity (or an unknown part) and another's cover 90% or more, the charity's figure
leads with the latter (src/engine/ranking.ts `primaryModel`); a cause portfolio keeps the first evaluator
in owner order (2.8). The caveat shows on the rankings and on the charity's page.

**Spending no model covers** (owner, 2026-12-15). An evaluator's figure for a charity whose models cover
a share s below 1 counts the rest between the modelled programmes and the median charity M of the charity's
cause on the rankings (before this step, ideas left out): x + (1 − s)(1 − g)(M − x), g the reader's
`$unanalysed_like_modelled` (default 50%; Evidence-based 25%, since it trusts unmeasured results least).
Low and high move the same way. Full or unknown coverage (`buys_output`, `coverage_unknown`) is unchanged,
and so are cause portfolios (2.8) and the pages of a country's, an older report's or one programme's model;
the page of the model that is the evaluator's figure shows it blended (src/engine/figures.ts `unanalysedOf`).

**No theory of change** (owner, 2026-11-12): no separate field or diagram; every way we think a charity
has impact goes into its model as rows. A step an evaluator's sheet leaves out (what would have happened
anyway, the charity's share of the credit) gets a row in our section, ×1 with its reason or a value, the
evaluator's own figure in `published`; side effects as in 2.16.

### 2.18 Risk: how sure the counted figure is (November 2026)

One slider, "A 1-in-10 chance of 100 healthy years counts as … healthy years for sure" (`$long_shot_value`,
1–10, default 3). Each model's simulated result counts with every step up its sorted outcomes weighed by the
chance of reaching it raised to the power a = 2 − log10(setting) (risk-weighted expected utility, Buchak;
Rethink Priorities' DMREU in its cross-cause model): at 10, a = 1, the average, expected value, what GiveWell,
HLI, Coefficient Giving and longtermist funders say they maximise and what the value sets for evidence, big
bets, the future and AI use; at 1, a = 2, a chance p of a payoff counts p² of it. A long shot shrinks
smoothly, never to a cliff; harm counts more the lower the setting. The default, 3 (a ≈ 1.5, Rethink
Priorities' moderate risk aversion), is the setting whose ranking is closest to the best guesses' (November
2026: the same top 10, 28 of the top 30), so the animal set, which keeps ACE's best guess, sets nothing. The
simulation stores the result at a = 1, 1.1, …, 2 (`rw`, src/engine/montecarlo.ts `riskWeighted`), and the
factor is it over the distribution's middle (src/engine/model.ts `riskNode`, in the headline beside the age,
distance and missing-data factors; never in the evaluator view). Links from before with the average (1) read
as 10; a share is dropped. The rankings' plausible range is the same distribution's 5% to 95%.

**Ranges as their sources state them.** A range's `interval` is the share of the time the true value lies
inside it (default 0.9; GiveWell's 25th–75th percentiles 0.5), its `shape` how it spreads (log-normal by
default, normal for a range through zero, or as the source's tool states: ACE's Guesstimate cells).
The uncertainty engine reads every range at its interval.

**The simulation** (src/engine/montecarlo.ts, run by scripts/summaries.ts into generated/distributions.json,
seeded by model id): at the defaults, in our view, 1,000 draws of the inputs that carry 99.9% of the
model's variance, the reader's own value judgments (the sliders) held fixed. Each input is split at its
best guess, so an asymmetric range stays asymmetric. Inputs without a range take the default spread by
kind of source (judgment ×1.5, estimate ×1.3, data ×1.1), bounded by the kind of number the input states
(`domain`, INV-27; every input row and shared fact): a `share` (0–1) on its odds so it stays between 0 and 1;
a `percent` (0–100) the same; a `ratio` whose effect is its distance from 1 (a relative risk) with the spread
on that distance, so the effect keeps its sign; `positive` log-normal; `signed` scaled by its own size, a
negative percentage (an adjustment of −40%) never below −100%: a default changes a number's size, never its
sign. A published range is clipped to the kind. A draw that pushes a calculated share (a row stated `domain:
share`, as every `1 - x` between 0 and 1 is) outside 0–1 is drawn again; where
over three in four draws would be impossible, the defaults don't fit the model and the simulation counts
as unstable; calendar years never vary (a row or fact named a year, a whole number from 1950 to 2150 without
a published range, such a number named for a time, or a row in unit "Year": a sheet's timeline index). Stored per model: the result at 5%, 10%, …, 95% and its average, as
multiples of the best guess, and the share of draws at zero or below. The browser scales this shape with
the reader's values. Where the reader's values change a model's structure, not just its size, the shape
is approximate. On a model's page the simulation runs again at the reader's values and edits.

**Unstable simulations.** A simulation counts as broken only where most of what the default spreads would
draw is impossible (over three in four draws). A wide range is not broken: the wide-range caveat says so. A
result near zero, a net of large opposite effects whose simulated middle is more than 3× from the best guess
(Coalition for Rainforest Nations, Project Drawdown), keeps its simulated range in its own units: the reader's
values move it by the change in the best guess, and the risk setting doesn't move it, since multiples of a
best guess near zero mean nothing. Earlier causes, fixed for every model: calendar years drawn as uncertain; a
negative number added to 1 only where the row is a percentage; a share stated as certain stays so; a row
compared with a timeline year is never drawn; one series from one source shares one draw (`drawn_with`);
kinds of number read from the formulas' shapes, missing a percentage written 0 to 100 (Dansk Vegetarisk
Forening): every input now states its kind, checked against its value and every formula that takes 1 minus
it (scripts/domains.ts wrote the first ones); two figures of one series (labels the same but for a year)
that a formula divides or subtracts drawn together. None is
broken (November 2026). Where one is, it counts at its best guess, its range falls back to every input at its
end, and it carries a caveat.

**Single events.** A row that is the chance one event happens at all (a new charity succeeds, a law passes,
GiveWell funds the follow-on), not a share of many people or projects, is marked `single_event`, and the
simulation draws it as happens or doesn't: a 1-in-4 long shot is 0 in three draws of four and its payoff
(4× the best guess) in the fourth. Events that move together share a key (`{ with }`: with and without
the charity, one event under several funding bars, drawn so the likelier happens whenever the less likely
does); a model's scenarios split one draw (`{ one_of }`). A miss is drawn as a vanishing chance and a hit
as all but certain, so a cost per success (1/p) or scenarios given no failure (1/(1 − p)) stay numbers.
The risk factor divides by the middle of the same draws with each chance at its value (`middle`); the
unstable test reads those smooth draws too. **Rare events** (December 2026, rule rare-long-shots): a key whose least likely event has a chance under 2%
(`RARE`, src/engine/montecarlo.ts) is drawn by stratifying: half the draws fall where that event happens (below its chance in that draw, so
every draw where it happens is in the stratum),
each draw weighted back to its chance (weighted quantiles, average and risk weighting), on a random stream of
its own so the other draws stay as they were. Its stored simulation takes 100,000 draws (`RARE_STORED_DRAWS`;
10,000 when a page re-simulates after the reader's edits), so a 1-in-360 long shot is seen in about 50,000
of them, not about 3 of 1,000, and its long-tailed payoff and harm tail settle: at 10,000 draws with a tenth
in the stratum the page figure moved by a fifth from one seed to another. A rare
event's chance is read from each draw's own rows, so a range on it (or on the inputs its formula reads) enters
the simulation; so does every other event's (December 2026, rule events-drawn-chance: before it, an event whose chance is a formula, such as a new charity's `organisation_success` or a ballot measure's vote, was drawn at its best-guess chance while the rows dividing by that chance read its drawn value, so the two disagreed in each draw). Its anchor is the middle of the smooth draws with the rare events missed, over the best guess with
them missed (only the events under 2%: a likely event sharing their key, such as the success a long shot needs first, stays), so a positive long shot adds its weighted value to the headline and never lowers it (anchored on
the middle with it at its chance, a long shot whose payoff varies on its own lowered the headline: the best
guess and the middle both carried it). Where the rest is next to nothing (the long shot is all of the result)
the anchor is the middle as before. December 2026: two models carry one (Ambitious Impact's growth-policy
advocacy and Centre for Effective Aid Policy sheets, each a 1% chance of success); their best guesses are
unchanged and their page figures move with the better-sampled draws. `RISK_OFF` (−1) turns the factor off: a model read by another
(`#id`), the simulation's own runs and the waterfall's start. Not marked: yearly rates (a law passing
anyway each year, a chance per year), and shares across many grants or companies. November 2026: 343 rows in
30 models. Where a model is a ratio of expected good to expected cost
(Ambitious Impact's cost per successful charity), a draw's figure is that world's own good over its own
cost, so the simulated average can sit below the best guess. GiveWell's in-line chlorination marks each
state's chance the programme is still running at each stage, drawn together so a later stage never
outlives an earlier one; New Incentives' 2017 scenarios are one of four.
St Jude's education and training spending, a remainder of four large expense lines that a few percent on each
swung below zero, is one reported figure.

**Best guess, not average.** The ranking stays on the best guess where no single event is drawn. What
remains between best guess and simulated average elsewhere is the skew of the uncertain inputs, under
×1.14 for half the models and ×1.6 for nine in ten (catastrophic risk ×2.7 for the typical model). The
average is the reader's option, and the value sets whose camps maximise expected value take it.

### 2.19 Catastrophic risks: chances, sizes, a typical dollar's cut (November 2026)

The `catastrophic-risk` build-cea family (AI, pandemics, nuclear war; .claude/skills/build-cea/references/families/catastrophic-risk.md)
values a charity's work as a cut in the yearly chance of catastrophes of three sizes, each from shared figures in
facts/catastrophe.json. **Chances**: the Existential Risk Persuasion Tournament's medians by 2100 (Karger et al.
2023), spread evenly over 2022-2100; the domain experts' figure is the best guess and the superforecasters' the low
end, the rule the owner set for AI. Each area's extinction-level chance is a slider (Your values; owner, 15 November
2026): `$ai_catastrophe_chance` (5%, 0.01-50%; AI researchers' 2023 median, from November 2026; catastrophes it survives × `ai_catastrophe_vs_extinction`),
`$bio_catastrophe_chance` (1.01%) and `$nuclear_catastrophe_chance` (0.55%, both 0.01-3%; catastrophes the world
survives are `<area>_catastrophe_by_2100` less the slider, at least 0). **Sizes**: extinction-level (all
8.14 billion alive die and the future is lost); a catastrophe the world survives (over 10% die:
`<area>_catastrophe_death_share`, nuclear 45% after Xia et al.'s famine estimates, pandemics 15%, AI 25%); smaller
ones where a shared forecast exists (a COVID-scale pandemic, 2% a year). **The cut**: Rethink Priorities'
cross-cause model's typical small project per area, as a relative cut per $1 million (expected value, its
backfire step × 0.772 included), counted `@reform_speedup.catastrophic_policy` years (`other` for research and people) (2.9) in place of Rethink's 15-25 years of
backfire step × 0.772 included for pandemics and nuclear; AI without it since December 2026, each AI model
counting its own harms in healthy years: speedup from the capabilities investment its work is worth, safety-washing), counted `$win_years_counted` years (2.9) in place of Rethink's 15-25 years of
persistence, the wait discounted; the charity's own outputs enter through `evidence_adj`, a specific win through
the policy branch, people trained through their work-years at `cost_per_work_year`. **Value**: deaths by the
world's age split (`@death_ages.population_world_*`) at the one value of a death, losses beyond deaths a fact set
to 0 so it shows (`nondeath_losses_vs_deaths`); the future through `future_years_per_person`, the discounted years
of people not yet born per person of the long-run population (a stream rising over one lifetime,
`life_expectancy_now`, to `world_population_long_run`): about 8 at the default 4%, 960 at the 0.1% floor. The
earlier `world_population_long_run / $discount_rate` (conservation, 2026-11-03) also counted the remaining years
of people alive now, already valued as deaths; conservation reads the new row too (The Nature Conservancy's
future share is 0 at its best guess, so its headline is unchanged). Every branch is thin
(`$missing_data_discount`) and a `past_average` (`@next_dollar.<id>`). The cause `ai-safety`, which no model
used, is now `catastrophic-risk` ("Catastrophic risk"). First model: the Nuclear Threat Initiative, 21 years of
healthy life per $1,000 at the defaults (1.1-410).

One more chance is a slider in the same group since 8 December 2026 (issue #37; 2.28), with no forecasting
tournament behind it: `$climate_catastrophe_chance` (0.1%, 0-3%: Ord's figure for climate), read only by models
of work that could change that chance directly (SilverLining, by the share of the century's warming its cooling
would take away). The `catastrophic-risk` family doesn't read it: no typical dollar's cut exists for it. Nor does
the tonne's conversion (2.5). Its slider used to say a tonne changes the chance too little to count; a rough check (17 December
2026: the chance × a tonne's share of the 2.7 °C expected by 2100 × the deaths of people alive, spread evenly to 2100 at
`$discount_rate`) puts a tonne's share at about 1-3% of its value at 0.1% and up to about double at 3%, so the slider now
says that instead. Wiring it in would be a rule change. A second,
`$eco_catastrophe_chance` (ecological breakdown ending the future), was built and dropped the same day: nature
counts for its own sake (2.28), not as an existential risk.

**AI harms in healthy years** (rule ai-harms-healthy-years, 9 December 2026, inventory/rule-changes/): the AI cuts
drop Rethink's backfire step (a fixed ×0.772 for every project), and each AI model counts its own harms, able to
take its result below zero. The speedup: `capabilities_dollars_per_dollar`, the capabilities investment a dollar
of the work is worth (shared facts `@catastrophe.capabilities_per_dollar_*` by kind of work, typed with reasons
otherwise), over `ai_capabilities_investment_per_year` is the share of a year transformative AI comes earlier; that
loses the year's `ai_safety_effort_per_year` × `speedup_preparation_multiplier` of typical safety work, valued at
the field's misuse mix and added at `outcome_total` (`speedup_dalys`, after the missing-data step and, for ideas,
the chance the charity runs). Evaluations and audits that laboratories cite take `safety_washing_share`; work laws
are written on adds `regulation_grounding_share` (both side effects). `speedup_harm_share` stays only in the mixed
models' non-AI work; pandemic and nuclear cuts keep the backfire step. **Talent to laboratories** (10 December 2026): people a
charity moves into AI capabilities work count the same way. Those moved × the share it caused × the share the
laboratory's next candidate would not have done (`@catastrophe.capabilities_hire_counterfactual_share`) × their
discounted work-years × `@catastrophe.capabilities_dollars_per_work_year` is capabilities investment: part of
`capabilities_dollars_per_dollar` in the catastrophic-risk family (`talent_capabilities_dollars_per_dollar`), and in
careers models the same speedup valued at a dollar of AI work (`#cause:ai`, `careers_capabilities_value`), in place
of `careers_backfire_share`. A careers model whose AI employers are modelled adds nothing: their models carry it.

### 2.20 Aid won or kept: what that aid does per dollar (November 2026)

A dollar of aid or public money a model's work wins, keeps, displaces or improves is valued at what that aid
does per dollar. Aid a funder no longer has to give (displaced by the money a model's work wins) is valued at its next use, as
GiveWell's funging values a funder's freed money: the share the funder spends as other aid at that aid's figure, the
rest nothing (owner, 18 December 2026). The share is how fixed donors' aid budgets are, one shared figure,
`@aid_value.aid_budget_fixed_share` (0.6, 0.3-0.9; CARE 2023: only 7% of donors' climate finance was new money),
read by every model that values aid taken from or returned to donors' other aid: Save the Children's, Jesuit
Refugee Service's, Norwegian Refugee Council's and Oxfam's advocacy (all 0.6 before, unchanged), Refugees
International (0.5 before; −4%), Doctors Without Borders' advocacy and Coalition for Rainforest Nations (as its
complement, the new-money share; 0.3 and 0.4 before; MSF +0.4%, CfRN's best guess unchanged) and Opportunity Green
(`imo_jet_respent_share`; best guess −0.00012 → about +0.0076 years per $1,000). Public money a
gift frees through build-cea's funging step (`leverage_funging_adj` below 1: a government would have paid for part
of the work; above 1, public money drawn in loses its next use) is valued the same way, outside the adjustments:
the outcome less `public_drawn_in_value` = the spending × (the step − 1) × the public share where the funders
are mixed (`freed_public_share`) × `public_dollar_next_use_value` (negative when money is freed; healthy-year
models bridge it, 2.6). A low- or middle-income government's dollar at GiveWell's
`@givewell_shared.cf_value_government` (its country figure where it has one, `cf_value_government_india`) ×
`$government_value_multiplier` (2.27; `$government_general_value_multiplier` outside health); rich-country domestic
public money at its payers' cost (`@public_funds.mcpf` over the payers' consumption on the survey scale with the payer
multiple, 2.14, 2.23) (18 December 2026). GiveWell's funging step covers only governments' and multilaterals' money and
counts other philanthropic money as cost; the site does the same, so private funders' freed money is not valued.
Readers since 18 December 2026: Dogs Trust's rabies, the IRC's resettlement (state and local payers), the Refugee
Council (UK payers), United Way's own services (state and local payers), Island Conservation and Team Rubicon (SBP
grant); the moves are in audits/versions.json (0.19.13, 0.19.14). The other models with the step away from 1 name private
money (foundations, sponsors, affiliates' donors, reserves; the Good Food Institute's 1.3 draws in private venture
money), money moving inside the charity (UNICEF's shared figure; HIAS, whose federal money, if restored, pays for
the same refugees either way, so the gift frees HIAS's own money) or, Habitat for Humanity International's
institutional money, funders not yet named. Where its use is known, that use's figure: a downstream model read live, GiveWell's
`@givewell_shared.cf_value_*` (Gavi pledges, buyers' savings, nutrition commitments at the government-spending
figure), money to a
modelled agency at that model's value, domestic benefits as the recipients' gain less the payers' cost, both
on the recipients' survey scale (since 15 Nov 2026, 2.14). Else
one of two shared figures in facts/aid_value.json × `@cash.uov_per_dollar`: `humanitarian_vs_cash` 0.2
(0.05-0.8; the site's 17 relief models before their missing-data step, median 0.21) and `oda_vs_cash` 1
(0.4-2; a donor's whole aid budget: health at GiveWell's Global Fund and Gavi figures, humanitarian at 0.2,
other development about 0.5 after cash-benchmarking trials). Before, models typed 1× (0.3-2.5×), 0.3×,
0.25× or their own charity's programmes × 1.1. At the defaults: MSF's advocacy 0.075 → 0.065 years per
$1,000 (awareness-raising's humanitarian dollar 1× → 0.2×), the Norwegian Refugee Council's advocacy
0.0146 → 0.0132 (NRC's programmes × 1.1 → the shared figure: the appeals' money funds every kind of
relief), Save the Children's advocacy 0.426 → 0.417 (Elrha 0.3× → 0.2×; displaced aid 1× → `oda_vs_cash`),
NRC's programmes 0.2044 → 0.2039 (NORCAP 0.25× → 0.2×), CARE's and World Vision's US aid unchanged at 1×
(range 0.3-2.5 → 0.4-2). Each changed model had a verification round.

### 2.21 Won rules: their compliance costs count (15 November 2026)

Owner decision 2026-11-15: a regulation a model's work helps win costs those who must comply, and that
cost enters the main chain as a negative row (never a side effect). **The figure** is the regulator's own
impact analysis where one exists (EPA's regulatory impact analyses, the Air Resources Board's, the
Commission's, the UK's), in facts/compliance_costs.json, never typed per model: its yearly cost, net of
savings the analysis credits to the same payers (gas recovered, fuel saved, so a rule that saves its payers
money adds value) and without transfers (taxes, allowances, duty). **The value**: money lost by those who
bear it, as for other money lost (2.20, `@public_funds.*`): dollars over the payers' consumption on the log
scale, `$uov_per_ln_consumption / (@public_funds.compliance_cost_payer_multiple × consumption per person)`,
the payers consumers and owners (1.2 times the survey-scale average of 2.14, 0.8-2, judgment). **The chain**: the
branch's years, wait, chance, counterfactual, credit, delivered share and missing-data step, not its
evidence adjustment (which is about the benefits); tonnes models take it through the bridge from uov
(2.6). Only costs not already netted: money branches valued as the gain less the payers' loss (Prison
Policy Initiative's call caps) and net income (fisheries) stay as they are, and public money (the
Inflation Reduction Act's credits) is 2.20's, not a compliance cost. Where no analysis gives a cost, one
line in the branch's explainer says so (coal retirements, Tongass, Swampbuster, the EU AI Code of Practice,
Transparency International's changes, typical tobacco wins). At the defaults (years per $1,000):
Earthjustice's health 0.0084 → 0.0059 (PFAS costs about its benefits, EPA's own finding), EDF's health
and nature 0.0019 → 0.0012 (soot and lead-pipe rules), Clean Air Task Force 0.0067 → 0.0052, Earthjustice
0.0024 → 0.0020, EDF's climate 0.0021 → 0.0017, Sierra Club Foundation 0.0058 → 0.0059 (the vehicle rules
save buyers money), its lands and health 0.0011 → 0.0009, Union of Concerned Scientists' climate 0.0018 →
0.0017, Cancer Research UK 0.00165 → 0.00153 and the British Heart Foundation 0.0103 → 0.0102 (the
Tobacco and Vapes Act's shops' lost profits); the Tax Justice Network's judged reporting cost leaves the
side effects for the main chain (unchanged at the defaults). Each changed model had a verification round.
Animal laws, the same way: the fight against a federal override of state cage and crate laws keeps Proposition 12's
cost (CDFA's analysis) in every model of it, with the judgments they share in facts/farm_animal_laws.json (the
opposition's share of the risk, the share that would revert, the egg share, sows, one coalition pool) and THL's in
facts/the_humane_league.json: the ASPCA's farm work 0.00004 → −0.0014. The puppy-mill laws and the UK dog import law have
no analysis giving a cost (one explainer line each); Animal Policy International's import rules carry the EU cage-free
egg-import cost (facts/compliance_costs.json).
Pledges, the same way (9 December 2026, owner decision): a corporate pledge's branch owns the resource cost of the change
it credits. The cost is the same whether a law or a pledge forces a hen out of a cage or a bird to the Better Chicken
Commitment (`@compliance_costs.cage_free_cost_per_hen_year_eur`, scaled by `cage_free_battery_cost_ratio` for battery
hens; `broiler_ecc_cost_per_bird_eur`, a space-only bird at `broiler_space_only_cost_share` of it); "voluntary" names only
who pays at the till, their customers. Each pledge branch has a `<branch>_compliance_uov` row, the same row as a law's:
the credited hen-years or birds before the evidence adjustment (which is about the benefit), the cost, the payers' loss
on the log scale (`compliance_cost_payer_multiple` times the payers' spending per person: the country's where it is rich,
`lmy_na_consumption_per_person_2024 × survey_to_na_world_median` in low and middle income countries, where the cost is
`cost_price_level_lmic` of the euro figure: feed is world-priced, labour and housing cheaper), over the same side
effects as the gain. Leakage is two shared figures by species, not one: `egg_market_leakage_share` (−9%) and
`pork_market_leakage_share` (−26%), one minus Norwood and Lusk's production responses; the dearer eggs' move to chicken
is its own row, `egg_to_chicken_substitution_share` (−5%), on egg (hen) branches only (a broiler branch keeps its
more-birds row). Imports (ACE, Ambitious Impact) carry the cost and the egg side effects in our view only, in an ours
section, so the published view is untouched. Invariant INV-28 checks it: a model with a row on the path reading a
hens-out-of-cages or broiler-standard SADs figure also reads the matching shared cost, or has a waiver with a reason
(`PLEDGE_COST_WAIVERS`). The biggest sensitivity is the payer in low and middle income countries: egg buyers there are
richer than average, and at the payer multiple's top (2) those models' cuts shrink by about 40%.

### 2.22 Net harm shows as a negative result (15 Nov 2026)

Owner: "negative is allowed". A model whose honest result is net harm keeps a headline below zero; the lint
no longer rejects it. It ranks last, sits at the left edge of the log-scale bars with its number signed,
and its simulation is stored in the result's order (5% the most harmful). First: Drug Policy Alliance.

### 2.23 Public money: netted against what it costs its payers (15 Nov 2026)

Owner decision 2026-11-15: public money that buys tonnes or funds climate work (tax credits such as 45Q and the
Inflation Reduction Act's, DOE and other grants and loans, public procurement of removals, EU and UK public funds,
donors' results-based payments, and a won fund's levies such as the IMO Net-Zero Framework's) counts as what it buys
less what it costs those who pay for it, as money moved (2.8) and aid won (2.20) already do. **The recipe**, one row
each per branch: the money a year (`<branch>_public_usd_per_year`, from a shared fact: the credit per tonne ×
the tonnes, `climate.q45_credit_usd_per_tco2` $85 and `_dac` $180; the law's yearly cost
`climate.ira_public_cost_usd_per_year`, $65 billion, less the home money valued as money to households,
`climate.ira_household_cost_share`), × the value lost per dollar (`public_payer_uov_per_dollar`:
`@public_funds.mcpf × $uov_per_ln_consumption / (payer multiple × the payers' consumption on the survey scale)`,
2.14: US federal taxpayers at `@united_states.ce_expenditure_per_person_2024`, rich donors at
`consumption_per_person_2024 × survey_to_na_gbr`, payers across the developing world at
`survey_consumption.lmy_na_consumption_per_person_2024 × survey_to_na_world_median`), negative, over the branch's
years, wait and adjustments (`<branch>_public_cost_uov`), into the tonnes through the uov bridge (2.6). Money paid per
unit delivered (credits, procurement) takes every adjustment of the tonnes; a fixed sum (grants, appropriations)
all but the evidence step; a levy the steps of the spending it pays for. Money landing as households' income counts as their gain on the survey scale
(Rewiring America's rebates); money paid to firms buys the cut and nothing more. A levy is the price that drives
the cut, so its payers carry no cost of raising public funds on top, and its resource cost stays the compliance row
(2.21). The lint checks it (`public-money`): a model reading a public-money win's tonnes reads the money's fact, and
every `*_public_cost_uov` row reads the cost of public funds on the log scale; the climate skeleton has the rows.
At the defaults (years per $1,000, before → after this rule): Carbon180 0.00019 → −0.0030 (45Q, the direct air
capture credit and hub grants, the removals the faster build brings at $150 a tonne of public money, the farm
conservation and reforestation money), Union of Concerned Scientists' climate 0.0018 → −0.0015, Evergreen
0.0035 → −0.0064, Environmental Defense Fund's climate 0.0020 → 0.0010 (the law's money), Clean Air Task Force
0.0062 → 0.0035 (45Q, with the fix-ups below), Opportunity Green −0.11 → −0.44 (the Fund's levies, and its poorer
payers on the shared survey scale, $2,100 for a typed $3,000), Coalition for Rainforest Nations −0.021 → −0.024
(donors' results-based payments, governments' credit purchases, the finance goal's new money), SilverLining 0.195 →
0.194 (NOAA's research line); Project Drawdown 0.0029 → −0.0008 through the climate charities it moves money to.
Rewiring America already netted its money this way (unchanged). Fix-ups in the same pass: Clean Air Task Force's
capture branch no longer cuts the shared 45Q tonnes a second time (its own evidence and delivered shares, as
Carbon180's); every technology pathway is read at the middle of the years a win counts (families/climate.md; Clean
Air Task Force's nuclear and fusion, TerraPraxis's tripling, as Carbon180 and Future Cleantech Architects did);
nuclear's cost gap is over fossil power for the fossil share replaced and over wind and solar for the rest; the
IEA/NEA cost gaps are held at their 3% or 7% figure outside that range; Industrious Labs' illness share leaves EPA's
steel deaths, whose benefit figure includes illness (−0.0018, unchanged at two figures). TerraPraxis 0.0219 → 0.0149.

### 2.24 Credit that adds up: co-funders and mobilised resources (17 November 2026)

Owner decision 2026-11-17 (inventory/credit-plan-2026-11-17.md). Credit for an outcome adds up to roughly
100% across everyone who contributed to it. Every resource behind an outcome passes **one test: would this
party have committed it without the organisation?**

| Answer | Class | Setting | Credit |
|---|---|---|---|
| Yes, independently | co-funder | `$resource_shares` ("Give each funder credit for its share") | split by money, pro rata |
| No, only because of the organisation | mobilised | `$mobiliser_share` (5% to 100%, default 30%) | the organisation gets s of the good, the mobilised party 1 − s |
| Partly | both | both | the resource is split into its two parts |

- **Co-funder**: resources that flow into the organisation's own activity, or into a delivery or campaign it
  shares: cash, staff's forgone pay, volunteers, donated goods, partners' inputs, pass-through grants,
  co-advocates' and co-deliverers' spending.
- **Mobilised**: resources another party spends on its own activity, decided because of the organisation:
  money moved (new money, or redirected money, which earns only the gain V − V_before, 2.8); the spending
  that research or advice changed; careers (forgone pay × years); the charities an incubator started; the
  donations a match brought in; and, for every policy or campaign win, the government budgets, enforcement
  and companies' compliance spending that carry it out. Adoption of research by labs, funders and health
  systems is mobilised too.
- **Never a party**: beneficiaries' own time and money in using a service, as in every standard.
- **Loans**: capital lent and repaid is not spent. A lender that offers a loan because of the organisation
  is mobilised for its net cost only (staff and losses less fees and interest); the borrowers' repayments
  are their own money.

The two settings are mutually exclusive and exhaustive by construction: a party is either in a pro-rata
denominator or under s, never both. The rule is the same for our builds and for evaluators' models.

**Two cuts, never the same one twice.** (1) "Would it have happened anyway" removes what the organisation
didn't cause: `own_effect_share`, `new_money_share`, `career_counterfactual_share`, `p_success`,
`counterfactual_adj`, `@reform_speedup.<kind>`. (2) s then splits what it did cause. A credit share that already
puts the adopter or implementer in its denominator (the ministry's staff time, the producers' own spending)
is re-judged to count only those who campaigned or delivered alongside the organisation.

The same goes for an evaluator's share (4 December 2026): where an import is `mobilised` and the
evaluator's credit, attribution or "involvement of others" share puts the adopters in its denominator, our
view re-judges it among co-advocates and co-deliverers only, the evaluator's figure in `published`.
Dansk Vegetarisk Forening (ACE's 70% to the schools and kitchens that run the training and cook the meals:
0.00086 → 0.0029) and Lead Research for Action's idea sheet (Ambitious Impact's 25% for research "as
opposed to action": 50%, 30–75%, in our view) were the two found. A coalition share among campaigning groups
that only mentions the companies is fine. `scripts/audit-model.ts` notes every such row of a mobilised
import (`credit-adopters`, low: a heuristic for the auditor, src/engine/lint.ts `importCreditNotes`), and
the audit checklist asks for it.

**Shared credit among co-advocates (9 December 2026).** Groups that claim the same outcome read one split of
it, never each their own typed share. England's cage ban already worked this way
(`@farm_animal_laws.england_cage_ban_year_share_all_groups`, read by Compassion in World Farming and The
Humane League UK); `facts/coalition_credit.json` now holds four more pools, each a set of shares that adds to at
most 100% (`src/engine/coalition-credit.test.ts` checks the sums, and that each model reads its own group's row):
Brazil's plant-based school meals (Sociedade Vegetariana Brasileira 35%, Mercy For Animals 30%, Humane World for
Animals 20%, Sinergia 10%, others 5%), US institutional meals (Humane World 45%, Greener by Default 25%, others
30%), Tesco's shrimp stunning (Mercy For Animals 40%, Aquatic Life Institute 20%, Shrimp Welfare Project 40%) and
the US cage-free pledges (Humane World 25%, The Humane League 25%, Mercy For Animals 20%, Compassion in World
Farming 10%, Animal Equality 10%, others 10%, provisional). An evaluator's import with no share of its own takes
its row in our view only (`published` 1 keeps the evaluator's view); where it has one (ACE's 87% for The Humane
League's US accountability, 24% for Aquatic Life Institute at Tesco) our row replaces it in our view and the
figure stays in `published`. Ideas are theoretical and never ranked: they keep their typed shares and would
share the pool. A new group working an outcome in a pool adds its row and takes the shares from "others"; the
test fails while a pool adds to more than 100%. The cage-free counterfactuals are shared the same way
(`facts/cage_free_counterfactual.json`): at the pledge stage a model cuts only for state sales laws, by the
share of pledged hens outside the states that have them (`pledge_not_law_share_us`, 77%, abroad 1; a model
weights the two by its own countries), because timing and demand are the years counted (Convention 5); every
accountability branch asks one question, would the switch have come this year anyway
(`cage_free_accountability_counterfactual`, 0.2).

Funging stays under "Give each funder credit for its share" (checked 4 December 2026). Funging asks
whether other funders would have paid for the same delivery, a counterfactual among funders. The toggle
replaces exactly that counterfactual among funders with a split by what each actually spent, so with the
toggle on GiveWell's funging and leverage both give way to the pro-rata denominator; keeping funging as well
would split the same co-funders twice. The default view keeps GiveWell's counterfactual credit, funging included.

**In the models.** One row reads the setting, `mobiliser_share = $mobiliser_share`; every formula multiplies
by that row.

| Pattern | Where s enters |
|---|---|
| Money moved | `moved_dollar_net_value = mobiliser_share × (new × V + (1 − new) × (V − V_before))` (src/engine/moved-money.ts) |
| Spending that research or advice changed, money all shifted | `shifted_dollar_value = mobiliser_share × (V − V_before)`; `informed_money_value` reads it |
| A result already in counterfactual dollars; a cost valued where the money would have gone | × `mobiliser_share` in the model's own row |
| Career changes | `career_change_value = … × career_counterfactual_share × mobiliser_share` |
| A win or research branch of our builds | `<branch>_attribution_share = <branch>_attribution_share_shared × mobiliser_share`, the share row carrying `"credit": "win"` or `"research"` |
| Own services, grants, purchases, legal representation | `"credit": "delivery"`: no s |
| An evaluator's model | the field `mobilised`; if true, our row after `output.native` × `mobiliser_share`, and `mobiliser_share: 1` in `evaluator.assumptions`, so the evaluator view stays the evaluator's |

- **Costs.** s applies to the benefit minus the cost of the mobilised resources (compliance costs 2.21, public
  money 2.23, an incubated organisation's running costs), never to the benefit alone: those cost rows read the
  branch's used share. Net harm is shared like credit. An evaluator whose cost counts the adopter's spending
  (Ambitious Impact's ARMoR and Concentric Policies, The Life You Can Save's Teaching at the Right Level
  Africa and South Sudan nets, LEEP's two sheets) is read, in our view, per dollar of the charity's own cost
  (`adopter_cost_out`, 1 in `published`), net of what the adopter's money would otherwise have done
  (`@givewell_shared.cf_value_government` or `cf_value_global_fund`, 2.20; rich countries' taxpayers by 2.23).
- **Chains compound.** Each layer splits only the share it received: a fundraiser that moves money to a
  campaigning charity is credited s of that charity's s. That is what makes the total add up. The evaluator
  view reads every model at 100%.
- **Overlap.** Several mobilisers of the same dollar share s between them, modelled where a source gives the
  overlap, as reach rows on the amount of money (`<x>_shared_moved`, `<x>_credit_share`), never on s. One
  shared split: the organisation nearer the donor takes `@meta.shared_credit_donor_side` (50%, 30–70%), the
  other side 1 − it, so each pair adds to 1; the shared recipients' weights in the destination mix take the
  same share. Modelled: money that Giving What We Can's, Effektiv Spenden's, One for the World's and The Life
  You Can Save's donors give on GiveWell's recommendations (each fundraiser's published split; on GiveWell's
  side the giving groups in its 2024 metrics report), Giving What We Can pledgers' giving through Effektiv
  Spenden, The Life You Can Save's fund co-run with Founders Pledge (`rrf_credit_share`), and the giving
  organisations Ambitious Impact incubated (`egi_credit_share`, their running costs with it). Known
  over-counts, not sized by any source: GiveWell's side is a floor (fundraisers' donors who give at
  GiveWell's own site count there as individual donors); the funding GiveWell's research influenced at
  unnamed organisations; money Ambitious Impact's giving organisations and founders' companies move to
  GiveWell's charities; money to recipients that other evaluators direct (animal, climate and long-term
  funds); three-way overlaps, split pairwise.
- **Floor.** The slider runs from 5%: at 0 shares of a total become 0/0.
- **Deferred, logged.** Delivery that also crowds in public money (GiveWell's leverage, technical assistance)
  is classed whole, as delivery or as mobilised; the blend (own share + s × the rest) comes later. Redirected
  public money is netted for money moved (2.8), aid (2.20) and climate (2.23), not yet for other wins,
  nor are the adopters' delivery and procurement costs behind adopted research (health systems delivering
  a drug partnership's medicines, governments and Gavi buying vaccines).

**The default is 30%** (since 17 November 2026; inventory/rule-changes/mobiliser-share-30.md lists every
move). Anchors: the OECD's method for mobilised private finance credits the arranger of a syndicated loan
with 50%, and PCAF's standard for facilitated emissions gives the facilitator 33%. At 100% every headline is
the one before the share existed (src/engine/mobiliser-share.test.ts holds them, and that no result grows
as the share falls, bar the listed net-harm and mixed models); every model is wired (INV-22's allowlist is
empty). `$resource_shares` counts co-funders only: staff's
forgone pay, volunteers, in-kind gifts, other philanthropic funders. A money mover's donors
(`META_DONOR_COST_SHARE_FORMULA`, INV-12) and the governments and funders that carry out a technical-assistance
or policy import's programme are under s, with their spending netted as in the default view, on or off.

### 2.25 Lives that never start: one weight (18 November 2026)

Owner decision (issue 33). Work that changes how many people or animals ever live was counted three ways:
future generations after a catastrophe in full (2.19), animals never bred by their suffering only (2.4),
births averted not at all. One rule now:

- **Count, not identity.** The rule applies to a change in the number of lives. Better or longer lives for
  the same number of individuals count in full as before (cage-free hens not yet hatched, climate deaths of
  people not yet born).
- **A life that never starts is worth `weight × good − suffering`.** The suffering in it always counts. Its
  good counts times one slider, "Lives that never start count … %" (`$never_started_weight`, default 0%). For
  a person the good is the healthy years of the life, discounted from its start. For an animal it is its
  pain-free days times a second slider, "An animal's pain-free time counts as … % good"
  (`$pain_free_time_good`, default 0%, one for every species, offered only while the first is above 0%), a
  healthy day at the species' weight: research measures pain, not how good the rest is.
- **Net-negative lives need no special case.** The sign comes out of the two terms: preventing a life is a
  gain while its suffering outweighs its weighted good, and a loss once it does not (2.22).
- **The discount rate is time preference only.** It still applies to every future year.
- **Where it stops.** No sourced figure for the size or sign of a life's welfare is a row at 0 labelled "none
  counted" (wild animals, insects). Biodiversity as such is not on the scale (issue 37).

**How.** A row holding the good of lives that never start is marked `never_started`; every row that reads it
reads `$never_started_weight × row` (src/engine/model.ts `withRowWeights`). With `side_effect: "added"` both
weights apply (a second-order change in the number of lives, 2.16). A marked row computed from another marked
row is an error. The row keeps its own value. The evaluator view counts none, unless the model pins the
weight for an evaluator who counted them.

**Why 0%.** Outside catastrophic risk it is what every model already assumed. The Future-focused value set puts the
weight at 100%.

**Future generations** (rules never-started-weight, never-started-branches): the future's healthy years are
marked, in the catastrophic-risk family (2.19) each branch's row (`<branch>_future_dalys`, so the branch
weights that average the adjustments read the same weighted figures as the outcome) and in conservation's
pandemic branch its one row (`future_dalys_averted`). At the default the future no longer
counts, so 32 models fall, none by more than 15% (METR, Redwood Research and the Machine Intelligence
Research Institute most): at the 4% discount rate the people alive now are most of an extinction's loss.

**The lives a result adds** (rule lives-added). A death averted is more than the survivor's own years:
parents have fewer later births, the survivor has children, and everyone who lives eats animals. These are
second-order changes in the number of lives, so every model reads them at the one place it values the outcome,
a shared figure, rewritten as the formula is read (src/engine/population.ts `withLivesAdded`), by the World Bank
income groups of the model's beneficiaries (facts/countries.json `income`; a country with none, a "world"
share, a model with no beneficiaries and one that moves money read the world's figures):

| Outcome | Shared figure | What is added |
|---|---|---|
| A death averted | `@moral_weights.<age>` (the age in `DEATH_FACTS`) | the people below × their healthy years × `$never_started_weight`, less the animals eaten over the survivor's remaining years and those people's lives |
| A stillbirth averted | `@givewell_shared.uov_per_stillbirth` | the rest of a newborn's value (`@moral_weights.givewell_neonatal`) × `$never_started_weight`: GiveWell's 21 always counts; then as a death averted at birth |
| A year of contraception | `@givewell_shared.uov_per_cyp_<place>` | the 0.049 unwanted births it averts (`@lives.unwanted_births_averted_per_cyp`; mistimed births happen later) and their descendants: their healthy years lost × `$never_started_weight`, the animals they would eat spared; the deaths it averts as deaths |
| A year of doubled income | `$uov_per_ln_consumption` | the animals eaten out of it: the income elasticity of demand for animal products (USDA: 0.66 low-income, 0.53 middle, 0.39 high) × a person-year's animals |
| A tonne of CO₂'s deaths | the `tco2e` conversion's `@moral_weights.*` | as deaths, at the world's figures |
| A meal with animal products replaced | `@sad_factors.sads_per_meal_replaced` | less the good days of the animals it spares, which are never bred (rule animals-never-bred): `$never_started_weight × $pain_free_time_good ×` the animals per meal × `$good_days_per_animal_spared`, a day at 1/365 of a healthy year, in the meal's own suffering days (`$meal_ced_per_sad`) so the species step turns them back. Not a side effect: no `$side_effect_weight`, no `$lives_added` |

People added by a death averted at age x: `children ahead(x) × descendants − [x < 5] × births forgone × (1 +
descendants)`. Descendants (`$descendants_<g>`): each generation the last times the UN's net reproduction rate
(2050, 2075, then 2100 for ever, at most 1), discounted a generation (28.2 years) further. Births forgone
(`@lives.births_averted_per_child_death_<g>`): Roodman's review for GiveWell, about 1 where women have two
children or fewer and 0.33 to 0.5 where couples hardly limit births, on a straight line by the group's
fertility (0.67 low-income, 0.93 lower-middle, 1 above). Children ahead: all before 15, none from 50. A
survivor's remaining years: a straight line from life expectancy at birth to that at 60 (WHO), to nothing at
95. So where parents forgo a birth for each child saved, a child saved adds almost no one.

Animals (`$animal_dalys_per_person_year_<g>`): a person-year of the world's average diet, about 95 suffering-adjusted
days (`lives.sads_per_person_year`, 2.4), each species' share scaled to the group's fish, poultry, pig, beef and
buffalo, sheep and goat meat and, for dairy cows, milk (FAO), × the production response, through the species step (2.4). Their suffering always counts. Their
good counts as `$never_started_weight × $pain_free_time_good ×` pain-free days (days alive less the days of
disabling pain the SADs stand for; a broiler 42 to 47 days, a hen 72 to 80 weeks, a pig 22 to 24 weeks; farmed
fish none counted: no lifespan we could source), a day at 1/365 of a healthy year × the species' weight.

The whole term is `× $side_effect_weight`, and `× $lives_added`: 1 in our view, 0 in the evaluator view, so
every sheet reproduces. A row's `assumptionDeps` stay what the row itself reads; the term's sliders are its
`livesAdded`. The invariants read the models as written (the switch off, `asWritten`); INV-25 checks the term.

**Animals never bred.** With lives that never start at 100%, a replaced meal turns into a loss once pain-free
time counts as more than about 11% good, and a caged hen's life is worth living above about 6% (62 days of
disabling pain against 470 pain-free days in 76 weeks). At 0% on either setting the meal models are as they
were. None counted, for want of a sourced lifespan or pain figure: farmed fish and shrimp never farmed, dogs
and cats never born (neutering).

**A future kept** (catastrophic risk, conservation's pandemic branch). The rows that value the deaths
(`value_per_death`, `covid_value_per_death`, `catastrophe_value_per_death`) carry `descendants: false`: the
model's own `future_dalys_averted` counts the people who would follow, so they are not counted twice (a
catastrophe the world survives then adds no descendants either: under-counted where lives that never start
count). Beside the future, `future_animal_harm`: each future person-year at the suffering of the animals an
average person eats in a year today, a side effect.

**What it does.** At the defaults no result moves by more than 0.2%: a chicken counts 1/10,000 of a person.
With lives that never start at 100%: family planning turns negative (the 0.049 births a year of contraception
averts are over 1 healthy year lost, against the 0.2 to 0.4 the year is worth), newborn and child survival fall by up to 45% (the births
parents forgo), stillbirths averted rise, catastrophic risk gets its future back. With the Animal-focused value
set the animals a person eats outweigh the person's own healthy year (about 8 years of healthy life a
person-year in the world's average diet), so saving lives and raising incomes turn negative there, most in rich
countries, and keeping humanity's future does too. Not counted: fertility effects of income or schooling,
changes in what people will eat, wild animals (no sourced figures).

### 2.26 Income gains by their size per person (2 December 2026, owner)

A gain of a share x of a person's consumption for a year is **ln(1 + x) of log-consumption**, worth
`$uov_per_ln_consumption` units of value each (a doubling, x = 1, is ln 2: one unit of value at GiveWell's weight).
That is GiveWell's log-consumption rule, the site's own templates' (`ln(1 + gain / consumption)` per person-year)
and Ambitious Impact's doublings (log2(1 + x)), so most models already follow it. What it rules out is counting
a sum of money divided by income per person, "years of income", as that many doublings: the same money is worth
more as a small raise for many people than as a doubling for a few, since each extra dollar to the same person
matters less. A year of income spread thinly over many people (a GDP gain or loss, a few hundredths of each
person's income) is ln(1 + x)/x → **one unit of log-consumption**, 1/ln 2 = 1.44 doublings; a year of income to
the same people is a doubling (ln 2). Between the two, a model counts the gain per person at its size.

Life satisfaction rises with the log of income too (about 0.3 points of 0–10 life satisfaction per doubling
among individuals, McGuire 2026, "Income is irrelevant or almost all you need for wellbeing, depending on which
study you believe", https://forum.effectivealtruism.org/posts/6BRM4iW9Ck88ynn2k/income-is-irrelevant-or-almost-all-you-need-for-wellbeing),
so the rule holds on a wellbeing reading as well. A country-wide gain has the weakest evidence: between
countries, getting richer raises reported wellbeing less clearly (the Easterlin paradox) and people compare
their income with others'; the models of growth and GDP gains say so in their write-ups.

Applied by scripts/_income-by-size.py: growth-policy-advocacy-aim (its income gap, already in log units, had
been valued as doublings), health-rd-advocacy-aim and radius-institute-aim (GDP losses over income per person,
spread thinly) now count 1/ln 2 times their income; the evaluator views keep Ambitious Impact's figures. Every
other model already counted income by its size. inventory/rule-changes/income-by-size.md lists what moved. The audit checklist has no line of its own for it (its word budget): auditors check it here.

### 2.27 Multiples of cash split by what they buy (2 December 2026, owner)

A figure stated as a multiple of cash (units of value per dollar) mixes deaths averted, healthy years and
income at the weights it was worked out with, GiveWell's. Wherever one stands for a health programme, the site
splits it by what that programme buys, so each part moves with its own slider: deaths with
`$life_value_multiplier`, healthy years lived without illness with `$health_value_multiplier`
(`$uov_per_daly` over GiveWell's 2.3, `@value_mix.givewell_uov_per_daly`), income not at all. The shares are
facts (`@value_mix.*`), from the site's full models of GiveWell's analyses of the same programme (New
Incentives 79% deaths, malaria nets and SMC 73%, vitamin A 80%, water 66%, GiveWell's Top Charities by its
funding 75%) or judged (Global Fund 70%, Gavi 79%, government health spending 50%, a government's budget outside
health 15%, a rich country's aid budget 50%, humanitarian aid 15%, clubfoot treatment 85% healthy years). Each multiplier was 1 at the defaults when the
splits were added and is 1 in GiveWell's own view (its evaluator views pin its weights), so nothing moved then; since the healthy-year rate
became 51.06 on 2 December 2026 (2.1) the multipliers are deaths' share × 22.2 + the rest (Global Fund 15.8, Gavi 17.7,
government health and a rich country's aid budget 11.6, government outside health and humanitarian aid 4.2); it matters
when the value of a healthy year moves away from GiveWell's, and without it a lives-saving programme stated
only as a multiple (a grant, a value-of-information sheet) would count as income.

- Shared figures: GiveWell's values of a dollar of Global Fund or PMI, Gavi and domestic government spending
  (`@givewell_shared.cf_value_*`) and the site's values of a dollar of aid and of humanitarian aid
  (`@aid_value.oda_vs_cash`, `@aid_value.humanitarian_vs_cash`) are read times
  `$global_fund_value_multiplier`, `$gavi_value_multiplier`, `$government_value_multiplier`,
  `$oda_value_multiplier` and `$humanitarian_value_multiplier` (derived assumptions:
  `@value_mix.<kind>_deaths × $life_value_multiplier + 1 − @value_mix.<kind>_deaths`). Government money outside
  health programmes (a tax's running costs, enforcement, revenue raised, safety nets) reads
  `$government_general_value_multiplier`; education budgets are income (Teaching at the Right Level's governments
  read the government figure without its split).
- GiveWell sheets that state a health programme's value only as a multiple of cash (grants, value of
  information, incubation) carry a row `value_mix` that the result reads; two that start from a typed multiple
  for deaths under five alone (AMF Chad 2026, IRC's vaccines sheet) multiply it by `$life_value_multiplier`. So
  do the two early New Incentives sheets (2018 with baseline rates, its June 2019 endline update), in a row
  `life_equivalents`: they already count income as deaths' equivalents (income over `$life_value_multiplier`),
  so their multiple is in deaths throughout, and splitting it again would count four fifths of a death as
  income. Their one column with typed weights (0.03 and 0.14) reads its death's weight times
  `$life_value_multiplier`, as the other columns do.
- Not split: multiples that are income already (cash, deworming, agriculture, migration, education, lead and
  iron's IQ gains), and full models, which value their deaths and health live.

A new import or model that reads a multiple of cash for a health programme splits it the same way.
Applied by scripts/_value-mix-split.py.

### 2.28 Nature for its own sake, ecosystem services and Earth-systems tipping: counted once each (8 December 2026, owner; issue #37)

Three things the site left out are now counted, each in one place.

**A species kept from extinction, for its own sake (the group "Nature").** The main biodiversity setting is
`$species_existence_value`, "Value of one species kept from extinction, for its own sake, in healthy years": an
**intrinsic value**, what a thing counts for apart from anything it does for people. The group is built for more
of them (languages, heritage, wilderness); species are the only one so far. It is a value judgment, and many
effective altruists would set it near 0, since a species is not a being that can suffer. The owner values
biodiversity mainly for itself (round 2, 8 December 2026), so the default is not 0.

- **Default 20,000 healthy years since 10 December 2026** (range 480 to 1.2 million; slider 0 to 10 million, log;
  the decision of that date, below). Until then 400 (range 4 to 50,000), between two money anchors a thousand
  times apart. Both use the site's rate for income spread thinly (2.26: `$uov_per_ln_consumption ÷ $uov_per_daly`
  = 0.0283 healthy years a year of income) and high-income countries' income per person ($37,232 in 2016); the
  figures are facts (`@nature.downlisting_cost_usd_per_year`, `@nature.threatened_species_2012`, `@nature.wtp_*`)
  and a test keeps both in step.
  - **What keeping a species costs, about 4.** Moving every threatened species one Red List category down costs
    $3.4-4.8 billion a year (McCarthy et al. 2012, Science), over the 20,219 species listed as threatened in 2012
    about $200,000 a species a year, or 5.3 years of income; paid every year for good and discounted at the
    site's rate (× 26 at 4%) and at the income rate, 3.9 healthy years. A cost, not a worth: it is what a
    species can be kept for, and a floor on its worth only if the money would be well spent.
  - **What people say they would pay, about 4,000.** A household says it would pay $106, once, to keep a species
    that is not charismatic (Subroy et al. 2019, 47 stated-preference studies; the mean over all species asked
    about is $414, charismatic ones $572), × 0.5 billion high-income households ÷ income per person = 1.42
    million years of income, at the income rate and ÷ 10 for adding up = 4,022. The mean would give 15,700; the
    non-charismatic figure is used because nearly all species are that.
- **The adding-up problem.** People asked about one species state a sum they would not pay again for each of
  thousands, so stated payments can't be summed. The test is over the pool the slider is applied to, all 8.7
  million species (below): the value × 8.7 million, in years of the 0.5 billion high-income households' whole
  income (1.35 billion people at the income rate, 38 million healthy years a year), comes to about 0.9 years at
  4, 28 at 125, 91 at 400 and 917 at 4,022. Only a value near the cost anchor, about 4, passes; any higher value
  expresses a stronger stance that species count in themselves, not what people would pay for all of them.
  (Over the 20,219 listed species alone the stated anchor already comes to about two years.)
- **Why 400 (until 10 December 2026).** It lay between the anchors, nearer the stated one: a hundred times the cost and a tenth of the
  stated figure. Over the pool it is about 91 years of those households' income, so it is a strong
  intrinsic-value stance, not a sum anyone would pay. It is the round-3 default, pending the owner's choice
  among 4, 400 and 4,000.
  It is not the exact middle on a ratio scale: the geometric mean of 3.9 and 4,022 is 125. The default is
  set in one place, the constant `SPECIES_DEFAULT` of scripts/_species-intrinsic-value.py, which writes the
  slider's value, note and explainer (two anchors, the default and a link to the method page); the method page
  reads the value.
- **One unit everywhere: species-extinction-equivalents.** A share of all species at risk × the pool,
  `@nature.species_total` = 8.7 million (Mora et al. 2011). Where a study covers land vertebrates only, its share
  is taken to hold for all species.
- **Climate-driven loss, per tonne.** `@climate.tcre_c_per_tco2` (4.5e-13 °C a tonne) ×
  `@nature.extinction_share_per_c` (0.03, 0.015-0.06: Urban 2015 and 2024, Science) × the pool = 1.2e-7 species
  committed to extinction a tonne (from 5e-10, vertebrates and the low slope, to 2.3e-7). It is a term of the
  `tco2e` conversion (2.5), × the slider, discounted like the heat deaths and with methane's own timing, so every
  tonne on the site carries it: +0.0000045 healthy years a tonne at the defaults, +2.6% on a tonne without smoke
  (2.4% of one with the tipping factor in) and +0.14% on an average fossil tonne. A model of cooling
  (SilverLining) gets the same per degree through its equivalent tonnes. INV-10 checks a tonne's proportionality to deaths with the slider at 0.
- **Habitat-driven loss, per hectare (conservation family).** `species_kept` = `eco_intact_ha_kept` ×
  `eco_species_per_intact_ha`, the latter `@nature.species_share_lost_per_ha` (3.2e-11 of all species per intact
  hectare converted: the species-area relationship, z = 0.25 over the 7.8 billion hectares of natural land left;
  a judgment) × the pool × `eco_species_richness_weight` (`@nature.richness_tropical_forest_vs_average` 3.5 or
  `@nature.richness_temperate_vs_average` 0.6, judgments). About 0.0007 species per hectare of tropical forest
  converted, 0.39 healthy years per intact tropical hectare at the default against 0.05 for its services below.
  The LIFE metric (Eyres et al. 2025) was meant to give this by biome; its map layers could not be read at
  build, and its per-kilogram figures imply a third of the species-area figure for farmland (the range's low end).
- **Habitat-driven loss, on the land a diet change frees (diet models).** `existence_dalys_total` =
  `freed_land_to_nature_share` × `freed_land_ha` × `habitat_species_per_freed_ha` × `restoration_discount` × the
  slider, bridged like the model's other healthy years. The meat mix is the model's own: `ruminant_share` reads
  the beef, buffalo, sheep and goat share of the meat its emissions per kilogram cite (`@diet_effects.*_ruminant_share_of_meat`,
  FAOSTAT's food balances: the United States 31%, Brazil 35%, Brazilian school meals 50%, China 17%, Australia
  32%, Malawi 22%), or the world's production, 26% (`@nature.ruminant_share_of_meat`, FAOSTAT 2024), where the
  meat is the world's (alternative proteins). The land freed is the kilograms of land meat no longer produced
  (the kilograms the model's health row counts) × `freed_land_ha_per_kg_meat`: beef and lamb at 0.0326 hectares
  a kilogram and poultry and pork at 0.0015, less 0.0012 for a kilogram of legumes (Poore & Nemecek 2018;
  `@nature.land_ha_per_kg_*`), 0.0084 hectares for a year at the world's mix. The species a hectare of it holds
  are LIFE's extinctions per kilogram of yearly production (`habitat_species_per_kg_meat`; Ball et al. 2025:
  grain 3e-11 of 30,000 land vertebrates; ruminant meat 340 × grain; poultry and pork about 14 ×, built from its
  ratios; less a kilogram of legumes; as a share of species × the pool; LIFE counts the extinctions averted while
  the land stays out of use, so a year's kilogram is that share of land spared for good, × r ÷ (1 + r), about
  1/26 at 4%, as a conservation model's kept hectare counts for good) ÷ the same land per kilogram. Half the
  freed land is taken to return to nature, and it holds its species after `@nature.restoration_lag_years` (20
  years, 5 to 50; Ball et al.: restoration "can take many years"), discounted at the shared rate (0.46). At the
  world's mix: 3.2e-8 species a kilogram, 7.3e-9 after the share and the wait, 0.0000029 healthy years at the
  default. A side effect (2.16). Dairy, eggs and fish: none counted. Evaluators' imports (Ambitious Impact's
  diet ideas) take the tonne's term only. (Audit of 8 December 2026: round 3 had all the land returning at
  once, a 30-year annuity in place of the perpetuity and one world mix, which made the term about five times
  larger.)
- **One stock of freed land, shared out.** `freed_land_to_nature_share` =
  min(`@nature.freed_land_to_nature_share`, 1 − `@nature.freed_land_to_cheaper_food_share`): the share of the
  freed land that returns to nature, 0.5 (0.2 to 0.9, a judgment: land a smaller meat market frees may also be
  farmed for something else or stay degraded), and never more than what a second use leaves. The second use is a slot,
  at 0: land that stays in farming and makes food cheaper worldwide. No such price effect is modelled; when one
  is, it reads `freed_land_ha` × `@nature.freed_land_to_cheaper_food_share` and the species term gives that
  share up, in every diet model at once, because both shares are shared facts (the two may sum to at most 1; a
  test checks it and that every model's rows are the standard ones). At 0.5 and 0, half the land is in neither:
  a price effect would draw on that half first. The land per kilogram cancels in the species term. The reducer's own health is not part of this: it is
  the health row (`@diet_effects.health_dalys_per_kg_meat`); the money a household saves on meat is not counted.
- **Named threatened species, counted directly (conservation family, 11 December 2026).** Work aimed at named
  threatened species that changes no land use (eradicating invaders from islands, reintroductions) counts each
  species as the change it makes in the species' chance of extinction within 100 years, by Red List category
  (`@nature.extinction_chance_100y_cr`/`_en`/`_vu`/`_nt`: Bates et al. 2024's observed rates doubled for
  possibly extinct species, CR 0.30) × the share of that chance the work removes × the chance the work holds.
  The habitat path counts species lost with no time limit, so a threat removed for good is multiplied by
  `@nature.extinction_change_lasting_vs_100y` (2, 1.2 to 4, a judgment on Mooers et al. 2008's 500-year over
  100-year chances), in a fixed row `sp_horizon_factor`; the lasting chance is capped at 1, min(1, p₁₀₀ × the factor), by
  capping each `sp_chance_*` row at 1 ÷ the factor (audit of 11 December 2026, round 2); the model's own success and counterfactual rows are then
  judged over the same lasting horizon, and others' later work counts only the years it came sooner. One path
  per species: land whose species are counted directly has `hectares_protected` 0. First used by Island
  Conservation (template proposal 2026-12-11-conservation-direct-species-path).
- **Counted once:** climate-driven loss per tonne, habitat-driven loss per hectare or per kilogram. A model's
  land-use tonnes carry the tonne's term like any tonne and never the habitat term; the habitat term is never
  put into tonnes; neither is inside S, P or R below, which are what nature does for people.

**What an intact hectare does for people (conservation family).** Beside its carbon (the tonnes) and its disease
risk (`risk_per_ha_year`), a hectare kept from conversion counts for what its ecosystem does. The unit is the
**intact hectare kept**: hectares of lasting loss avoided × the intactness a conversion destroys
(`@ecosystem.intactness_lost_*`, GLOBIO 4's mean species abundance: 0.725 for intensive crops or pasture, 0.668
extensive, 0.576 logged or planted forest). Per intact hectare, from shared facts only (facts/ecosystem.json):

```
S  eco_service_dalys_per_intact_ha    pollination: 27.0M healthy years a year if all were lost (Smith et al. 2015)
                                      × discounted years counted ÷ 7.28bn intact ha left × the hectares' weight   (DALYs)
P  eco_partial_uov_per_intact_ha      chance some services collapse worldwide by 2050 (10%, a judgment)
                                      ÷ intact ha lost by 2050 × 2.3% of world income (World Bank 2021)             (uov)
R  eco_amazon_uov_per_intact_ha       share of the Amazon's tipping risk clearing drives (0.5) ÷ hectares across the
                                      threshold's range (80M) × dieback damage (Lapola et al. 2018)   Amazon ha only (uov)
value = S + κ × (P + R),  κ = @ecosystem.fragility_marginal_vs_average = 1 (0.9-1.1)
```

- Each breakdown term has one form: a chance, spread evenly over the hectares whose loss would cause it, times the
  harm if it happens. κ says how much worse the next hectare lost is than the average of the hectares the term
  spreads its chance over (a fact, not a slider). It is 1 (audit of 8 December 2026; round 1 had 1.4): P and R
  already spread their chance over the hectares still to be lost, and over that stretch the concave
  biodiversity-function curves are nearly straight (0.97 on a power law with exponent 0.26 from today's
  intactness of 0.56 to 0.51 in 2050); 1.4 compared the next hectare with the average since an untouched world.
  The row stays so the structure shows. It never multiplies S, the measured service.
- P spreads the World Bank's scenario over land hectares only, although it includes sea fisheries and native
  timber, and part of the intactness lost by 2050 is lost to warming: a stated simplification that counts a land
  hectare's share high by a factor no source gives. Its 2.3% is the report's own (The Economic Case for Nature,
  2021, p. xi and section 4.3).
- Income losses are valued as a share of income × people (2.26). The rows are fixed in every conservation model
  (src/engine/templates.ts reads); a model sets only its hectares, what they would become, its Amazon share, its
  pollination weight and which of the two richness figures its land takes.
- **No existential term.** The first build had a third term X, a chance that ecological breakdown ends humanity's
  future (`$eco_catastrophe_chance`, a third of Ord's 1 in 1,000 for other environmental damage). The owner
  dropped it in round 2: the fragility part that is judged is no longer a reader's slider, and nature's weight on
  the site is the species slider.
- At the defaults a remote Amazon hectare's services are worth about 0.04 healthy years on top of its carbon and
  disease risk (S 0.020, P 0.007, R 0.012); the species it holds, 0.39.

**Tipping events (work that changes their chance directly).** A tonne carries its share through the 0.10 factor
(2.5): permafrost's 8.4% and 1.6% for AMOC and sea-level deaths (`@climate.tipping_tail_deaths_vs_heat_deaths`,
derived from the facts below: 10% × 40% ÷ 0.6°C = 6.7 points of AMOC chance per °C × 17.1M deaths, and 0.13 m
× 2.9M deaths per metre, per °C, × 4.5e-13 °C a tonne, over 4.33e-5 heat deaths a tonne; round 1 typed 2%). A model of research on cooling the planet (SilverLining) counts the deaths in channels of its own, from
facts/earth_systems.json: AMOC collapse (10% by 2100, 3-40%; 17.1M deaths if it happens, Rethink Priorities'
count; × the share of the chance cooling removes), sea-level displacement (2.9M deaths per metre × 0.13 m per °C
× the cooling × the share of the years to 2100 it is held, `slr_share_held`), and, at `$climate_catastrophe_chance`, a catastrophe that ends the future (deaths, and the future
as lives that never start; the chance by 2100 spread over the years from a decision to use cooling, about 2040,
to 2100, since cooling cuts it only once used: `catastrophe_discount`). The share of that chance the cooling removes is the model's own cooling over the
warming expected by 2100 (`cooling_c ÷ @earth_systems.warming_by_2100_c`, 0.6 ÷ 2.7 = 22%) × a ranged judgment of how the chance moves
with that share (`catastrophe_cut_vs_warming_share`, 1, 0.3 to 2), credited through the
same chance of use and share of the decision as the heat deaths (`use_share_credited`); the first build's judged
30% (`srm_existential_cut`, no source) is gone. Only Rethink's death inputs are used, rebuilt by the site's
steps; its willingness-to-pay figures ($100k per DALY, a 2000x bar) are an evaluator's own conversion and are
not. Its "albedo" and "warming-induced emissions" pathways are warming, already in the cooling or the tonne.

**Who owns what (each effect counted exactly once):**

| Effect | Counted in | Not in |
|---|---|---|
| Warming deaths, with the feedbacks climate models capture (albedo, sea ice, the AMOC's effect on temperature) | the tonne (`tco2e`) | anything per hectare |
| Permafrost feedback, and about 1.6% for tipping-event deaths | the tonne, through `@climate.tipping_feedback_vs_heat_deaths` | the heat channel of a model with tail channels: it takes the 1.6% back out (`heat_tail_excluded`; the factor scales the tonne's species term too, about 0.04% of SilverLining's result, left because the split would need the heat-death value a model row may not read, INV-2b) |
| AMOC famine and monsoon deaths, sea-level displacement deaths | the tail channels of models that change their chance directly | ecosystem P, R |
| Sea-level property damage | the tonne's damage beyond deaths (`@climate.nondeath_damages_vs_deaths`) | the tail channels, which count deaths only |
| Lost output, its persistence (growth effects), storm and flood damage to property | the tonne's damage beyond deaths (`market_damages_vs_deaths` × `growth_persistence_multiplier`) | ecosystem P (a collapse of services, per hectare), the tail channels |
| Deaths by other routes than heat (children's undernutrition, malaria, diarrhoea, conflict, storms and floods) | the tonne's damage beyond deaths (`other_damages_vs_deaths`) | the tail channels' AMOC famine (a collapse, not gradual warming); the pandemic step (disease from habitat loss). The conversion multiplies the tipping factor's 1.6% for AMOC and sea-level deaths by the damage beyond deaths too, so famine and flood deaths there take the 0.25 again: about 0.4% of a tonne's heat value, left (below materiality) |
| Amazon dieback: carbon released | the tonne (Dietz: +0.1%, inside the 0.10's range) | ecosystem rows |
| Amazon dieback: lost services, rain and income | ecosystem R only, per Amazon hectare, with the land-use share applied; the climate-driven share is not counted per tonne (a stated exclusion, below materiality) | the tonne, the tail channels |
| Boreal forest, coral reefs, other biomes | not counted: `eco_other_biome_uov_per_intact_ha`, a row at 0 | |
| Pollination's health loss | ecosystem S | P (the World Bank's income loss only) |
| A collapse of some services worldwide (income) | ecosystem P | climate |
| Disease from habitat loss | the pandemic step (`risk_per_ha_year`) | ecosystem rows |
| **Species lost to warming, for their own sake** | the tonne: the species term of the `tco2e` conversion, × `$species_existence_value` | per hectare, per kilogram; S, P, R |
| **Species lost to habitat conversion, for their own sake** | per intact hectare kept (`species_kept`, conservation) and on the freed farmland that returns to nature (`freed_land_to_nature_share` × `freed_land_ha` × `habitat_species_per_freed_ha`, diet models), × `$species_existence_value` | the tonne (a model's land-use tonnes carry the climate term only); S, P, R |
| **Named threatened species kept by work aimed at them, for their own sake** | the direct-species path (`sp_species_kept`, conservation), × `sp_horizon_factor` and `$species_existence_value` | the same land's hectares (`hectares_protected` 0 there) |
| **Farmland a diet change frees** (`freed_land_ha`, diet models) | one stock, shared out by shared facts: the share that returns to nature (`@nature.freed_land_to_nature_share`, 1) carries the species term above; the share that stays in farming and makes food cheaper (`@nature.freed_land_to_cheaper_food_share`, 0) is the slot for a later world-food-price effect, not built; the two sum to at most 1 | the same hectare in both; the eaters' own health (the health row, `@diet_effects.health_dalys_per_kg_meat`) |
| What people would pay to keep species (their own welfare from knowing species exist) | not counted separately: it is the source of the slider's default, so counting it again as wellbeing would double count | wellbeing branches |
| Ecological breakdown that ends the future | not counted (dropped by the owner, round 2) | |
| Climate breakdown that ends the future | `$climate_catastrophe_chance` (Ord's 1 in 1,000) × the share of warming the work removes; no ratio of survivable catastrophes, which are the tail channels | |
| A measured local service (water, fisheries or farm income) | the model's own livelihoods or health branch, with the pollination weight 0 for those hectares | ecosystem S |
| "Biodiversity and water" in `unmodelled_benefits_adj` | removed where the branch is added | |
| Resilient food after an AMOC famine | not added; if it is, it reads the same AMOC facts | |
| Wild animals' own welfare | 0: the sign is unresolved (issue #33). Brian Tomasik argues that habitat loss mostly reduces wild-animal suffering, since most wild animals are small, short-lived and die soon after birth; critics answer that the net welfare of wild lives is "unproven and unprovable", and Wild Animal Initiative treats it as an open research question. So keeping habitat counts neither for nor against on this score, and species count as species, not as animal-years | the species term |

Least grounded, said on the rows: the species slider's default (stated payments, the adding-up divisor), the
species per hectare (a rule of thumb, with two judged richness weights) and per kilogram (one LIFE ratio per
meat whatever the country, only the mix is the country's; half the freed land taken to return to nature, after
a judged 20 years), the vertebrate-to-all-species step, the chance per hectare
(P and R spread a judged chance evenly; if collapse depends on a few places the value is concentrated there; P
spreads a scenario with sea fisheries in it over land hectares), the cut in the climate-catastrophe chance per
share of warming removed,
deaths in a regional collapse (none sourced, none counted), and the share of the AMOC's chance cooling would
remove. Facts, sliders and the conversion: scripts/_ecosystem-earth-systems.py, then
scripts/_species-intrinsic-value.py. Not built yet: a stabilisation-fund idea model, an ice-sheet organisation,
marine intactness and marine species (no unit sourced), LIFE's species per kilogram by country (only the meat
mix is the country's) and for dairy, eggs and fish, the feed and pasture of welfare reforms (cage-free hens eat more), what less demand for meat does to the
world's food prices (the slot above), and other intrinsic values.

## 3. Invariants

Each is a test over the built library (`buildLibrary`, as scripts/summaries.ts loads it). Put them
in src/engine/normalization.test.ts, plus a report mode (`tsx scripts/normalization-audit.ts`)
that prints every violation, so they can land before all models pass (with an allowlist that only
shrinks).

| # | Invariant | How to test |
|---|---|---|
| INV-1 | Every ranked model reports in a ranked unit: `uov`, `daly`, `wellby`, `ced` or `tco2e`. | For each model with an `output` that `rankingPlan` can pick: `output.unit ∈ RANKED`. |
| INV-2 | The headline is the native result times the unit's standard conversion, and nothing else converts. | (a) `headline(m) === compute(m)[output] × evaluate(headlineConversion(unit))` for every model, both views, times in our view the estimate's age factor `(1 + $estimate_age_discount)^−age` (2.11), and `bottomLine(m).common` (what `#id` reads) the same number in units of value. (b) No row's `assumptionDeps` contains a cross-cause rate (`chicken_vs_person`, `daly_per_sad`, `daly_per_wellby`, `sads_per_animal_spared`, the climate rates), and `uov_per_daly` only under INV-5. The one sanctioned model input to a conversion is a row the unit's `to_common` names by fixed id (`tco2e`: `air_pollution_weight`, 2.5): in an `ours` section, with no shared assumption feeding it. Bridges are exempt (2.6): a row in an `ours` section whose formula is exactly `<input> * (<to_common of its unit>) / (<to_common of the output unit>)`, which the output unit's conversion cancels; WELLBY models' `wellbys_from_uov = uov_valued_outside_wellbys / ($daly_per_wellby * $uov_per_daly)` is one (2.3, INV-17). Rows a bridge reads besides its input follow the conversion-row rule. (c) **One consistent way**: no evaluator's own conversion moves our headline. Every input row on the path whose label names a conversion (exchange rate between outcomes, value of a death, depression scale to health, cash benchmark, pound/euro rate, time discount rate) is moved ×1.25 in our view; the headline must not move. Rows reading the shared version are formulas and pass; a rate applied and undone cancels and passes. Checked false positives (measurements) are waived with reasons. |
| INV-3 | Every animal model passes through the species step, once per species, from the shared table. | Money movers (`beneficiaries: "destinations"`) are exempt: their destinations take the step. For `unit = ced`: the model declares `output.species` (e.g. `["chicken","pig"]`). For each, a row `ced_<s>` exists, its formula equals the template for its source (`aim` or `raw`) after whitespace normalisation, it reads `@welfare_ranges.<s>_vs_chicken`, and it is upstream of the output. No other row reads `@welfare_ranges.*` or `@aim_sads.*`, and a `ced_*` row whose days come from a SAD row reads `$rp_species_weights` (the raw template is for days of pain counted directly). Every path from a row whose unit is SAD or days of pain to the output passes through a `ced_*` row. |
| INV-4 | No literal stands in for a shared number. | An input row whose value is within 0.2% of a fact's or assumption's low/best/high (0.003355 for `@cash`'s 0.00335) and whose label resembles the shared label, or uses one of its synonyms (ln(consumption) or a doubled income for `$uov_per_ln_consumption`; a DALY or disability weight, "(DW)", for the GBD weights; GiveDirectly's cost-effectiveness or a cash benchmark for `@cash`), must be a formula reading the fact, with the evaluator's literal in `published`. Facts made from identical labels (facts/givewell_common.json, staff_pay.json) match only rows with that label (the sheet's wording, in `source.quote` where the fact's own label has been rewritten), on their best value. Also: no formula contains a constant equal to a fact or assumption value (distinctive, or under a close label; exponents and one- or two-digit constants under labels only loosely alike are arithmetic). |
| INV-5 | The evaluator view uses the evaluator's own rates. | For every model with an `evaluator`, every non-toggle assumption read inside layer E is either pinned in `evaluator.assumptions` or has a default equal to the evaluator's value (check: `expected` still reproduces when the assumption is moved ±50% in the charityevals view only). |
| INV-6 | The evaluator's bottom line reproduces. | Model declares `output.native` (the native row). That row, or its direct inputs, carry `expected`; `scripts/check.ts` already checks `expected` in the evaluator view. |
| INV-7 | Our rows are visibly ours. | Every row strictly between `output.native` and `output.row` is in a section of kind `ours` and has no `expected`. Every row upstream of `native` is in an evaluator section. |
| INV-8 | One view, one set of numbers. | `headline(m, av, {}, "evaluator")` converts with `viewAssumptions(m, av, "evaluator")`, not `av` (fails today: see 4.2). |
| INV-9b | Benefits over several years are discounted. | Each input on the path whose label counts years a benefit lasts (years of change/impact/benefit/funding, number of years, duration) is moved ×1.25 at a 0% and an 8% rate: if the headline rises by the same factor at both, the years are summed at face value. |
| INV-9c | Later-years benefits move with the discount rate. | Each row on the path labelled as a later benefit (development effects, long-term income, a present value of lifetime benefits, the share coming through income increases) or reading `@givewell_shared.income_to_mortality_value_ratio`, that reads no other such row and isn't computed at the rate itself, is moved ×1.1 at the default rate and at 1%: its share of the headline must differ. A figure typed in at GiveWell's 4% gets an `*_at_shared_values` row (scripts/link-givewell-shared.py `later_benefits`; November 2026: 38 GiveWell models, The Life You Can Save's dispensers, HLI's GiveDirectly). Waived with reasons: a same-year gain under a long-term label, a share of a value already discounted. |
| INV-5b | Every evaluator pin is read. | Each key of `evaluator.assumptions` is read by some row or by the unit's conversion; an unread pin is a lever the model should read or dead weight. |
| INV-9 | Shared levers reach every model they apply to. | Models declare `mortality: true` / `multi_year: true` (lint suggests them from keywords: death, mortality, years of impact). Declared mortality → reads `$life_value_multiplier` (so `$daly_per_child_death`); declared multi-year → reads `$discount_rate`. |
| INV-10 | Each slider moves exactly the models it should, in the expected shape. | Property test at defaults (a money mover, `beneficiaries: "destinations"`, takes no shape in the sliders its destinations read): every `ced` model's headline is linear in `$chicken_vs_person` and in `$daly_per_sad`, and independent of `$uov_per_daly`, `$daly_per_wellby`, `$uov_per_ln_consumption`; every non-animal model is independent of `$chicken_vs_person` and `$daly_per_sad`; WELLBY models, with the deaths they value outside their WELLBYs held at 0 (INV-17 checks those), are linear in `$daly_per_wellby` and independent of `$uov_per_daly`; climate (`tco2e`) models are linear in `$deaths_per_tco2e` and `$daly_per_child_death` and independent of `$uov_per_daly`. Every bridge's input (2.6) is held at 0 for the output unit's expectations, and the part it brings in moves as a model of its own unit would. |
| INV-11 | No evaluator-internal exchange rate survives in our view where a shared one exists. | Every evaluator's model (Ambitious Impact's only until 2026-11-02). Every row on the path to the output whose label states an income-to-DALY rate, a value of a death averted (DALYs or years of life per death), a value of a stillbirth averted or a pound/euro exchange rate reads the shared version (`$uov_per_ln_consumption`, `@moral_weights.*`, `@givewell_shared.uov_per_stillbirth`, `@fx.*`), itself or through a row it is computed from. |
| INV-12 | Money moved and career changes are valued one way (2.8). | Every model (not variants) whose native unit or a row on its path names money moved, raised, influenced, affected or shifted, a leverage ratio, a gross multiplier or EA donations reaches its output through `moved_dollar_value` with one of the two shared formulas; every shared row it has (src/engine/moved-money.ts) has the shared formula word for word (`prior_dollar_value` the one for the model's cause); `moved_dollar_net_value` is on the path unless the result is already counterfactual dollars of effective donations (CEARCH); no other row on the path reads `prior_dollar_value` except as `(moved_dollar_value - prior_dollar_value)`; every row on its path stating an organisation's chance of success reads `@meta.success_chance_new_org`. A row on the path about career changes needs `career_change_value` with the shared formula. The net, shifted and career formulas each multiply by `mobiliser_share` (2.24); a result already in counterfactual dollars, and a cost valued at `prior_dollar_value`, multiply by it in the model's own row. `donor_cost_share` reads no money moved (`new_money_share`, `moved_per_dollar`, `*money_moved`, `*informed_money`): the donors are under the share, not co-funders. A charity's own fundraising (Ansh) and GiveWell's value-of-information sheet (IDinsight) are waived with reasons. Tiny-model checks in src/engine/model-refs.test.ts. |
| INV-2d | No literal times a lever. | Every formula row on the path is split into its product and quotient chains and its function calls' argument lists; a chain holding both a non-toggle shared assumption and a constant outside lint's allowed literals (`8 * $life_value_multiplier`, `0.005 * $discount_rate / 0.04`, `pv_annuity_due(1, $discount_rate, 5)`) is flagged: the constant reads the shared fact (evaluator's figure in `published`) or becomes its own labelled input row, where INV-2c, INV-4 and INV-13 see it. Late October 2026: 437 rows in 100 models, GiveWell's moral weights typed beside the lever (now `@moral_weights` bands and GiveWell's curve by age, the sheet's figure in `published`), old per-staff columns and 2018/2019 units, `ln(2)` written as a number. |
| INV-13 | Same concept, same value across models. | Rows on the path (not variants) whose label names one of a curated list of concepts several evaluators state (resource sharing, treatment costs averted, investment of income gains, years long-term gains last, wage gain per IQ point, value of government / Global Fund / Gavi money, income-to-mortality ratio, value of a year of contraception, of a stillbirth, indirect deaths per diarrhoea death, household spillover of therapy, pledges kept, depression per PHQ-9 point) read the concept's shared fact, the evaluator's figure in `published`. A place or year the facts don't cover is the only reason to differ, recorded as a waiver with the reason. Late October 2026: 81 rows; deworming's 10% investment share became a fact, the true copies in SoGive's and Ambitious Impact's models read `@givewell_shared` (the 18 INV-4 waivers for them are gone), GiveWell's 2022 water sheets take the current 20% treatment costs averted. |
| INV-14 | No house constant without a shared fact. | Input rows on the path (not variants), grouped by whose figure it is (SoGive's copies of GiveWell's sheets count as GiveWell's), label (places and "overall" dropped) and value: a group in five or more models is a constant copied by hand and becomes a shared fact every copy reads. Round structural numbers (lint's allowed literals) and numbers that define their row (an arbitrary donation's size, a "10x bar" of 10) are exempt. Late October 2026: facts/givewell_common.json (298 figures, read by 2,275 rows in 118 models) and facts/staff_pay.json (our staff-pay defaults by kind of work and two charities' own shares, read by 487 rows); no value changed. |
| INV-16 | Side sheets never rank; the ranked column is the grant's. | Every model the rankings use has at most one row on its path that reads like a value-of-information or decision sheet (future funding bar, CE of reallocated funding, value of information, probability the decision changes, P(… x cash)); and where its native row's label names a place in parentheses, the model's name, id or title names that place too when it names any. Complements `isSideSheet` (title and template) in src/engine/ranking.ts. |
| INV-17 | Deaths in WELLBY models don't move with the WELLBY rate. | A WELLBY model that values a death (a row on the path reads `@moral_weights.*` or `$life_value_multiplier`) values it in units of value in `uov_valued_outside_wellbys` and converts it only in `wellbys_from_uov`; by computation, the deaths' part of the headline doesn't move when `$daly_per_wellby` moves, and the rest (every bridge's input at 0) doesn't move with `$life_value_multiplier`. Any other model with a bridge from uov values its deaths only upstream of that bridge. |
| INV-18 | Past averages, and only past averages, read the charity's next-dollar figure (2.10). | Every model with an output has `estimate_basis` (variants inherit it). `past_average`: a row on the path to the output reads `@next_dollar.<charity>`, halving it lowers our headline, and that row has `published`. `marginal` and `unit_cost`: no row reads a next-dollar figure. |
| INV-19 | An estimate counts less by its age, in our view only (2.11). | Every model with a result in common units has `source.published`. With the models it reads live (`#id`) held at their values at 0, its headline at the slider's default, 10% and high end is its headline at 0 times exactly `(1 + d)^−age`, age from `source.published` to `common.estimate_age_as_of`; its evaluator view, destinations included, is the same at every setting. |
| INV-20 | Lives near and far are weighed by where they are, in our view only (2.13). | Every model with a result in common units has `beneficiaries`: shares by ISO alpha-3 codes in facts/countries.json (and `"world"`) summing to 1, `"world"`, or `"destinations"` when it reads models live. With `$home_country` = 0 at 50% and 90%, and with homes United States, Nigeria, India and the United Kingdom at 0%, every headline is exactly its headline with neither. At 50% a step with each of those homes, live reads held, the headline is the unweighted one times Σ share × (1 − d)^steps worked out country by country (1 for "destinations"); the evaluator view never moves. |
| INV-21 | Missing outcome data: one rule for every model, in our view only (2.12). | Every model with a result in common units is classified: charityevals' own by their `missing_data_adj` rows (and no `missing_data` field), every import by `missing_data` (own or inherited) with a reason and no row reading `$missing_data_discount`. At 1 nothing moves (an import's factor is exactly 1; an own build's headline equals its headline with every marker at 1). With live reads held, an import's headline at the default and 10% is its headline at 1 × (1 − thin_share × (1 − d)); the evaluator view never moves. |
| INV-22 | Mobilised resources take the mobiliser's share, once (2.24). | Every model with a result in common units. Only the row `mobiliser_share = $mobiliser_share` reads the setting. (a) Reach: every `*moved_dollar_net_value`, `*shifted_dollar_value` and `career_change_value` row on the path reads it; in a charityevals model with a win (a `*p_success` row, a `@reform_speedup.<kind>` fact, or a share classed win or research) every used share (`attribution_share`, `<branch>_attribution_share`) reads it or carries `"credit": "delivery"`; every imported model declares `mobilised`, and reads it on the path if true. (b) Once, the models read live held: the headline at the default, half and a quarter of the share lies on a straight line, and the part of the headline behind each mobilised row and each cost of mobilised resources (`*compliance_uov`, `*public_cost_uov`) halves exactly with the share. (c) A model with an evaluator view that reads it pins it to 1, in a row of an ours section, and its evaluator headline doesn't move (the evaluator view reads other models at 100% too). (d) A model that mobilises nothing, and a delivery share, read none. (e) No headline breaks at the slider's low end (5%). Models not yet wired are INV-22's entries in src/engine/normalization-allowlist.json, a list that only shrinks. Tiny-model checks in src/engine/normalization.test.ts; src/engine/mobiliser-share.test.ts holds every headline at 100% and over the slider's range. |
| INV-23 | An import that credits a won policy or commitment counts its kind's years (2.9). | Every imported model (not variants) classed mobilised with a result in common units and a row on the path whose label names a chance of success or of the change coming anyway, a commitment or pledge, years brought forward or sustained, or a duration of impact: a row on the path reads a `@reform_speedup.<kind>` fact (the years the kind of reform comes earlier), and the evaluator view is the same with every `@reform_speedup` figure doubled. Waived with reasons (`WON_REFORM_WAIVERS`, src/engine/invariants.ts): outreach, services, pilots, technical assistance and money moved that credit no reform for a number of years. charityevals' own builds read the kind's fact through their templates. |
| INV-25 | Lives that never start are weighed where they are read, and never in the evaluator view (2.25). | Every row marked `never_started` is read by a row on the path; no row reads `$never_started_weight` itself; a row reading a piece of the lives a result adds (`$descendants_*`, `$newborn_*`, `$animal_dalys_per_person_year_*`) also reads `$lives_added`; the evaluator headline is the same with the weight, the pain-free setting and the switch off and on, unless the model pins the weight. |
| INV-24 | Side-effect rows are tagged (2.16). | Every row on the path whose label or id names excluded effects, a spillover, additional benefits or GiveWell's supplemental intervention-level adjustments (not leverage, funging, costs, downsides or corrections for inflation and exchange rates; not a total of benefit streams that reads development effects) carries `side_effect`, reads a tagged row or is read by one. November 2026: 25 imports tagged (GiveWell's excluded-effects totals or, where a total holds development effects, its components; HLI's and SoGive's household spillovers, split out where folded into a total). |
| INV-28 | A cage-free or broiler-commitment branch counts its compliance cost (2.21). | Every model with a result in common units (not templates or variants, ideas included) and a row on the path to its output that reads `sad_factors.sads_per_hen_year_cage_to_aviary` or `_enriched_to_aviary`: a row on the path reads a shared hen cost (`cage_free_cost_per_hen_year_eur`, or a law's or import rule's cost of the same change); one that reads `sads_per_broiler_bcc` or `_space_only`: a row reads `compliance_costs.broiler_ecc_cost_per_bird_eur`. Waived with reasons in `PLEDGE_COST_WAIVERS` (src/engine/invariants.ts). |
| INV-29 | A charity's figure is read at its lead evaluator (2.8). | Every `#owner:charity` reference in every model names the evaluator the charity's page and the rankings lead with (`primaryModel`), unless the reading model is of that evaluator itself (owners.json `charity`, else the owner's id), which reads its own figures for the charities it recommends. Probe test in src/engine/normalization.test.ts. |

Engine changes these need: unit `ced`; assumptions `chicken_vs_person` (stored 0.332),
`daly_per_sad`, toggle `rp_species_weights`; `output.native` and `output.species` in the
schema; section `kind`; `published` allowed on formula rows (evaluator view uses the number), so a
row can read a shared fact in our view and keep ACE's literal in theirs; `headline` and
`bottomLine` convert with view assumptions.

## 4. Audit

### 4.1 Animal welfare (all 14 models)

"HY" = healthy years per $1,000 today. Rebase factor = what INV-3 does with RP weights, *if* AIM's
chicken weight is 0.332 and shrimp 0.199 (unconfirmed).

| Model | Native outcome, species | Path today | Breaks | Fix | Effect |
|---|---|---|---|---|---|
| Animal Welfare Observatory | SADs; broilers (ECC 0.64/bird), hens (enriched→cage-free 3.05) | SADs × 0.0011 × 1 | 3, 4 (0.64, 3.05 literals; facts exist), 7 | `ced_chicken` row; read `@sad_factors` | none (23.5) |
| Aquatic Life Institute | SADs; shrimp, **0.0973 SADs per shrimp stunned** (ACE "SADs Estimate!B16") | same | 3, 4 | `ced_shrimp`; shared SADs-per-shrimp-stunned fact | 529 → 83 (rebase); → 25 with SWP's 0.00452/shrimp; → 3.8 with both. Evaluator view stays 529 |
| Çiftlik Hayvanlarını Koruma | SADs; hens 17.486 | same | 3, 4 | `ced_chicken`; `@sad_factors` | none (59.4) |
| Dansk Vegetarisk Forening | SADs; meals, mixed species, 2.58 SADs/meal | same | 3 (no species split), 4 (above shared high of 1.72) | meals → species → `ced_*`; interim shared 0.902 | 19.8 → 6.9 (shared meal factor); species split unknown |
| Good Food Fund | animals spared (our bridge from people reached) | × 22.4 SADs/animal (DVF ratio) × 0.0011 | 1, 3, 7 | bridge to meals or animals by species → `ced_*` | 4.1 → 1.6 using 8.7 SADs/animal (0.902/0.104, Sinergia/SVB); species split further |
| Shrimp Welfare Project | SADs; shrimp (0.00452 stunned; 0.22, 0.33 farm) | SADs × 0.0011 | 3 | `ced_shrimp` | 64.3 → 10.0 (×0.156) |
| Sinergia Animal | SADs; hens 75%, pigs 25%, meals 0.1% | same | 3, 4 (17.49 literal) | `ced_chicken`, `ced_pig`, meals by species | hens none; pigs × 1.55 × 0.464 / 0.633 (AIM's pig weight, now sourced) |
| Sociedade Vegetariana Brasileira | SADs; meals 0.084 SADs/meal | same | 3, 4 | meals → species; interim shared 0.902 | 10.1 → 109 (shared meal factor) |
| The Humane League | SADs; hens (**7.93** cage→cage-free, 3.05 enriched), broilers 0.64 | same | 3, 4 | `ced_chicken`; `@sad_factors` | none from rebase; 80 → 176 if hens use 17.49 like Sinergia/ÇHKD (decision 3) |
| Wild Animal Initiative | papers (ACE) → our bridge → "pain days" for wild animals, mostly insects and small fish | treated as SADs, i.e. person-equivalent days, × 0.0011 | 3, 7; explainer says species is "part of this guess" | make the guess raw disabling days, split by species group (insects, fish, other), `ced_*` raw template | 0.36 → about 0.005–0.03 (estimate: × 0.332 × 0.04–0.27) |
| ACE 2016: Albert Schweitzer Fdn | years of farmed-animal life spared (all species) | × 28.9 (caged-hen SADs/year, Ambitious Impact's; the fact is gone since the models read `@sad_factors.sads_per_hen_year_cage_to_aviary`) × 0.0011 | 3 (every species and system = caged hen), 7 | split years by species from ACE 2016 calculators, per-species SADs per year of life, `ced_*` | down; size needs the split (fish and broilers dominate counts). 312 today |
| ACE 2016: HSUS | same | same | 3, 7 | same | down (cage-free hens part unchanged). 323 today |
| ACE 2016: ProVeg | same | same | 3, 7 | same | 3.6 today |
| ACE 2016: Vegan Outreach | same | same | 3, 7 | same | 29 today |

Inconsistencies across models, before any species question:

- **Same intervention, different SADs.** Shrimp electrically stunned: ALI 0.0973, SWP 0.00452 (21×).
  Meal replaced: SVB 0.084, Sinergia 0.902, DVF 2.58 (31×). Hen out of a cage: THL 7.93, Sinergia
  and ÇHKD 17.49 (2.2×). All are ACE's numbers, so the evaluator view keeps them; our view should
  use one shared fact per transition (facts/sad_factors.json already has them; **no model reads it**).
- **"Animals spared" → SADs**: 22.4 (Good Food Fund, DVF ratio), 8.1 (ACE 2016: 0.28 years × 28.9),
  8.7 (Sinergia), 0.8 (SVB). One quantity, four rates.
- facts/sad_factors.json, wellby_factors.json and moral_weights.json are not read by any model.

### 4.2 Global health (GiveWell) and HLI

| Set | Models | Path today | Breaks | Fix |
|---|---|---|---|---|
| GiveWell (hand-built + grant sheets) | 5 + 150 in `uov`, 1 in `daly`; ~100 location variants inherit | UoV ÷ 2 | **INV-8**: 19 iron/water sheets link GiveWell's 2.3 UoV/DALY to `$uov_per_daly` and pin 2.3 in the evaluator view, but the evaluator headline converts at our 2, so their DALY branch reads 15% high there. **INV-9**: about 15 sheets that value deaths don't read `$life_value_multiplier` (keyword scan; backlog A5 cleared some by hand); literal discount rates remain (backlog A3: Fortify 4.175%, One Acre Fund 6.5%, R4D 6%). INV-4: GiveWell moral weights written as literals (116.25262 in 33 sheets) where `@moral_weights` exists; fine where it is the sheet's own number with `expected`. | INV-8 engine fix (no change in our view). Declare `mortality`/`multi_year` and fix what INV-9 flags. |
| HLI | 4 hand-built + 3 grants, `wellby` | WELLBYs × 0.575 (since 2026-10-31: × 0.0653, 2.3) | **INV-9**: none reads `$discount_rate`; AMF-HLI's deaths don't respond to `$life_value_multiplier`. INV-4: `@wellby_factors` unused (literals). | Add both levers in our view, pinned in HLI's (decision 8). Link the literals. |

Nothing in global health changes the path to healthy years; the gaps are levers that don't reach
some models, so sliders move some charities and not their neighbours.

## 5. Decisions for the owner

1. **Species weights in our view: Rethink Priorities' medians relative to the chicken, for every
   species, replacing AIM's.** Recommend yes. It is what "chicken is the reference animal" means,
   it is one sourced table instead of weights hidden in each evaluator's SADs, and the evaluator view
   keeps AIM's. Cost: shrimp models fall about 6×.
2. **Store the chicken weight as 0.332, not as a multiplier of 1.** Recommend yes; formulas then say
   what they mean. The slider and URL are unchanged except the stored number (map old URLs).
3. **One shared SADs figure per physical change in our view** (hen out of a cage, broiler under BCC,
   meal replaced, shrimp stunned), with ACE's own number kept as `published`. Recommend yes, but
   first ask ACE why ALI's per-shrimp figure is 21× SWP's and why THL uses 7.93; if they differ for
   a real reason (baseline system, enrichment counted), they become separate facts.
4. **Wild Animal Initiative's pain days are raw, not person-equivalent.** Recommend yes: the animals
   are mostly insects and small fish and the 0.5 days are our guess. Add a species-group mix
   (judgment, with range). Its result falls 10–80×; it is already last, so the ranking barely moves,
   but the method stops being an exception.
5. **ACE 2016 models: species split, or out of the ranking until then.** Recommend showing them but
   not ranking them until split. They rank high (ASF 312, HSUS 323) on the assumption that every year
   of any farmed animal's life is a caged hen's.
6. **Species missing from RP's table.** Recommend cattle = pig ratio (1.55), turkeys and ducks =
   chicken, "farmed fish" = mean of carp and salmon (0.22), wild insects = black soldier fly (0.039)
   with bee and silkworm as range. Each a labelled judgment.
7. **Species uncertainty.** RP's intervals are huge (shrimp 0–1.149). Recommend using them in the
   uncertainty analysis, with no extra sliders: one slider, the chicken.
8. **HLI models get our value-of-life and discount levers in our view.** Recommend yes, pinned to
   HLI's in the evaluator view; otherwise "Lives" and "Timing" move GiveWell's AMF and not HLI's.
9. **The evaluator view converts at the evaluator's pinned rates** (INV-8). Recommend yes.
10. **AIM SADs version (2024–25 v1 vs 2026 v2).** Recommend recording it per model now, keeping each
    sheet's version in both views, and treating a move to v2 as a later, separate decision.

11. **Open (November 2026): should the next-dollar share depend on an organisation's growth, age or size?**
    No evaluator does this, and none of the published methods ties the ratio to age or size; only Open
    Philanthropy's log-returns prior makes it depend on how far spending has grown. Proposal: keep the one
    slider, and add, per past-average model, the organisation's spending at the start and end of the period
    the estimate averages over (B₀, B, from annual reports); under log returns the ratio is
    (1 − B₀/B) / ln(B/B₀), shown beside the slider's value, used only if the owner adopts it.
    **Decided 2026-11-02: not now.** One slider for every past-average model; revisit if an evaluator
    publishes evidence that the ratio depends on growth, age or size.

### Decided 2026-10-30 (owner)

1. Yes: Rethink Priorities' species weights relative to the chicken, in our view.
2. Yes: the chicken slider stores the chicken's weight itself (0.332); what readers see is unchanged.
3. Yes, as visible overwrites: our view uses the shared figure; the row is tagged "changed for
   consistency" and its info tip names the evaluator's own number and why we changed it.
4. Yes: Wild Animal Initiative's pain days get species weights like every other animal model.
5. Split the ACE 2016 models by species now (from ACE's 2016 sheets); unranked until split.
6. Yes: stand-ins for species Rethink doesn't cover, as recommended.
7. Yes: Rethink's ranges feed the uncertainty; the chicken is the only slider.
8. Yes: HLI models read the value-of-life and discount sliders in our view.
9. Yes: the evaluator view (used by our reproduction checks) converts at each evaluator's own rates.
10. Dropped: with one shared figure per physical change (3), the AIM version matters only as the
    evaluator's own number shown on overwritten rows.

### Decided 2026-10-31 (owner): one consistent way

The site never keeps an evaluator's own conversion, exchange rate or weight in our view where it has its own
version: the row reads ours (a shared assumption or fact), `published` or a pin keeps the evaluator's, and the
evaluator view still reproduces every `expected`. Every slider moves every model.

1. **Purely theoretical models.** A model of an idea written before any charity ran it (Ambitious Impact's idea
   reports) is `theoretical` and never ranks (decided 2026-11-18: an estimate of an idea says little about the
   charity running it; `ranks()` in src/engine/model.ts leaves it out). Every one an evaluator published is
   shown on the Ideas page (owner, 2026-12-01: the earlier rule, showing it only while a charity ran the idea and
   no model of its actual work existed, was meant for the rankings): AIM's estimate of an idea a charity took up
   keeps that charity as its `charity`, with `runs` saying what the charity does today (or what became of it:
   shut down, pivoted), and is never the charity's main model while a model of its actual work exists
   (`primaryModel` in src/engine/ranking.ts); an idea no charity took up gets a charity record of its own, as
   our idea models below, `theoretical` without `runs`. Ids are `<charity>-aim` (`-aim-<year>` for an older
   report of the same idea) and `source.published` is the report's month, the date the ideas backtest
   (evaluation/) takes as the idea's cutoff. inventory/ambitious-impact-models.json lists each with its model
   id. They are flagged "purely theoretical" on the model and charity pages and in the model lists. A charity with
   only theoretical models gets our own model of its actual work where it has operating data to build one from.
   *Our own idea models* (November 2026, build-idea-cea): an idea no charity runs yet is `theoretical` without
   `runs`, on a charity record of its own (the hypothetical new charity), shown on the Ideas page and never
   ranked, its charity record kept out of the lists of charities (llms.txt, similar charities; the full data files keep
   it, labelled an idea); its dollar is the new charity's first five years'
   budget (facts/new_charity.json), reached by the one shared chance that a new organisation succeeds (2.7), every
   branch thin. The lint's `idea` checks enforce it.
2. **Several programmes:** a kept model of a charity that runs more than one is weighted by funding share
   (`programs` with `weight_source`).
3. **AIM's co-founder and funding counterfactuals** are left out of our view (no other evaluator subtracts what
   the founders and the money would have done elsewhere, and it double-counts the comparison the ranking makes);
   founders' forgone pay is our staff-pay step.
4. **AIM's DALY-equivalents are decomposed** (scripts/aim-shared-rates.py): income at
   `ln(2) * $uov_per_ln_consumption / $uov_per_daly` per doubling (AIM's 1/2.3 or 1/2.5 pinned), each gain counted
   by its size per person (2.26, since 2026-12-02: a year of income spread thinly is one unit of log-consumption,
   1/ln 2 doublings), deaths at
   `@moral_weights.<age band> * $life_value_multiplier / $uov_per_daly`, the band matching the age of the death
   (GiveWell's 2020 moral weights by age: under five, 5–14, 15–49, 50–74; AIM's DALYs per death in `published`;
   a stillbirth at the shared `@givewell_shared.uov_per_stillbirth`, since 2026-11-02), every discount rate, AIM's fixed 4% for costs included, at
   `$discount_rate` (scripts/aim-shared-rates-2.py). No benefit grows with the economy in our view (Learning
   Alliance's 3% offset is AIM's only).
5. **INV-11** checks it.
6. **Money moved: one method** (2.8). Every slider moves every model, meta charities included: a dollar moved is
   worth its destinations' live results (`#model`), one share of new money, one value for where shifted money
   would have gone, one chance of success for a new organisation; career changes are the mirror of staff pay.
   CEARCH, The Life You Can Save and Better Futures Guide follow it; INV-12 checks it.
7. **Depression is anchored on the GBD disability weights.** The WELLBY rate is a slider, in healthy years
   per WELLBY (`$daly_per_wellby`, 0.0652815), whose default makes a PHQ-9 standard-deviation-year worth the
   same through HLI's WELLBYs as through `@depression` at any value of a healthy year (2.3); HLI's evaluator
   view converts at the GiveDirectly calibration (0.575, Kenya). Deaths in HLI models don't move with it (INV-17).
   Deaths in HLI models are valued with `@moral_weights` × `$life_value_multiplier` (AMF-HLI, Taimaka-HLI),
   AMF-HLI counts GiveWell's current deaths after leverage and funging and the middle of HLI's improving
   cases; household spillovers of therapy are counted in every StrongMinds model.

### Late October 2026: the checks that close the gaps (INV-2d, INV-13 to INV-17)

The owner's rule ("one consistent way") is now checked where the earlier invariants couldn't see: a constant
beside a lever inside a formula (INV-2d), one concept answered two ways (INV-13), a constant copied by hand
into five or more models (INV-14), an outlier with no stated reason (INV-15, retired on 15 November 2026: site text never compares), a side sheet or another
location's column in the ranking (INV-16), deaths in WELLBY models moving with the WELLBY rate (INV-17). The
allowlist stays empty; waivers are only checked false positives, each with its reason.

Ranked models that moved more than 5% (healthy years per $1,000, our view at the defaults; evaluator views
unchanged):

| Model | Before → after | Why |
|---|---|---|
| Sinergia Animal | 379.5 → 189.7 | past average × `@meta.marginal_vs_past_average` (2.9) |
| The Humane League (ACE) | 122.0 → 61.0 | the same |
| Animal Welfare Observatory | 26.3 → 13.2 | the same |
| Sociedade Vegetariana Brasileira | 23.6 → 11.8 | the same |
| Çiftlik Hayvanlarını Koruma Derneği | 17.3 → 8.6 | the same |
| Aquatic Life Institute | 1.88 → 0.94 | the same |
| Wild Animal Initiative | 0.0172 → 0.0086 | the same |
| Breast Cancer Now (SoGive) | 0.060 → 0.030 | the same |
| WHO guideline review (GiveWell, March 2025) | 33.7 → 49.3 | a death of unknown age at the shared over-five value (73.19), not the sheet's 50 (INV-2d) |
| UCL participatory learning and action (GiveWell) | 22.8 → 21.6 | post-neonatal and maternal deaths at the shared curve (100.7, 104), not 110 and 115 (INV-2d) |

Unranked models that moved most: Evidence Action syphilis screening 2.8 → 41.2 (an under-five death at 116.25,
not one staff member's 8), Evidence Action IFA Beta India 12.8 → 29.8 and Phase 2 1.6 → 3.3 (a doubled income,
a year lived with disability and a death at the shared values, not the 2019 sheet's units), New Incentives June
2019 7.2 → 14.1 (a death at 116.25, not 2019's 47.22), Centre for Pesticide Suicide Prevention skeleton 42.4 →
53.1 (suicides at the 15–49 band, GiveWell's 80% kept), GiveWell's 2022 water-quality sheets +17–18% (the
current 20% for treatment costs averted). The WELLBY slider's move to healthy years and the deaths in AMF-HLI
and Taimaka-HLI change nothing at the defaults.

## 6. Order of work

1. **Sources.** Get AIM's SADs sheet (species weights, intensity weights, v1 and v2) from AIM or ACE;
   confirm the chicken and shrimp weights; ask ACE about the ALI/SWP and THL figures. Write
   facts/welfare_ranges.json (table above) and facts/aim_sads.json.
2. **Engine.** Unit `ced`, renamed assumptions, `rp_species_weights`, `output.native`/`species`,
   section kinds, `published` on formula rows, view assumptions in `headline` (INV-8).
3. **Tests in report mode.** src/engine/normalization.test.ts and scripts/normalization-audit.ts with
   an allowlist of today's violations; CI fails only on new ones.
4. **Chicken-only ACE models** (AWO, ÇHKD, THL): add `ced_chicken`, link `@sad_factors`. No numeric
   change; proves the pipeline end to end.
5. **Shrimp** (SWP, ALI): biggest change. Publish with a short note on the method page.
6. **Mixed species** (Sinergia, DVF, SVB, Good Food Fund): meals and animals by species.
7. **Bridges** (WAI, ACE 2016): raw-days template; ACE 2016 out of the ranking until split.
8. **Global health and HLI**: INV-8/INV-9 fixes; finish backlog A3/A5.
9. **Explain it.** /method describes the four layers. Each model page shows a generated "how this
   reaches healthy years" block from layers A–C, and the assumption explainers for the chicken
   slider and pain-day rate stop saying AIM's weights are "assumed to build it in".
10. **Turn the allowlist off** once it is empty.

### Decided 2026-11-02 (owner)

- **Cage-free pledges kept: 77%, not 92%.** The Open Wing Alliance's 92% counts pledges, not hens, is
  self-reported, and covers only pledges already due. No tracker counts hens, so the best guess is North
  America's 77%, where the largest pledges are; range 38–96% unchanged. The reasoning is in the fact's
  explainer (`@sad_factors.commitment_fulfilment_cage_free`), shown on /data and on every model page
  that reads it. Effect: every cage-free model about 15% lower (HSUS 2016 746 → 637, Sinergia 190 → 166).
- **Old estimates count less (2.11).** A slider under Timing, `$estimate_age_discount`, 5% a year (0–15%):
  every model's result is divided by (1 + d)^age, age from its `source.published` to the data's as-of date
  (`common.estimate_age_as_of`, 2026-11-02, bumped when the data is refreshed). Our view only; a meta charity
  takes it on each destination and on its own estimate. The default is a labelled judgment: GiveWell's
  revisions are large but not directional. Effect: HSUS 637 → 391, still first; INV-19.
- **GiveWell's grantee-level adjustments: one figure, one sign convention.** GiveWell's sheets enter the same
  adjustment two ways: as a negative share they add (−5% within-organisation fungibility) or as a positive
  share they subtract (5%). Each standard figure is now one shared fact stored as a negative share of value
  lost (within-organisation fungibility −5%, non-funding bottlenecks −5%, false monitoring results −2% and
  −2.5% for malnutrition, change of priorities −2% and −1% for SMC); a sheet that subtracts reads its negative
  (`-@givewell_common.<id>`). Internal-validity adjustments are stored as multipliers (malaria trials 0.95, New
  Incentives 0.88, vitamin A and iron 0.8); a sheet that adds a share reads `@… - 1`. Typed-in copies of these
  standard figures (GiveWell's and SoGive's copies of its deworming sheets) read the facts too. Grantee-specific
  judgments (the END Fund's 10% false-monitoring risk, Deworm the World's 1%) stay each sheet's own. No result
  changes: every sheet still reproduces.


### Fixed 2026-11-02: the last leftovers of one consistent way

Each was an evaluator's own conversion left in our view, or a fact with no reader. Before → after: healthy years
per $1,000, our view at the defaults; every evaluator view still reproduces every `expected`.

- **A stillbirth.** Ambitious Impact's Opal Health counted 14.52 DALYs per stillbirth averted (GiveWell's older
  33.4 units of value over AIM's 2.3). It now reads the shared `@givewell_shared.uov_per_stillbirth` (21) ×
  `$life_value_multiplier` / `$uov_per_daly`, like its other deaths; AIM's figure in `published`. Every model that
  values a stillbirth reads that fact (GiveWell's syphilis, Liberia and Healthy Futures sheets already did); INV-11,
  now run on every evaluator's models, checks the label. Opal Health 22.0 → 21.8.
- **Household size: one figure per place** (facts/household_size.json, 2.7). The latest DHS Program survey's mean
  household size for the place (rural areas where the sheet counts rural households; a Nigerian state for New
  Incentives' state models; Botswana's 2022 census; GiveWell's own figure for IRD's Sindh districts). It replaces
  `@wellby_factors.household_size_psychotherapy` (StrongMinds' models now read Uganda's 4.7), GiveWell's per-country
  rural facts and its GiveDirectly-tab and India figures, and `@givewell_shared.household_size_nigeria_northwest` /
  `_bangladesh`. INV-13's `household-size` concept checks it. StrongMinds (HLI) 2.29 → 2.28, Friendship Bench
  2.75 → 2.80 (Zimbabwe 4.1, HLI 3.92), World Spine Care 1.09 → 0.98 (Botswana and the Dominican Republic, 2.4 other
  members, HLI's 3.33 for LMICs), GiveDirectly (Malawi) 5.81 → 5.72, New Incentives 4.13 → 3.98 (Northwest Nigeria
  5.9, GiveWell's 6.7; each state's page its own state, Lagos 1.80 → 1.63, Kano 19.6 → 19.5), Evidence Action water
  quality 11.6 → 9.51 (rural Kenya 4.2, Evidence Action's 5.2), Y-RISE desalination kiosks 26.8 → 22.7 (rural
  Bangladesh 4.2, Y-RISE's 5.0), DIL water vouchers 20.2 → 22.5. Rows where the size only calibrates GiveWell's
  GiveDirectly benchmark (which our view replaces with `@cash.uov_per_dollar`) read rural Kenya and move nothing.
  Still their own, with the reason waived: households measured in a programme's own participants (Village
  Enterprise's trial, GiveDirectly's Khongoni and Nampula surveys, PxD's farmers), single Indian states in
  Evidence Action's in-line chlorination sheet, and HLI's grieving household for AMF (part of HLI's value of a
  life, which our view replaces: it moves nothing).
- **Optionality never ranks.** Rice Institute's KMC sheet (GiveWell, 2023) adds 4.3× cash for the money GiveWell
  might later move to KMC elsewhere. Value-of-information and optionality sheets are side sheets, so our view
  counts the direct impact only (12.6× cash; GiveWell's 16.9× in `published`): 23.4 → 17.5. No other ranked sheet
  has an optionality or value-of-information component on its path.
- **Years after a grant are discounted from when they happen.** Evidence Action's two syphilis sheets discounted
  years 6–10 from year 0. Now ÷ (1 + rate)^5 for the grant period, and the government's counterfactual years
  from the end of its later scale-up; the Zambia (original) sheet also discounts the grant years, as the
  Zambia/Cameroon sheet did. 44.5 → 39.5 and 35.9 → 33.1.
- **Facts nothing reads, removed**: GiveWell's Grevillea and naira rates and givewell_common's naira rate (the
  rows read `@fx`), ACE's caged-hen SADs (the models read `@sad_factors`), AIM's 2024 shrimp weight and its
  pain-intensity ratios, the two climate cross-checks, the GBD mild-depression weight (kept in the PHQ-9 fact's
  note), and the across-causes moved-money mix with its facts (2.8). `@ace.dvf_animals_spared_per_meal` is
  Denmark's figure beside the shared Brazilian one (labelled so); neither moves a result (animal counts are
  context, SADs drive the result).

### Decided 2026-11-03 (owner): every programme is modelled

Every programme of every charity is modelled to the one scale: no partial coverage, no "unmodelled", no
"no comparable measure". The build-cea skills gained six families (domestic-services, humanitarian-relief,
medical-research, companion-animals, conservation, rights-advocacy; hospitals and hospices are direct-health
with illness in DALYs, or wellbeing, at the country's values), the bridges of 2.6 that let them count in
several units, and the missing-data step of 2.12 (first proxy rows, replaced on 2026-11-04 by a chain from the literature × the slider). Shared facts added for them:
`@united_states.consumption_per_person_2024` ($58,517) and `@united_kingdom.consumption_per_person_2024`
($32,412), household final consumption ÷ population, World Bank 2024, the base of a rich-country model's
ln(consumption) gain; `@united_states.ce_lowest_quintile_vs_all_2024` (0.446, BLS Consumer Expenditure
Survey 2024), the anchor for how far below the mean a social service's clients consume;
`@household_size.united_states` (2.4, BLS) and `@household_size.united_kingdom` (2.35, ONS 2024);
`@welfare_ranges.dog_vs_chicken` and `cat_vs_chicken` (2.4). Shared assumption added:
`$missing_data_discount` (2.12). A catastrophe's deaths (conservation's catastrophic-risk branch) are valued
like every death, by age band × `$life_value_multiplier`. (Superseded 18 November 2026 by 2.25: future
generations count times `$never_started_weight`.) Future generations need no slider of their own:
the years of healthy life a catastrophe would take from every later year (`@catastrophe.world_population_long_run`,
the UN's 2100 projection, × the share of the future lost) are discounted at `$discount_rate`, so the
discount rate is how much they count; its floor is 0.1% (was 0), so an endless future stays finite
(since 2.19 the discounted years of people not yet born: about 960 years' worth at 0.1%, 8 at the default 4%).

### Decided 2026-12-10 (owner): a charity's own staff's later careers are not counted

No charity's model counts the later work of its own staff (rule no-staff-alumni). No evaluator counts it
(GiveWell, ACE, HLI, Founders Pledge and Coefficient Giving don't; CAIS's field-building models count a programme's
participants, not its staff; AIM treats founder talent as what makes a charity succeed, not as a separate benefit),
and counting it only for catastrophic-risk organisations favoured them. The participants of a charity's own training,
fellowship or careers programme still count (the `fb_*` branch, careers models): they are what the programme is for.
The `fb_staff_*` and `alumni_*` rows, the cap and the shared staff facts are gone. Superseded:

#### Decided 2026-12-09 (owner, superseded 2026-12-10): staff of catastrophic-risk organisations who work elsewhere count at a small cap

Staff of AI-safety, biosecurity and nuclear-risk research and policy organisations who later do field work
elsewhere (a lab's safety team, an AI security institute, another evaluator) are counted, but only the
counterfactual career uplift the job causes (vs where they would otherwise have worked; the same logic as
the career-employer-value precedent), never their later work in full (credited to their next employer's
model: MECE), and capped. Rows `fb_staff_*` and `alumni_*` of the catastrophic-risk template
(templates/proposals/2026-12-03-catastrophic-risk-staff-alumni.md, adopted): people = spending over the
full cost of a work-year over the years each stays; `fb_staff_share_working` 0.10 (0.03 to 0.25) of their
later work-years; a wait; valued at the charity's own mix of areas, not the field's (the field's mix gave
+1,000% to +3,700% in idea models); `alumni_value = min(uncapped, alumni_cap_share × the model's value
before the route)`, cap 0.3 (0.1 to 0.5, judgment); only the missing-data step and the mobiliser share apply (the later employers pay for the work). Expected size +10%
to +50% of a model's result. Applied to the running research and policy organisations (verification audit
pending); idea models follow in their own reworks.

### Decided 2026-12-10 (owner): a species is worth 20,000 healthy years by default; Nature and climate in one group

`$species_existence_value` defaults to 20,000 healthy years (was 400), range 480 to 1.2 million, slider to 10
million. Money-based routes (what keeping a species costs, about 4; what people say they would pay, about 4,000)
are one family and cannot add up over 8.7 million species; routes that don't go through money meet near 20,000:
studies trading species against human health (UNEP GLAM weights, Subaşı et al. 2024, 3,198 people: about 16,000
to 38,000 a species when the question is a share of all species; LIME3, Itsubo et al. 2015, 6,400 people: 330,000
to 870,000 when it is about 100 extinctions a year; Pegg et al. 2024: 77,000 to 1.07 million; one named person
against a species, Woinarski et al. 2024: about 9), one healthy day per year of a species' unique evolutionary
history (6.36 million years: 17,400) and all other life together worth half of what the site counts for
humanity's extinction (about 19,000). The range runs from all other life at 1% of that (480) to as much with the
future at the 0.1% discount floor (1.2 million). The slider's note gives the quotes; docs/species-value-approaches.md
has every route tried, with ranges. The money anchors stay facts and in the note (2.28 above). Over the pool the
default comes to about 4,600 years of the high-income households' whole income: an intrinsic-value stance, not
a sum anyone would pay. One place: `SPECIES_DEFAULT` in scripts/_species-intrinsic-value.py.

The value group "Nature" becomes "Nature and climate" and sits after Animals, before Near and far and
Catastrophic risks; the climate settings join it (`$deaths_per_tco2e`, `$climate_heat_death_delay` from
Evidence, `$climate_catastrophe_chance` from Catastrophic risks). No result moves by the regrouping.
