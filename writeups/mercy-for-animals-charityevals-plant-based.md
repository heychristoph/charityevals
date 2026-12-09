Our own model of [Mercy For Animals](/mercy-for-animals)' plant-based food work in 2024, at a fifth of its public engagement spending (our judgment; the accounts don't split it). On the site's default values it comes to **{{result}} years of healthy life per $1,000** (range {{range}}).

It counts four kinds of 2024 win, each against MFA's share among the groups behind it:

- over 100 government food contracts in the US and Canada under plant-based policies, mostly Los Angeles County's;
- Guest Services' pledge to buy 5% less animal protein by 2027;
- plant-based school meals added in Brazil;
- seasonal plant-milk-default drinks at 16,000 coffee shops.

Each replaced meal spares animals and cuts greenhouse gases, including the land cleared for Brazilian school meat. It also improves the eaters' health, about 6% of the result. The model also counts the species kept on the farmland the meals free: half of that land returns to nature after about 20 years, valued at the site's species setting (about 7% of the result; 0 counts none). Dairy land isn't counted. All of these use the site's shared figures. The meals each win moves are mostly our judgments, so every branch takes the shared discount for missing data and the range is wide. The Brazilian school meals are about 70% of the result.

The model also counts what institutions save on cheaper plant-based meals, about a quarter of the result. These are the county and city kitchens, Guest Services and the Brazilian municipalities. Each saving is valued for those who pay: taxpayers, or the company's customers and owners. A dollar saved by poorer Brazilian taxpayers counts for more than one saved by US taxpayers. Meat getting cheaper for everyone else isn't counted as a gain. It moves money from producers to buyers, and its effect on animals is already in the production response: others eat about a quarter of the meat not bought.

Mercy For Animals stopped funding its South American affiliate in 2025, after $4.7 million of grants in 2024. A dollar given now therefore buys mostly the US work, which does less per dollar here. So the next dollar counts at {{row:marginal_vs_past_average}} of the past average, below the figure we use for MFA's corporate work.

### How this model was checked

Built with charityevals' diet-change template on 8 December 2026. The mechanical checks and the site's invariants pass.

The first independent audit round found one serious problem and one moderate one, and we fixed both:

- **The next dollar.** It used MFA's charity-wide figure, which missed that the grants to Brazil ended in 2025. This programme now has its own figure.
- **Institutions' savings.** These had been left out as small, but they are more than twice the eaters' health gain. They are now a branch, valued for their payers by the site's rule for public money.

We also fixed four smaller points. The Brazilian school meals now come from the 16 million a year running in 2025, set against the spending of the years that won them. The shared land-use carbon figure for Brazilian school meat is now read. The note on food prices now says the effect is a transfer. This page now says what is counted. One point is left to the site's owner: the shared reference meal's suffering is mostly fish, while Brazilian school meat has none. The result fell by about a fifth.

The second round found one moderate point and one minor one. The institutions' savings had been cut for the doubt that diners eat meat at other meals, which has no bearing on what a canteen saves on the meals it serves, so that step is taken back out of them. The land-use carbon share now counts the coffee-shop dairy tonnes in its denominator.

The third round found one moderate point: counting the municipalities' savings in full made the Brazilian branches a larger part of the result, so the US branches' share fell from 0.30 to 0.27. The next-dollar figure now uses 0.27 (use 0.32, best 0.23, from 0.11 to 0.41) and the beneficiaries are Brazil 73%, US 25%, Canada 2%. The result fell by about a tenth. After the shared credit for Brazilian school meals cut MFA's part to 30% (a later rule), the school meals are about 65% of the result and the US branches 35%: the next-dollar figure now uses 0.42 (best 0.30, from 0.14 to 0.53) and the beneficiaries are Brazil 65%, US 33%, Canada 2%.

The fourth round passed. A later code review found that the land-use carbon share weighed the coffee-shop dairy tonnes without their own shorter years, milk's production response and their evidence step, so dairy counted for too much in the mix of methane and air pollution. Each branch is now weighed by its own factors, which cut the result by about 2.5%; the fifth round checked it.

The site's rules then added a factor for climate tipping points to every tonne and counted species for their own sake: on the tonnes and on the farmland the meals free. The result rose by about a tenth. The seventh round checked the new rows and asked for this page to name the species term.
