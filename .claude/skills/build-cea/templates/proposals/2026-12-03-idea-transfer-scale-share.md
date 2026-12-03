# Idea rows (I4): for a transfer-type idea, a charity that stays small also spends less

**What.** In the direct form of I4 (.claude/skills/build-idea-cea/references/idea-rows.md),
`scale_share_if_running = @meta.success_chance_new_org / @new_charity.survival_chance` (about 0.70) cuts
an idea's reach for "a running charity that stays small", while its later-year budget stays at full size.
For most direct ideas that is right: a small charity still pays most of its fixed costs and reaches fewer
people per dollar. For an idea whose budget is mostly the goods it hands out (free food, cash, nets,
supplements), staying small means raising and spending less, not buying fewer goods per dollar: the
goods' cost scales with the reach. Cutting the reach and not the goods' cost lowers the result per dollar
for something that mostly lowers the charity's size.

**Why.** The audit of free-vegan-food-charityevals (audit-r1, finding 11, an owner note, 2026-12-03)
found that applying `scale_share_if_running` to the variable costs as well as the reach raises that
idea's result by about 37% (0.0735 to 0.101 at the time). The model follows I4 as written, so the idea
keeps the current form; this file is the proposal, for the owner's decision.

**The diff.**

1. idea-rows.md I4, direct form: add "Where variable costs (the goods and their delivery) are over half
   the later-year budget, `scale_share_if_running` also multiplies `variable_costs_later_years`, so a
   running charity that stays small spends less on goods as well as reaching fewer people. The fixed
   costs stay whole."
2. references/idea-rows.json: `later_year_budget` reads
   `fixed_costs_at_scale + variable_costs_later_years * if(variable_share > 0.5, scale_share_if_running, 1)`,
   or the builder applies it by hand with the reason in the explainer.
3. src/engine/lint.ts `idea` checks: allow the factor on `variable_costs_later_years`.
4. Re-run the direct ideas whose variable costs are over half their budget (free-vegan-food first) and
   restamp their audits.

**Weakness.** A charity that stays small may still buy at a worse price (no bulk discount), so the true
factor on variable costs is between 0.70 and 1; the proposal takes the simpler end and leaves bulk prices
to each idea's cost inputs.
