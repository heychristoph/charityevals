# Idea rows: make `later_years_scale_share` a shared fact

**What.** Add `later_years_scale_share` to facts/new_charity.json (low 0.6, best 0.8, high 1; source:
Ambitious Impact's CEA template of its 2026 idea reports, Main CEA!B21:B22, first-year against at-scale
fixed costs) and have the idea row read it: in `.claude/skills/build-idea-cea/references/idea-rows.json`
replace the row's `value`/`kind`/`source` with `"formula": "@new_charity.later_years_scale_share"`, keeping the
explainer's "unless the idea's write-up plans otherwise" (a sourced input then replaces it).

**Why.** Every idea model types the same 80% (60% to 100%) judgment, so preflight's shared-fact-pair check
flags it (medium) in the second idea model built (insect-farming-lmics-charityevals against
juvenile-fish-welfare-charityevals). It is one shared default, like budget_year_1 and fixed_costs_at_scale.

**Diff.** facts/new_charity.json: one row. idea-rows.json: the row above. The two idea models
(juvenile-fish-welfare-charityevals, insect-farming-lmics-charityevals): the row becomes the formula,
value-preserving; re-stamp the pilot's passing audit (scripts/restamp.ts). Keep src/engine/lint.test.ts's idea
build passing.
