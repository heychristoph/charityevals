# Idea models: count a movement's growth after the budget, as a long shot, in every membership or pledge idea

**What.** Idea rule I1 (build-idea-cea references/idea-rows.md) counts only what the new charity's first
five years buy: "Never reach or flows bought after the budget ends." For an idea whose members fund its
later growth themselves (a membership movement, a pledge community), most of the expected value can sit
after year five, in a small chance that it spreads far. No idea model counts it today.

**Why.** prosocial-movement-charityevals (December 2026) counts the route, by the owner's decision: a
chance of about 1 in 360 (the shared 55.7% that a new organisation succeeds × 0.5% that it then reaches a
million members or more within about 40 years, from base rates for new religions and secular
congregations), about 3 million members joining, each valued as a base-case member (the mobiliser's share already in
it, so it enters once) at half the value of money at that scale, less the movement's own running cost per
member (a judgment of its own, so a takeoff isn't paired with the founding years' worst recruitment), after
the longer wait, for the 80% that wouldn't have happened anyway, against the expected budget: about four
times the base case on top of it at its expected value. At the site's default setting for long shots it
lowers the page figure slightly (by about a tenth), and the most cautious setting takes most of it away, since in about one takeoff in twelve the running costs exceed the good done. Ideas are shown on the Ideas page and never ranked, so counting it in one idea first ranks
nothing; this proposal makes it the rule for every idea of the kind, for one consistent way (impact-routes.md
section 3), with an exception to I1 (idea-rows.md) and docs/normalization.md section 5 to match, which are the
owner's to add.

**The engine (done).** Rules 0.11.3 and 0.12.1 (rule rare-long-shots, docs/normalization.md 2.18): a single event under
2% is drawn by stratifying (half the draws, at its chance in each draw), with 100,000 draws stored, and the risk factor is
anchored on the draws with it missed (a likely event sharing its draw, such as the success it needs first, kept), so a purely positive long shot never lowers a headline. Before, at 1,000
draws, an event of about 1 in 360 came up about 3 times on average (in this model's seeded draws not at
all).

**Scope.** Every idea model whose members or supporters fund its later growth (pledge and membership
ideas, chapter-based movements), with the same base rates and the same treatment of the risk setting.

**Ordinary growth.** Growth after the budget short of a takeoff (a successful movement keeping its size on
members' money) stays left out under I1 in this proposal: it is about 15% of the base case in
prosocial-movement-charityevals and has no long-shot problem, so it can be decided on its own.

**The diff.**
1. Engine: done (rules 0.11.3 and 0.12.1, above).
2. build-idea-cea references/idea-rows.md, I1: add an exception: "A membership or pledge idea whose
   members fund its later growth counts the chance it takes off, as one event drawn with
   organisation_success (rows below), never ordinary growth."
3. build-idea-cea references/idea-rows.json: the rows, as in prosocial-movement-charityevals' build:
   `takeoff_given_success` (judgment, 0.5%, 0.1% to 2%: base rates from Barker 1999, Ethical Culture,
   Sunday Assembly, Alcoholics Anonymous), `takeoff_chance = organisation_success * takeoff_given_success`
   (single_event, with organisation_success), `takeoff_members` (1 million to 20 million, best 3 million),
   `takeoff_join_years` (10 to 35, best 20), `takeoff_wait_discount = (1 + $discount_rate) ^
   -(takeoff_join_years - join_wait_years)`, `value_per_member = (moved_value + careers_value) /
   (new_members * success_adj)`, `takeoff_cost_per_member` (judgment, $300 to $6,000, best $2,000:
   volunteer-run groups to about half the average US congregation attendee's cost for a three-year member,
   NORC's National Congregations Study), `later_cost_per_member =
   takeoff_cost_per_member * prior_dollar_value * mobiliser_share * join_wait_discount`, `takeoff_scale_value` (0.3 to
   0.8, best 0.5), `takeoff_counterfactual_adj` (0.5 to 0.95, best 0.8), `takeoff_cost_adj = 1 / (organisation_success +
   (1 - organisation_success) * failure_cost_share)`, and `takeoff_value = takeoff_chance * takeoff_members *
   (value_per_member * takeoff_scale_value - later_cost_per_member) *
   takeoff_wait_discount * takeoff_counterfactual_adj * takeoff_cost_adj`, added to outcome_total.
4. Apply to every membership or pledge idea, and set the route `modelled` in each.
