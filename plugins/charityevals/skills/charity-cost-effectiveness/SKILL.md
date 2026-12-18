---
name: charity-cost-effectiveness
description: Answer questions about which charities do the most good per dollar with the charityevals MCP server (charityevals.org): find a charity, explain what drives its result, recompute it with the user's own values, compare charities the user names, or rank a cause. Use when asked about a charity's cost-effectiveness, impact per dollar or years of healthy life per $1,000, to compare or rank charities, or how a moral or empirical assumption (discount rate, animal moral weights, a value set) changes the answer.
---

# Charity cost-effectiveness with charityevals

charityevals.org publishes open cost-effectiveness models of charities: its own and ones rebuilt from
evaluators (GiveWell, Animal Charity Evaluators and others). Every model ends on one scale, **years of
healthy life per $1,000 donated**, with a plausible range, so charities in different causes can be put
side by side. The plugin's `charityevals` MCP server answers from the same library as the site. No
sign-in; every tool only reads.

## Tools

- `search_charities(query, cause?)`: find a charity and its ids. Start here whenever the user names a charity.
- `get_model(id)`: what a model says and why: its story, the questions it depends on most, caveats, write-up and sources.
- `run_model(id, values?)`: one model recomputed with the user's values, beside its default figure.
- `compare(ids, values?)`: several charities or models side by side.
- `rank(cause?, values?, limit?)`: the rankings as the site shows them.
- `list_assumptions()`: the values a user can change (ids, defaults, ranges) and the ready-made value sets.

`values` maps an assumption id to a number written as in `list_assumptions` (0.01 is 1%), or names a value
set: `{ "set": "<id>" }`. Call `list_assumptions` before you pass any id you haven't seen in its answer.

## How to answer

1. Find ids with `search_charities`; don't guess them.
2. Quote the range, not only the central figure, and say which values it was run at (the defaults, a
   value set, or the user's numbers). Ranges are wide: say so when two charities' ranges overlap.
3. When the user disagrees with an input, rerun with their value (`run_model`, `compare` or `rank`) rather
   than arguing; show how the answer moved.
4. Compare only the charities the user asks about. Don't add a benchmark, average or peer they didn't name.
5. Explain a result from `get_model` (its story and main drivers), and link the page the tool returns so
   the user can check every number and its source.
6. These are estimates from public evidence, not advice. Say whose model a figure comes from (charityevals'
   own or an evaluator's) and that evaluators have not reviewed or endorsed the site.
7. Reuse terms come with every answer: charityevals' own models are CC BY 4.0 (credit "charityevals
   (charityevals.org)"); a model rebuilt from an evaluator's analysis keeps that evaluator's licence
   (GiveWell's: CC BY-NC-SA). Pass this on when the user wants to publish the figures.

If the MCP server isn't connected, the same data is at https://charityevals.org/llms-full.txt (plain text)
and https://charityevals.org/data/ (JSON and CSV).
