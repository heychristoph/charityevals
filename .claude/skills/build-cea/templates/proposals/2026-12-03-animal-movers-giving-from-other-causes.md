# Policy, research and meta: count the share of an animal mover's shifted giving drawn from other causes

**Status.** Waiting on the owner. The owner chose in December 2026 to keep normalization 2.8's rule (an
animal mover's shifted giving is valued against an ordinary animal charity), so this file records the
route the rule leaves out and the diff that would count it, for the day the rule is revisited. Until
then every model below keeps the route `left-out` with its size and `pending` this file.

**What.** Shifted money in a model filed under animal welfare is valued against an ordinary animal
charity (`prior_dollar_value = @meta.prior_vs_cash × #givedirectly / #cause:global-health ×
#cause:animal-welfare`, normalization.md 2.8, November 2026). That assumes every shifted dollar would
otherwise have gone to another animal charity. Some of it would have gone to global health or other
causes, and at the site's default values a dollar there does far more: at the defaults the global
health portfolio is about 19.6 years of healthy life per $1,000, the animal welfare portfolio about
0.0005 (a 1:10,000 chicken), 0.005 at a 1:1,000 chicken and 1.67 at Rethink Priorities' chicken
weight with the default pain conversion (2026-12-03). Only under the animal-focused values (a third of
a person, about 107 hours of healthy life per day of disabling pain) is the animal portfolio worth more,
about 132 against 14.3.

**Models affected.** Every animal-welfare model with the moved-money rows (`prior_dollar_value`):
Animal Charity Evaluators (ours), Rethink Priorities (ours), animal-welfare-estimates,
farmed-animal-life-quality, ai-farm-observatory, animal-movement-growth, animal-senior-talent,
animal-talent-placements, animal-welfare-academic-research, foundational-animal-welfare-research,
global-south-intervention-research, wild-animal-welfare-technology, agi-animal-welfare-forecasting,
ai-animals-field-coordination, ai-first-animal-incubator.

**Why one rule for all.** Counting it in one idea alone (farmed-animal-life-quality, whose question is
exactly whether research moves money from other causes into animal welfare) would rank that idea below
every other animal mover for a counting rule, not for its work (impact-routes.md section 3).

**The anchor, and its weakness.** No survey says where animal donors' other giving would go. The nearest:
Rethink Priorities' EA Survey cause-priority questions (many donors rank both global poverty and animal
welfare highly), Faunalytics' donor research (most animal donors also give to other causes), and the
2024 EA Forum debate week on animal welfare against global health (a stated preference, no money moved).
A shared fact would be a ranged judgment.

**The diff.**

1. facts/meta.json: `animal_shift_from_other_causes` {low 0, best 0.15, high 0.4} and its split
   (global health; the rest at an ordinary charity of the cause it came from), sourced as above.
2. In each model above, the prior becomes the mix the site already has for a mover across causes
   (`priorDollarValueMix`, normalization.md 2.8, "a mover across causes"): `@meta.prior_vs_cash ×
   #givedirectly / #cause:global-health × ((1 − s) × #cause:animal-welfare + s × #cause:global-health)`,
   s the new fact; INV-12 and `scripts/moved-money.py` learn the form.
3. Re-run `scripts/audit-model.ts` on each and restate the results; at the defaults most fall below zero.

**Sizes found (quick estimates, 2026-12-03).** farmed-animal-life-quality, with 15% of its persuaded giving's
shifted half drawn from global health: at the site's own prior for shifted money (an ordinary global health charity,
`@meta.prior_vs_cash × #givedirectly`), about 81 times its result, negative, at the defaults, 8 times at a 1:1,000
chicken, and a gain of about 1% at Rethink Priorities' chicken weight, where GiveDirectly's result is below zero through
the animals its recipients eat. If the money would have gone to GiveWell's Top Charities (`value_global_health`), as
for donors who read cost-effectiveness research, about 2,800 times, 280 times and 73% of the result, all losses.
Which prior is right for animal movers' donors is part of the decision. The other models were not sized.
