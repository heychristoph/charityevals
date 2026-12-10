# Proposal: one shared fact for the US meal ratio

**What.** Add `@sad_factors.us_meal_vs_reference` (judgment, 1.5, from 0.75 to 3: docs/normalization.md,
"Diet change", "US meals 1.5 (0.75–3)", the ratio of Animal Charity Evaluators' 2025 US and Brazil meal tabs)
and have every diet row that types it read the fact instead.

**Why.** The figure is typed as a labelled judgment into about nine models, ours and imports. To find
them: every diet row that types the US ratio 1.5 (0.75–3), that is the `*meal_mix*` rows of models/ with that
value (`grep -rln '"best": 1.5' models/ | xargs grep -l 'meal_mix'`, then check each row's range), and the
readers named by preflight's `shared-fact us_meal_mix` lines. Preflight's shared-fact check flags each new copy (medium);
adding the fact alone makes INV-4 flag all of them at once, so it has to land in one change.

**Diff.** facts/sad_factors.json: the row above. Each of those rows: `"formula": "@sad_factors.us_meal_vs_reference"`
in place of `value`/`kind` (imports keep `published`). Value-preserving: re-stamp the passing receipts
(`npx tsx scripts/restamp.ts <ids> --note "US meal ratio read from the shared fact"`). templates.md,
diet-change: "the US ratio reads `@sad_factors.us_meal_vs_reference`".
