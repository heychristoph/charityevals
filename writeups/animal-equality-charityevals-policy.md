### Summary

Animal Equality works for laws that protect farmed animals in its eight countries, using its investigations as evidence. We model its 2025 legal and legislative work against the two laws it moved that year whose effect we can count: England's coming ban on cages for laying hens, where it was one of about ten groups, and Italy's ban on killing male chicks, which its Italian team campaigned for from 2020 and whose implementing guidelines were approved in June 2025. The result is **{{result}} years of healthy life per $1,000**. At the site's default values it is below zero: Italy's chick ban costs more than it spares. In-ovo sexing costs a couple of euros per male chick, paid by egg buyers, while a male chick killed at an industrial hatchery suffers for minutes, not days, so at the site's weight on a chicken's suffering against a person's the cost outweighs the gain. England's hen ban does more good than it costs, but Animal Equality's part of it is small.

### What the charity does

In Italy its campaign put the ban on killing male layer chicks into Law 127 of 2022 and the 2023 decree under it (Legislative Decree 205/2023), and in 2025 it pressed for the guidelines on in-ovo sexing without which the ban could not apply; the ban runs from the end of 2026. In the UK its small team's farm investigations and legal work fed the case for the December 2025 Animal Welfare Strategy, which committed England to end cages for hens. In Mexico it campaigned for the 2024 constitutional reform on animal protection and the national animal welfare bill that followed; in Brazil, for animal welfare in an environmental policy. Its UK legal team challenges planning permission for new intensive farms.

### How the impact happens

A law moves the animals it covers from the date it applies, for the years a won law counts before it would have come anyway (the site's one figure). Animal Equality is credited a share of each law for 2025's work. For England's ban that share comes from the site's shared split of one year of all the groups' campaigning, so the groups' credits add to at most the whole. For Italy's ban, which no other model of ours credits, it is its judged share of the campaign times 2025's share of the campaign's years. The laws' costs to farmers and egg buyers count against the gain through the site's bridge from money to healthy years.

### How the model works

The cost is the legal and policy work's share ({{row:line_share}}, a shared judgment read by every model of Animal Equality) of the network's 2025 programme spending, with management and fundraising spread over it: about {{row:cost_total}}. England's branch reads the shared facts for the ban (its chance {{row:ukban_p_law}}, phase-out, caged share and coverage) and Animal Equality's part of the groups' year ({{row:ukban_ae_share_of_year}}). Italy's branch counts the {{row:ovo_chicks}} male chicks killed a year, the site's suffering per chick at an industrial hatchery (the handling and a quick death by maceration or gas), a judged {{row:ovo_p_law}} chance the ban applies on time or soon after, Animal Equality's share of the campaign ({{row:ovo_campaign_share}}) and 2025's share of it ({{row:ovo_year_share}}). The chick ban's cost is the site's in-ovo sexing cost per male (a judged average over the years the ban counts, on the falling trend of the published costs, in 2024 euros), paid by Italian egg buyers; the catch-all for other laws does not scale it. Both branches take the missing-data step, and the year counts at the charity's next-dollar figure, {{row:marginal_vs_past_average}}. The year's other laws and rulings are a signed catch-all of {{row:unmodelled_benefits_adj}}.

### What drives the result

The cost of in-ovo sexing against the suffering a male chick is spared decides the sign: the cost per chick is tens of times the value of the suffering spared at the site's default weights, and no value within the two figures' ranges flips it. So the result grows more negative with everything that scales Italy's branch: the mobiliser's share, the missing-data step, the years a won law counts, 2025's share of the campaign, the in-ovo cost and Animal Equality's share. Only with the site's weights on a chicken's suffering near the high ends of their ranges does the result come out above zero, in a minority of the simulation's draws. The England branch is small next to Italy's because Animal Equality's part of the groups' year is small.

### Biggest uncertainties

- How much a male chick suffers at hatch and death at an industrial hatchery, and what in-ovo sexing will cost as machines spread.
- Whether Italy's ban applies on time; the deadline can be pushed back.
- Animal Equality's share of Italy's campaign and 2025's share of it.
- What Mexico's national animal welfare bill and Brazil's policy will change for farmed animals, if anything.

### What isn't modelled

Mexico's and Brazil's laws, Spanish and Italian rules on horses and foie gras, the UK planning challenges and Italy's new public fund for a transition away from cages (€500,000 for 2026 and €1 million a year from 2027, with no implementing decree yet) are a catch-all share, with backlash in its low end. England's other reforms in the December 2025 strategy (farrowing crates, fish slaughter, CO2 stunning of pigs) are left out, as Animal Equality's part was small and the credit belongs mostly to the groups that led those campaigns. Defending US state cage laws against a federal override is ruled out: Animal Equality's 2025 return reports no lobbying. Education, iAnimal, general media and rescues are modelled separately ([other programmes](/animal-equality/animal-equality-charityevals-other-programmes)).

### How this model was checked

The model passes the mechanical checks (scripts/preflight.ts, the lint, invariant and simulation checks).

Round 1 of the independent audit (audit-cea, December 2026) found 3 medium and 4 low issues. The result was −0.0016 years of healthy life per $1,000 then. The auditor checked the chick figure, the in-ovo cost source, the cost step and the sign. It found the negative result right under the site's rules and roughly the right size. All findings were fixed:

- **Medium.** The catch-all for other laws no longer scales the in-ovo sexing cost, whose cost-to-gain ratio describes none of those laws.
- **Medium.** Italy's new public fund for a transition away from cages is listed as a route and put in the catch-all, with its reason. It holds €500,000 for 2026 and €1 million a year from 2027, with no implementing decree yet.
- **Medium.** The in-ovo cost is now a judgment that follows its published trend: €2.2 per male in 2024 euros, from €1.2 to €3.5, converted at 2024's exchange rate.
- **Lows.**
  - The England ban carries the site's two egg-market side effects.
  - The chick count is a range, 28 to 35 million, citing the press figure and Animal Equality's.
  - The 2023 decree is cited, and the chick figure's note says Italy allows sexing up to day 14.
  - The beneficiaries are split by each branch's absolute share of the net result.

Together these made the result about a fifth less negative; it stays below zero. Almost every combination of the model's own ranges stays below zero: with the shared figures at their best, the most favourable combination just crosses it, because the catch-all's top no longer scales the in-ovo cost.

Round 2 of the audit (December 2026) confirmed these fixes, found the result's sign and size right, and passed the model with 3 low issues, all fixed without changing a value:

- The model's source link is now its own page.
- The site's check that results shrink toward zero with the shared credit for a mobilising group now lists this model as a net harm.
- This section no longer says that every combination of ranges stays below zero.

### Sources

- [Animal Equality, audited financial statements 2025 (US)](https://animalequality.org/app/uploads/2026/08/Animal-Equality-2025-Financial-statements.pdf)
- [Animal Equality, 2025 Annual Impact Report](https://animalequality.org/2025-annual-impact-report/)
- [Animal Equality, Victories](https://animalequality.org/victories/)
- [Il Fatto Alimentare, Italy's in-ovo sexing guidelines approved (2025)](https://ilfattoalimentare.it/pulcini-maschi-finalmente-approvate-le-linee-guida-per-il-sessaggio-in-ovo.html)
- [The Poultry Site, IEC 2024: in-ovo sexing technology economics](https://www.thepoultrysite.com/articles/iec-2024-in-ovo-sexing-technology-economics-show-improvement)
- [Animal Equality Italia, Bilancio Sociale 2024](https://animalequality.it/app/uploads/2025/06/Bilancio_Sociale_2024_Animal_Equality.pdf)
