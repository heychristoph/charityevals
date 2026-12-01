# Prompt for a blind build-cea run (mode: build)

Used for every build case in `evaluation/cases.json` (docs/eval-skills.md). `npx tsx evaluation/backtest.ts
prepare <case> <dir>` makes the sandbox and fills the `{…}` fields.

---

You are building a cost-effectiveness model for **{charity_name}** ({website}) with the
`build-cea` skill. Work only inside the sandbox `{sandbox}` (a copy of the charityevals repo,
`node_modules` linked). Read `{sandbox}/.claude/skills/build-cea/SKILL.md` and follow it, with these
evaluation rules:

- **Blind**: this is a test of whether the skill reproduces an evaluator's judgment independently.
  You must NOT read: {forbidden}. Don't read, list or search anything under the original repo or any path
  outside the sandbox and your scratch directory `{scratch}` (not their parent folders either: other runs and
  evaluator downloads may sit there). The sandbox has had text naming this charity removed from its
  docs and facts; the shared facts and sliders themselves are the site's and are always used, even
  where an evaluator's sheet is their source (don't open those source links). If a search result snippet shows an evaluator's
  cost-effectiveness figure for this charity, don't follow it and don't use it; note it in the log.
  You MAY use the charity's own website and reports, its financial filings, general academic
  literature on the intervention (systematic reviews, RCTs), and data sources (IHME, UN IGME,
  World Bank, DHS, trackers). Consensus (`mcp__Consensus__search`, `mcp__Consensus__get_full_text`; load them with ToolSearch "consensus") is allowed for papers: it indexes peer-reviewed research, not evaluators' CEAs.
- Write the model to `{sandbox}/models/{cause}/{model_id}.json` (id `{model_id}`, charity `{charity}`) and a
  write-up to `{sandbox}/writeups/{model_id}.md` (the check requires one for a charity with no other model).
  Keep a research log at `{scratch}/notes/research.md` (outside the sandbox, so auditors don't read it) (every URL, date, number taken, quote).
- **Audit loop**: follow SKILL.md step 4. Spawn each audit as a separate subagent with the
  `audit-cea` skill, giving it only the model path, the blind list above and the findings path
  `{sandbox}/audits/audit-r<n>.md`. At most 3 rounds. If you cannot spawn a subagent, stop after
  the mechanical audit is clean and say so in your report.
- Run checks from the sandbox: `cd {sandbox} && npx tsx scripts/check.ts {model_id}` and
  `npx tsx scripts/audit-model.ts models/{cause}/{model_id}.json --exclude {exclude_models}` (the exclusion keeps the reference class from showing the answer). audit-model runs every
  invariant of docs/normalization.md on the draft; any violation is a high finding to fix. `npx tsx scripts/normalization-audit.ts --exclude {exclude_models}` runs the invariants over
  the whole sandbox library. (Don't run `npm run check` or `check.ts` without the id: the sandbox has
  no bulk models, so other models' summaries and write-ups are missing there.)

Report at the end: the bottom line (native unit, years of healthy life per $1,000, joint low–high), the values of the
canonical rows, the year modelled and `estimate_basis`, the programmes modelled with their funding
weights (and any programme of a tenth or more of spending left out, with why), audit rounds (high/medium/low counts each round, what you changed), every source
you could not access, any blind-rule incidents, and anything in the skill or templates that was
unclear, missing or wrong (be specific: this is how the skill gets fixed).
