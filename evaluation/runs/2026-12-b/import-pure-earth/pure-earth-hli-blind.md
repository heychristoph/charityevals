### Summary

Pure Earth works with governments, industry and communities in low- and middle-income countries to cut lead and mercury exposure and clean up toxic pollution. The Happier Lives Institute's shallow evaluation of its planned five years of advocacy against leaded cosmetics in Ghana gives 105 WELLBYs per $1,000 (HLI's own figure); on our scale that is **{{result}} years of healthy life per $1,000**.

HLI rates its own evaluation as shallow and the evidence as low quality, and calls its figure a conservative lower bound: with relaxed assumptions it "could reasonably rise from 105 → 927". The model reproduces HLI's corrected spreadsheet (July 2025) cell by cell; our view adds the children's later earnings, which HLI leaves out and which carry most of our figure.

### What the charity does

Pure Earth (the working name of Blacksmith Institute) has run more than 50 pollution projects since 1999. In Ghana it has worked on lead since 2020: with UNICEF and the Ghana Health Service it tested 3,227 children in 2022 (over half above 5 µg/dL of blood lead), surveyed products on sale and homes, and in August 2023 signed a national declaration of action on lead poisoning. Its home visits found chilo, a kohl eyeliner children ingest from their hands, the main cosmetic problem: all 8 chilo samples were above the reference level, and 93% of children assessed in the Northern Region used it. The project HLI evaluates costs $1.8 million over 5 years: 2 years of advocacy to government and data collection, then 3 years of technical help to the Ghana Standards Authority and enforcement agencies, with work on the supply chain and lead-free alternatives and public awareness.

### How the impact happens

1. **Less lead from cosmetics.** HLI takes children's average blood lead as {{row:bll_average}} µg/dL (between IHME's 4.0 and Pure Earth's survey's 8.0), {{row:cosmetics_share:evaluator}} of it from cosmetics (Pure Earth's Lead Impact Model, cut for exposure outside the home), and HLI's researchers' average guess that the project removes 38% of that (our view differs, below): {{row:bll_reduction:evaluator}} µg/dL less (HLI's figures) for Ghana's {{row:population}} under-10s.
2. **Sooner than otherwise.** Lead-free cosmetics would have come eventually. HLI takes LEEP's 8 years from its lead paint work and credits this project with half (the half of a 10-year effort still to do).
3. **Happier adults.** HLI's meta-analysis of three cohorts (Dunedin and Port Pirie) links 1 µg/dL less childhood blood lead to 0.016 standard deviations fewer depression and anxiety symptoms at about 27, growing until then and lasting to the end of life: 1.61 WELLBYs a child per µg/dL over all of childhood.
4. **Weak evidence:** only {{row:validity_adj}} of that is kept (replicability 0.51 × causal 0.75 × generalisability 0.5), and it is raised by a household spillover to two parents.

### How the model works

HLI's spreadsheet tabs come first, in their order: timeline, the effect of 1 µg/dL, spillovers, how far blood lead falls, children reached, validity adjustments, costs (with Pure Earth's 16% overhead), and HLI's calculation to its bottom line. HLI's upper case follows as a side scenario that isn't on the path to the result; its inputs set the ranges of the base case's rows. Our steps then take best guesses where HLI states a conservative case, add the children's later earnings from the IQ they keep, discount the gains, credit Pure Earth its share of what Ghana's regulators and businesses carry out, and count staff's forgone pay when credit by share of resources is on.

### What drives the result

- **The wellbeing effect of childhood lead**: a pooled 0.016 SD whose 95% interval runs from −0.203 to 0.171, so the sign itself is uncertain. HLI's 81% cut for weak evidence answers that.
- **How much lead the project removes**: the three reviewers guessed 20%, 45% and 50%; HLI's upper case takes 93%.
- **The children's later earnings**, which our view adds and which carry most of our figure: IQ points per µg/dL, the earnings gain per IQ point, and how much of it HLI's wellbeing effect already holds.
- **How many years sooner** lead-free cosmetics come, and the discounting of a benefit that arrives over the children's whole lives.

### Where we differ from HLI

- **Exchange rate (changed for consistency):** every HLI model converts WELLBYs at one rate, the site's shared exchange rate (under Your values). HLI compares charities with GiveDirectly's cash transfers, which implies 0.575 healthy years per WELLBY; the evaluator view converts at that rate.
- **Years a won rule counts (changed for consistency):** HLI's 8 years brought forward become the shared years a win counts before it would have come anyway, {{row:years_brought_forward}} at the default; HLI's half credit to this project stays.
- **Best guesses, not HLI's conservative case (changed for consistency):** HLI calls its figure a lower bound built on conservative choices. Our view takes {{row:reduction_share}} of cosmetics lead removed (HLI's reviewers' 38%; a judged 65% chance this first cosmetics campaign succeeds, drawn as a single event, times 84% removed if it does, the mean of HLI's three comparable campaigns) and 25% of exposure from outside the home, between HLI's 30% and Pure Earth's 20% (HLI chose 30% "to be conservative").
- **Children's later earnings (added):** HLI counts only the link to adult depression and anxiety. Lead's best-measured harm is lost IQ and with it lower earnings; our view values it with the site's shared lead and earnings figures, as in every lead model on the site, counting {{row:income_overlap_adj}} of it as not already in HLI's wellbeing effect.
- **Discounting:** HLI counts a WELLBY at age 60 the same as one now. We discount the wait until exposure falls (about 5 years of remaining work), the years it stays lower, and the decades over which the children's gain arrives, at the shared rate: together {{row:discount_factor}} at the defaults.
- **Credit for work others carry out:** Ghana's regulators enforce the rules and businesses switch; Pure Earth is credited {{row:mobiliser_share}} of that good (the site's mobilised-resources setting). No regulatory impact analysis gives the compliance cost, so none is counted.
- **Staff pay:** with credit by share of resources, staff's forgone pay counts as an in-kind contribution.
- **Not measured for this charity:** the fall in blood lead is a projection and the wellbeing effect correlational, so the whole result counts at the share under Your values for results nobody measured (half at the default); HLI's own validity cuts stay.
- **Household spillover** is marked as a side effect, so the side-effect weight under Your values weighs it.

### Biggest uncertainties

Whether childhood lead lowers adult wellbeing at all (three correlational studies, high attrition in Port Pirie, no causal study of wellbeing; HLI has seen an unpublished causal study it says points to a larger effect); how much lead in children's blood comes from cosmetics (built from a market survey and experts' ingestion guesses); whether the project succeeds, which HLI folds into its guessed share of lead removed and our view draws as a separate chance; and, for our figure, the children's later earnings, which carry most of it: how many IQ points a µg/dL costs at Ghana's levels, what an IQ point is worth in earnings there, and how much of that HLI's wellbeing effect already holds.

### What isn't modelled

Adults' heart disease, lead's main cause of death, isn't counted (HLI leaves out adults' exposure and mortality), nor other effects of lost IQ such as schooling and health, nor adults' and pregnant women's own use of chilo, nor community effects such as crime and schooling, so the result is likely an underestimate on those counts. Pure Earth's other programmes (toxic sites, spices, mercury and other countries) have no model here: the project is about a twentieth of a year's programme spending.

### Sources

- Happier Lives Institute, [Toxic Cosmetics: A shallow evaluation of Pure Earth advocacy against leaded cosmetics in Ghana](https://www.happierlivesinstitute.org/report/toxic-cosmetics-a-shallow-evaluation-of-pure-earth-advocacy-against-leaded-cosmetics-in-ghana/) (November 2024, corrected July 2025), and its [summary spreadsheet](https://docs.google.com/spreadsheets/d/1XN9FHNUv3aqCtRinK9WI1t8kHZZ-0MzAUGwfIFpjuLs).
- Pure Earth, [audited consolidated financial statements, 2024 and 2023](https://www.pureearth.org/wp-content/uploads/2025/07/Blacksmith-Institute-Inc-Pure-Earth-and-Consolidated-Entities-FS-2024.pdf).
