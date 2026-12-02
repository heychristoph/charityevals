# Catastrophic-risk template: reach rows for field work, so ideas have a reach total

**What.** `.claude/skills/build-idea-cea/references/idea-rows.json` names, per family, the existing
skeleton row that `scale_share_if_running` multiplies (`reach_factor_into`), but has no entry for
`catastrophic-risk`. That skeleton has no reach row for field work: its "reach" is the money spent on
each area (`cost_total * <a>_cost_share`), inlined in `<a>_deaths_averted`, `<a>_future_dalys` and
`future_animal_harm`.

**Why.** The Tailwind ideas (frontier-lab-accountability and its siblings) are the first
catastrophic-risk ideas. Each has to place the factor itself, and may differ (on the evidence
multiplier, on cost_total, or in one formula but not the inlined copy in `future_animal_harm`). A map
entry naming a row the skeleton lacks would break the tools that splice reach rows before the named row
(src/engine/lint.test.ts `asIdea` uses `findIndex`), and the map holds one row per family while this
family has one per area.

**The fix: in the catastrophic-risk template itself** (the shared template left untouched in this wave):

1. Add reach rows `ai_work_dollars = cost_total * ai_cost_share`, `bio_work_dollars = cost_total *
   bio_cost_share`, `nuclear_work_dollars = cost_total * nuclear_cost_share`.
2. Replace `cost_total * <a>_cost_share` by `<a>_work_dollars` in `<a>_deaths_averted`,
   `<a>_future_dalys` and the three inlined terms of `future_animal_harm` (values unchanged for every
   existing model).
3. Then add `"catastrophic-risk": "ai_work_dollars"` to `reach_factor_into` and one sentence to
   idea-rows.md's recipe: "catastrophic-risk: multiply each area's `<a>_work_dollars` the idea works in
   by `scale_share_if_running`", so every map entry names an existing skeleton row.

frontier-lab-accountability-charityevals already does this for its one area (AI), with
`ai_work_dollars = cost_total * ai_cost_share * scale_share_if_running`.
