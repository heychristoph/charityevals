# Idea rows: read the later years' growth from a shared fact

**What.** `later_years_scale_share` in `.claude/skills/build-idea-cea/references/idea-rows.json` is a typed
judgment (80%, 60% to 100%, anchored on Ambitious Impact's CEA template) that every idea model copies
unless its write-up plans otherwise. The second idea model (`animal-movement-growth-charityevals`) gets a
medium preflight finding, `shared-fact` "typed into juvenile-fish-welfare-charityevals too", and every
later idea will get the same one.

**Why.** It is one figure (how fast a new charity grows into its full budget), not a per-idea quantity, so
by build-cea principle 1 it belongs in facts/, which also stops the pair check firing for each new idea.
A waiver would say "different quantities", which they aren't. Not done on the branch: it changes the
audited pilot (a value-preserving restamp) and facts/new_charity.json, which every idea branch in the
wave touches, so it is safer applied once between waves.

**The diff.**

1. facts/new_charity.json: add `later_years_scale_share` (domain share, value 0.6 / 0.8 / 1, kind
   judgment, the source and cell now on the idea row, explainer: the average size of years two to five
   against the full-size budget).
2. idea-rows.json: the row becomes `"formula": "@new_charity.later_years_scale_share"`, explainer "the
   shared growth of a new charity into its full budget (facts: new_charity.later_years_scale_share);
   replace it only by the idea write-up's own plan, as a sourced input".
3. Both idea models (`juvenile-fish-welfare-charityevals`, `animal-movement-growth-charityevals`) read
   the fact: same value and range, so their results don't move; restamp the pilot (`scripts/restamp.ts`).
4. src/engine/lint.test.ts builds an idea from the rows: keep it passing.
