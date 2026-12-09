# Which guessed animal numbers matter

The animal models on this site rest on many judgments: 1,191 of the 1,717 typed inputs in
`models/animal-welfare/` are judgments, against 397 observed figures and 129 estimates from a source, and
89 of the shared animal figures in facts/ (welfare ranges, suffering per welfare change, diet effects,
companion animals, farm laws) are judgments too. This note asks which of them matter, for the results and
for the decisions the results inform, and what research could pin those down. It is the analysis behind
the idea model `animal-welfare-estimates-charityevals` (an organisation that does that research).

Everything here is at Rethink Priorities' moral weights: a chicken's suffering at 0.332 of a person's,
each species by Rethink's welfare range. `npx tsx scripts/animal-voi.ts --draws 600` reruns it (several minutes; the
figures move as models and facts land). Checked 2026-12-03.

## How to read "matters"

Two measures, because a number can swing every result without changing any choice:

- **Swing**: how far one input, alone, moves a model's result from its low to its high end, in e-folds
  (ln of high over low: 2.3 is tenfold), summed over the 68 animal models (30 ranked, 38 ideas) it moves.
- **Choice value** (expected value of perfect information): a funder picks the best 1, 3 or 5 options by
  their expected result. If a class of inputs were known exactly, how much better would the picks be, and
  what share of them would change? The inputs are drawn jointly, each from a two-piece lognormal with its
  low and high as the 5th and 95th percentiles (a signed input, such as a harm, may go below zero; a share stays
  within 0 and 1). Three option sets: the 30 ranked animal models, our own
  17 ranked builds, and our 55 builds and idea models (this idea's own model among them) (what an incubator or a funder of new work chooses
  among). Models that read other models live (Rethink Priorities, Animal Charity Evaluators and the
  research and meta ideas) are worked out again in each draw, so they move with the figures they read.

An input that moves every animal charity by the same factor (how bad a day of pain is, how long a won
reform counts) has a large swing and almost no choice value within animals; it matters for how animals
compare with other causes, and for how much good the movement does, which is what persuades donors.

## What we found

### 1. The two numbers that decide animals against global health are value judgments

- **A chicken's suffering against a person's** (`chicken_vs_person`). The site's default (about 1/190 since December 2026, from what people pay for higher-welfare eggs,
  anchored on the 2026 SADs hen-year; it was a ten-thousandth when this was written) and Rethink Priorities' 0.332 were 3,300 times apart; the
  slider's range spans 40,000 times. Settled here by choice (Rethink's figure); research such as
  Rethink's Moral Weight Project informs it, but no study settles how much a chicken's experience counts.
- **How much healthy life a day of disabling pain costs** (`daly_per_sad`). The default, 10 hours, follows
  how health surveys weigh the worst human pain (a disability view); Rethink Priorities' hedonic range is
  48 to 240 hours. At Rethink's chicken weight this one number decides whether animal charities beat
  global health on this site:

  | A day of disabling pain costs | Global health portfolio | Animal welfare portfolio |
  |---|---|---|
  | 10 healthy hours (default) | 17.2 | 1.7 |
  | 24 hours | 14.0 | 4.0 |
  | 40 hours | 10.4 | 6.7 |
  | 60 hours | 6.1 | 10.0 |
  | 107 hours (animal-focused values) | −3.5 | 17.9 |
  | 240 hours | −26.6 | 40.0 |

  (Years of healthy life per $1,000, the cause portfolios the site's meta models read. Global health
  falls as pain counts more because the people it saves eat farmed animals: the side effect at its default
  weight.) The crossover is about 50 hours. Part of this is empirical (how intense "disabling" pain is in
  the Welfare Footprint definitions, how people trade time against severe pain), but most of the gap
  between 10 and 107 hours is whether pain counts by how bad it feels or by what it stops you doing.
  Research can sharpen it, not settle it.

### 2. Within animals, the species weights and the suffering per welfare change decide the choices

Knowing every shared animal-science input exactly would change about a third to two fifths of a funder's picks:

| What is known exactly | Ranked charities, top 5 | Our builds, top 3 | Builds and ideas, top 5 |
|---|---|---|---|
| Species welfare ranges (fish 0.0015 to 1.6 of a chicken, shrimp 0.0015 to 3.5, insects) | +4.0%, 23% of picks change | +11.2%, 22% | +14.1%, 23% |
| Suffering per welfare change (cage to aviary, broiler standards, stunning, 30 more) | +1.8%, 17% | +3.0%, 14% | +7.7%, 19% |
| Diet change: meals replaced, production response | +0.7%, 9% | +1.1%, 5% | +3.7%, 15% |
| Pledge fulfilment (cage-free 38% to 96%, broiler 15% to 50% when run; the fact is now 8% to 40%) | +0.2%, 10% | +0.3%, 3% | +0.5%, 11% |
| How long a won reform counts (1 to 20 years) | +0.6%, 14% | 0, 0% | +0.1%, 8% |
| All of the above | +4.4%, 39% | +17.6%, 31% | +19.7%, 41% |

(600 joint draws. Each class is varied with the other inputs at their best guesses, so the rows don't add up,
and a class alone can score above all of them together. A funder spreading money over many grantees gains
less than these top-five figures: a funder's best ten ranked charities would gain 1.6%, and
the top pick alone 19% to 72%.)

So perfect knowledge of the shared animal science would make a funder's animal portfolio about 1.6% to 20%
better, depending on how concentrated the picks are and how wide the menu is. Real research gets part of
the way. The species weights matter most: the fish and shrimp ranges span a thousandfold and more, and
decide between chicken campaigns, fish and shrimp work and insects. Next is the suffering each welfare
change spares, the figures Welfare Footprint's Cumulative Pain Framework produces.

### 3. Some numbers swing every result but barely change a choice

Summed over the animal models, the biggest swings after the chicken weight are the site's own
accounting choices: the share of credit a campaigner gets (`mobiliser_share`, 5% to 100%), the discount
for results nobody measured, the discount rate. They aren't research questions. Then how long a won reform
counts (1 to 20 years, twelvefold, in 65 models), the pain-to-health conversion above, the fish weight
(31 models), meals replaced by diet change (14 models, from 0.1 to 1.7 suffering-days a meal) and the
production response to demand (29 models). How long a reform counts and how many meals a diet campaign
replaces move whole classes of charity together: they matter for how much good the movement does, and so
for persuasion, more than for which charity to fund.

### 4. The biggest gaps of all are charity-specific

The same charity can differ more between two models than any shared number moves it. Animal Charity
Evaluators' 2025 and 2026 sheets for Sinergia Animal are 43 times apart (22.9 against 0.53), and ACE's model
of The Humane League is 22 times ours (8.1 against 0.37). The differences are which corporate pledges a
campaign caused, how many years earlier, and how much of the credit is its own. These are judgments about
campaigns, not animal science, and they are researchable: pledge-level outcome data, synthetic-control
comparisons of countries and companies campaigned on or not, and campaigners' own records.

## What could pin each down

| Uncertainty | Why it matters | What would narrow it | Who works on it now |
|---|---|---|---|
| Species welfare ranges (fish, shrimp, insects) | Largest choice value within animals | Behavioural and neuroscience markers of valenced experience (motivational trade-offs, analgesic self-administration, conditioned place preference), cross-species elicitation | Rethink Priorities (Moral Weight Project, 2022–23), LSE's Foundations of Animal Sentience project (Jonathan Birch), NYU Center for Mind, Ethics and Policy, Arthropoda Foundation (insects) |
| Suffering per welfare change | Second-largest choice value; feeds every corporate-campaign model | The Cumulative Pain Framework for each species and change, with on-farm prevalence data; analgesic and preference studies to calibrate durations and intensities | Welfare Footprint Project (hens, broilers, pigs, fish, shrimp), Ambitious Impact's 2026 pain weights (the shared hurtful 0.245 and annoying 0.057, which it calls rough), academic welfare scientists |
| Pain-to-health conversion | Decides animals against global health at Rethink's chicken weight | Time trade-off and standard-gamble studies of severe human pain, experience sampling; anchoring the Welfare Footprint intensity categories on human pain scales | Rethink Priorities, Welfare Footprint, health economists (GBD disability weights) |
| Campaign counterfactuals and timing | Biggest gaps between models of one charity; 12-fold swing in every reform model | Pledge-level datasets, synthetic-control studies of cage-free and broiler adoption across countries and companies | ChickenWatch (Open Wing Alliance), Compassion in World Farming's EggTrack and ChickenTrack, Rethink Priorities, Faunalytics |
| Pledge fulfilment | Small choice value, cheap to pin | Annual tracking of the share of pledged supply delivered | ChickenWatch, EggTrack, the US Department of Agriculture's cage-free flock data |
| Diet change: meals replaced, persistence | Decides diet change against welfare reform | Purchase-data trials (loyalty cards, canteen sales), long follow-ups | Faunalytics, Humane League Labs, the Food System Research Fund, academic groups (the 2025 meta-analyses find small effects) |
| Production response to demand | Moves every diet-change model by about half | Supply elasticities by product and country | Agricultural economists; ACE's and Rethink's reviews |

## Do better numbers move money?

Mostly they move money that is already going to animals, and only by a little. Our choice-value runs say
an animal funder who knew every shared animal-science number exactly would do about 1.6% to 20% more good
with the same money; research that narrows the ranges gets a fraction of that. The money that reads these
numbers is small: the farmed animal movement spends about $260 million a year (Stray Dog Institute, 2024),
and the funders who weigh cost-effectiveness figures are a part of it.

New money is harder. The numbers that would move donors between causes are the two value judgments in
section 1, where research narrows but does not settle; most givers to animals give to companion animals,
and there is little evidence they respond to cost-effectiveness figures. The strongest case where
research moved policy is the London School of Economics' review of decapod and cephalopod sentience
(2021), which brought crabs, lobsters and octopuses into the UK's Animal Welfare (Sentience) Act 2022: a
policy channel more than a money one.

Evidence on demand is thin. Open Philanthropy (now Coefficient Giving), the largest funder, said in 2023 that it doesn't use Rethink Priorities' moral weights; Ambitious Impact decided in 2026 to publish its results by pain level rather than on one scale, given its uncertainty over pain-scaling ratios; the 2024 EA Forum debate week on animal welfare against global health reported engagement but no money moved. The Welfare Footprint Institute (founded 2025) already does the part with the second-largest choice value, the suffering each welfare change spares, and has its own value-of-information tool.

The idea model counts both: the reallocation of funders' grants (valued at the site's shared rule for
shifted money, with the gain per changed dollar anchored on the choice-value runs above) and the extra
giving its numbers persuade, a small share of the movement's funding.

## Overlap with the farm data observatory

The global farm data observatory (`ai-farm-observatory-charityevals`, being rebuilt as a worldwide
dataset of farms) and this idea share an audience (funders, evaluators, campaigners) and a channel
(better targeting of the movement's money). They differ in what they measure: the observatory counts
farms, animals, conditions and laws (where the animals are and how they are kept); this idea estimates
how much each change matters (how much a fish suffers, how much a welfare change spares, how much a
campaign caused). Combined, an "Our World in Data for farmed animals" with a data arm and an estimates
arm would share staff, an AI pipeline and credibility; the observatory's counts feed the reach and
fulfilment parameters here. Their values don't simply add: both claim the same reallocation of the same
funders' money, so a combined model should count that pool once.

## Pain-free time: whether farmed lives are worth living

Added 3 December 2026 for the idea of research on farmed animals' whole days (`farmed-animal-life-quality-charityevals`).
The site counts every farmed animal's suffering and none of its good time; an animal's pain-free time counts, by the
setting "An animal's pain-free time counts as … % good" (`$pain_free_time_good`, 0% by default), only for animals
that would never live, and only as far as lives that never start count (`$never_started_weight`, 0% by default;
normalization 2.25). `scripts/pain-free-voi.ts` draws the pain-free setting from 0% to 40% good (best 10%) and asks
how much better a funder's best ranked animal charities get if it were known (40 draws, 30 ranked models):

| Chicken weight | Lives that never start | Best 5 | Best 10 |
|---|---|---|---|
| 1:1,000 | 0% | 0% | 0% |
| 1:1,000 | 100% | +0.01% | +0.5% |
| Rethink Priorities' 0.332 | 0% | 0% | 0% |
| Rethink Priorities' 0.332 | 100% | +0.01% | +0.3% |

At the default nothing changes: a finding that lives are worse than neutral confirms what the site already
assumes. Where lives that never start count in full, the setting decides the sign of diet change (a plant-based
programme at Rethink Priorities' chicken weight falls from +0.28 to −0.21 years per $1,000 as pain-free time goes
from 0% to 20% good, turning at about 11%), but corporate campaigns lead the rankings and don't depend on it, so a
funder's top picks barely move.
