### Summary

This is an idea, not a charity: no one runs it yet. It comes from Charity Entrepreneurship's 2021 list of animal welfare charity ideas: a new charity that works with shrimp farmers and processors in a major farmed-shrimp producing country in Asia to adopt higher-welfare practices, starting with electrical stunning before slaughter. This model places the charity in India and has it work with export processors and the farms that supply them, so that the shrimp their harvest crews kill are stunned first instead of dying slowly in ice slurry. Counting a dollar as part of the new charity's first five years, with the shared chance that a new organisation succeeds, it comes to about **{{result}} years of healthy life per 1,000 dollars**. Almost every number is a judgment or a shared figure: no one runs this yet, no stunner for shrimp was on sale, and no study measures how much a stun spares a shrimp.

### What the idea is

Farmed whiteleg shrimp are harvested at about 20 to 25 grams and killed at the pond side by chilling in ice slurry ("chill killing", the practice India's fisheries technology institute teaches), then packed in ice for the processing plant. Electrical stunning, a current through the water or the animals, stuns crabs and lobsters within a second (Crustastun; Conte et al. 2021), but by mid-2021 no study had tested it on shrimp and the stunners on sale were built for fish, crabs and lobsters.

The idea names no country. This model picks India: it harvested about 804,000 tonnes of farmed shrimp in 2019, about 36 billion shrimp, and exports 83% of it, mainly to the United States, China, the EU and Japan, through a few hundred export processors that buy from approved farms and organise harvests. Processors that sell to retailers with welfare policies are the obvious first partners, and one large processor alone handles about 1.7% of the national harvest. Vietnam, Indonesia or Thailand would need their own figures.

### How the impact would happen

In its first year the charity scopes the industry in Andhra Pradesh and runs stunning trials with an equipment maker and a fisheries institute, to find settings and a pond-side unit that work for shrimp. From year two it brings processors on board: they buy stunners for their harvest crews (the charity co-funds the first units), and the shrimp those crews kill are stunned first. Once a processor's crews have stunners, the practice lasts, and would have come only later without the charity. The processors carry the change out, so they share the credit. The idea then moves on to other practices at the same farms.

### How the model works

- **What a dollar is**: a dollar of the new charity's budget over its first five years (the site's shared span for ideas). Year one costs the shared first-year budget of an incubated charity; later years the shared fixed costs plus about {{row:variable_costs_later_years}} a year of trials, field work and co-funded stunners, growing into full size. That is about {{row:cost_total}} in all.
- **Reach**: India's farmed shrimp harvest ({{row:national_shrimp_tonnes}} tonnes, at {{row:shrimp_per_kg}} shrimp to the kilogram) times the share under the stunning commitments of the processors and farms brought on board by year five ({{row:share_reached}}, our judgment anchored on one large processor's volume). {{row:share_not_yet_compliant}} of those shrimp are not stunned today.
- **Effect**: the shared figure for the suffering an electrical stun before slaughter spares a shrimp, in Ambitious Impact's suffering-adjusted days.
- **Years**: the practice counts for the site's standard years a won change counts, from about {{row:years_until_effect}} years after the money is given, discounted.
- **Adjustments**: no study's effect is used, so there is no validity adjustment; the thin evidence is the site's missing-data discount. Then the charity's share among those doing the work ({{row:attribution_share_shared}}), the mobiliser's share for the processors and farms, and the share of the shrimp under the commitments actually stunned, and stunned effectively ({{row:implementation_adj}}).
- **Success**: the shared chance that a new organisation succeeds, in two parts. The new charity keeps going past its first two years with the shared chance of {{row:organisation_success}}, drawn as one event; a running charity reaches {{row:scale_share_if_running}} of the hoped-for scale on average, since some stay small. A charity that closes spends part of its budget first, so the success step is {{row:success_adj}}.
- **Side effect**: further practices at the same farms (gentler harvest, lower densities) add {{row:further_practices_side_effect}} of the result, a judgment.
- **Animals**: the suffering is counted in shrimp's days of pain and converted with the site's shrimp welfare range, about a tenth of a chicken's.

### What drives the result

- how far a shrimp can suffer against a chicken (shared, and very wide), and a chicken against a person (shared);
- the suffering a stun spares each shrimp (shared);
- the share of India's shrimp under the charity's processors' commitments;
- the mobiliser's share and the years a change counts (shared);
- the share of those shrimp actually stunned.

About one draw in five of the simulation is zero: the new charity closes.

### Biggest uncertainties

- **How much a stun spares a shrimp.** The shared figure's best guess is the low end of its range: one trial found whiteleg shrimp lose heart function within minutes in ice, so a stun may spare minutes rather than hours. The high end is more than twentyfold.
- **A shrimp's capacity to suffer.** Rethink Priorities' range for shrimp runs from almost nothing to more than a chicken.
- **Whether stunning works at a shrimp farm.** No stunner had been tested on shrimp. Shrimp are killed at many ponds at night by harvest crews, so a processor's commitment reaches only the harvests run with a stunner, and some batches will be skipped.
- **Reach.** How many processors a small team can win over in four years is a guess anchored only on processor volumes; no comparable organisation had published its reach.

### What isn't modelled

- **Founders' and funders' alternatives.** What the founders and the money would otherwise have done is not subtracted, as for every charity on the site; the founders' forgone pay is counted as part of the cost when credit by share of resources is on.
- **Processors' costs.** Stunners, electricity and crew time are the processors' commercial choice, credited through the mobiliser's share; no impact analysis gives a cost, and a small rise is too small to change how many shrimp are farmed.
- **Wild-caught shrimp and other countries** are outside the model.

### How this model was checked

`scripts/check.ts` and `scripts/audit-model.ts` pass for this model. Two audit rounds followed audit-cea for idea models, run by the builder rather than a separate reviewer. The first found the reach worded as shrimp already stunned while the delivered share also discounted unstunned harvests, now reach under the processors' commitments with delivery only in the delivered share, and the side effect of further practices set without regard to the five budgeted years, now 5% (from 10%); the second confirmed both fixed.

### Sources

- Charity Entrepreneurship, 2021 animal welfare charity ideas: the idea (its report was not read for this model).
- Global Aquaculture Advocate (June 2020), [India's shrimp industry adapts to Covid-19 restrictions](https://www.globalseafood.org/advocate/indias-shrimp-industry-adapts-to-covid-19-restrictions/): India's 2019 harvest and exports; Avanti Feeds, [earnings call of July 2020](https://financialfilings.com/filings/avanti-feeds-ltd/call-transcript/2020/43296937/): production and one processor's volume; Press Information Bureau (June 2021), [India's seafood exports in 2020-21](https://pib.gov.in/PressReleasePage.aspx?PRID=1724011): export markets.
- Nisar et al. (2021), [profitability and resource use of shrimp farms in India](https://doi.org/10.1371/journal.pone.0250727), PLoS ONE: harvest size; Gunalan et al. (2011) and Kotiya and Vadher (2021, [doi](https://doi.org/10.18331/sfs2021.7.3.7)): harvest weights.
- Conte et al. (2021), [Humane Slaughter of Edible Decapod Crustaceans](https://www.mdpi.com/2076-2615/11/4/1089), Animals: stunning methods and the evidence on shrimp, including Weineck et al. (2018).
- Global Aquaculture Advocate (September 2019), [Ace Aquatec's in-water stunner](https://www.globalseafood.org/advocate/global-aquaculture-innovation-award-2019-finalist-ace-aquatec/): stunning equipment.
- Rao and Viji, [Good harvesting practices for farmed shrimp](https://krishi.icar.gov.in/jspui/bitstream/123456789/83698/1/2.%20Good%20harvesting%20practices%20for%20farmed%20shrimp..pdf), ICAR-CIFT course manual (undated): how shrimp are killed at harvest.
