# Idea models: count a movement's growth after the budget, as a long shot, in every membership or pledge idea

**What.** Idea rule I1 (build-idea-cea references/idea-rows.md) counts only what the new charity's first
five years buy: "Never reach or flows bought after the budget ends." For an idea whose members fund its
later growth themselves (a membership movement, a pledge community), most of the expected value can sit
after year five, in a small chance that it spreads far. No idea model counts it today.

**Why.** prosocial-movement-charityevals (December 2026) sized the route at the owner's request: a chance
of about 1 in 360 (the shared 55.7% that a new organisation succeeds × 0.5% that it then reaches a million
members or more within about 40 years, from base rates for new religions and secular congregations), about
3 million members joining, each valued as a base-case member net of the movement's own cost of reaching
them, after the longer wait, at half the value of money at that scale and 30% of the credit to the founding
years: about 1.3 times the model's result at its expected value. Adding it to one idea alone would rank it
for a counting rule, not for its work (impact-routes.md section 3, "one consistent way"), so the model keeps
the route left out, with its size, and `pending` this file.

**Two problems to solve first.**
- The simulation (src/engine/montecarlo.ts) runs 1,000 draws, so an event of about 1 in 360 comes up
  about 3 times on average, and in this model's seeded draws not at all; the stored risk-weighted values
  then miss it.
- The risk factor (src/engine/model.ts `riskNode`) divides the risk-weighted value by the middle of the
  smooth draws, which a long shot at its chance raises. Counted as built, this long shot lowered the
  page's figure by about a fifth at 1,000 draws (about an eighth at 20,000; the model's audit-r5)
  instead of raising it slightly.
  A fix would draw rare single events by stratifying on them (each branch's draws weighted by its chance)
  and anchor the factor so that a positive long shot never lowers the headline.

**Scope.** Every idea model whose members or supporters fund its later growth (pledge and membership
ideas, chapter-based movements), with the same base rates and the same treatment of the risk setting.

**Ordinary growth.** Growth after the budget short of a takeoff (a successful movement keeping its size on
members' money) stays left out under I1 in this proposal: it is about 15% of the base case in
prosocial-movement-charityevals and has no long-shot problem, so it can be decided on its own.

**The diff.**
1. Engine first: in src/engine/montecarlo.ts, draw each single event with a chance under 1% by
   stratifying (a share of the draws with it happening, weighted back to its chance), so the stored
   quantiles and risk-weighted values include it; in src/engine/model.ts `riskNode`, anchor the factor so
   that adding a positive event never lowers the headline. A rule change (scripts/rule-change.ts), since
   it moves every model with a rare single event.
2. build-idea-cea references/idea-rows.md, I1: add an exception: "A membership or pledge idea whose
   members fund its later growth counts the chance it takes off, as one event drawn with
   organisation_success (rows below), never ordinary growth."
3. build-idea-cea references/idea-rows.json: the rows, as in prosocial-movement-charityevals' build:
   `takeoff_given_success` (judgment, 0.5%, 0.1% to 2%: base rates from Barker 1999, Ethical Culture,
   Sunday Assembly, Alcoholics Anonymous), `takeoff_chance = organisation_success * takeoff_given_success`
   (single_event, with organisation_success), `takeoff_members` (1 million to 20 million, best 3 million),
   `takeoff_join_years` (10 to 35, best 20), `takeoff_wait_discount = (1 + $discount_rate) ^
   -(takeoff_join_years - join_wait_years)`, `value_per_member = (moved_value + careers_value) /
   (new_members * success_adj)`, `later_cost_per_member = cost_per_chapter_year /
   new_regulars_per_chapter_year * prior_dollar_value * mobiliser_share`, `takeoff_scale_value` (0.3 to
   0.8, best 0.5), `takeoff_credit_share` (0.1 to 0.6, best 0.3), and `takeoff_value = takeoff_chance *
   takeoff_members * (value_per_member - later_cost_per_member) * takeoff_wait_discount *
   takeoff_scale_value * takeoff_credit_share`, added to outcome_total.
4. Apply to every membership or pledge idea, and set the route `modelled` in each.
