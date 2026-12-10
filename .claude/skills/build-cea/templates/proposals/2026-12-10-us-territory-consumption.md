# Proposal: name the US-territory case in normalization.md 2.14 (consumption baselines)

**What.** Add one sentence to docs/normalization.md 2.14, after the US case:

> In a US territory outside the Consumer Expenditure Survey (Puerto Rico; later Guam or the US Virgin
> Islands), the baseline is the territory's American Community Survey income per person times the US ratio
> of the Consumer Expenditure Survey's spending per person to the same survey's income per person
> (`@united_states.ce_expenditure_per_person_2024` / `@united_states.acs_per_capita_income_2020_2024`,
> 0.73), kept as one shared figure per territory (`@united_states.puerto_rico_survey_consumption_per_person_2024`,
> $13,171).

and the same line in the domestic-services family doc's consumption-baseline paragraph.

**Why.** Casa Pueblo's build (2026-12-10) needed Puerto Rico's survey-scale consumption. 2.14 lists the
US Consumer Expenditure Survey, a World Bank survey mean, or national accounts × `survey_to_na_<iso3>`;
none fits a US territory: the CE survey leaves it out, the World Bank has no survey mean for it, and the
national-accounts route with the world median ratio (0.68) would value Puerto Ricans on another basis than
the rest of the US. Scaling the territory's own ACS income by the US CE/ACS ratio keeps it on the same
survey scale as US models, as the 2026-11-15 amendment wants for everyone in the US. The audit of the build
(round 1, finding 6) asked for the conversion to be a shared figure and the case to be named in the rule.

**Effect.** None on any result: casa-pueblo-charityevals is the only model reading it, and it read the same
product before (13,171.09 then, 13,171 now).
