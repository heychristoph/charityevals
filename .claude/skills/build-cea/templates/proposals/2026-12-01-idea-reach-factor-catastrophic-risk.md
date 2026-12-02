# Idea rows: where scale_share_if_running goes in a catastrophic-risk idea

**What.** `.claude/skills/build-idea-cea/references/idea-rows.json` names, per family, the reach total
that `scale_share_if_running` multiplies (`reach_factor_into`), but has no entry for `catastrophic-risk`,
whose field work has no reach row: its "reach" is the money spent on each area
(`cost_total * <a>_cost_share`, inlined in `<a>_deaths_averted`, `<a>_future_dalys` and
`future_animal_harm`).

**Why.** The Tailwind ideas (frontier-lab-accountability and its nine siblings) are the first
catastrophic-risk ideas. Each has to place the factor itself; without a recipe they may differ (on
the evidence multiplier, on cost_total, or in one formula but not the inlined copy in
`future_animal_harm`).

**Diff.** In idea-rows.json:

```json
"reach_factor_into": {
  ...,
  "catastrophic-risk": "ai_work_dollars"
}
```

and in idea-rows.md's recipe step 1, one sentence: "catastrophic-risk: add the reach row
`<a>_work_dollars = cost_total * <a>_cost_share * scale_share_if_running` for each area the idea works
in, and replace `cost_total * <a>_cost_share` by it in `<a>_deaths_averted`, `<a>_future_dalys` and
`future_animal_harm`." frontier-lab-accountability-charityevals does exactly this for its one area (AI).
