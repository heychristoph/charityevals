You are importing **The Life You Can Save's** published cost-effectiveness analysis of **Village Enterprise** with the
`import-cea` skill: Village Enterprise: evaluation and cost-effectiveness analysis, https://www.thelifeyoucansave.org/evaluation-hub/village-enterprise/. Work only inside the sandbox `/tmp/bt/import-village-enterprise/sandbox` (a copy of the
charityevals repo, `node_modules` linked). Read `/tmp/bt/import-village-enterprise/sandbox/.claude/skills/import-cea/SKILL.md` and
follow it, with these evaluation rules:

- **What you may read.** The source above and what The Life You Can Save publishes with it about this charity
  (its write-up, the sheet and the tabs it links): that is what you are importing. The charity's own
  site, general literature and data sources, as the skill allows. Other models in the sandbox, including
  The Life You Can Save's imports of other charities (the skill's worked examples).
- **Blind to the repo's own import and to every other evaluator.** The sandbox has none of this
  charity's models (any owner's), write-ups or audits, and text naming it was removed. You must NOT read:
  the repo's own import of this source; charityevals.org's pages of this charity, and any copy of the charityevals repository outside the sandbox. Don't read, list or search anything under the original repo or any path outside the
  sandbox and your scratch directory `/tmp/bt/import-village-enterprise/scratch`. If a search result shows another evaluator's figure for
  this charity, don't follow it and don't use it; note it in the log. Shared facts and sliders are the
  site's and are always used. Consensus (`mcp__Consensus__search`, `mcp__Consensus__get_full_text`; load them with ToolSearch "consensus") is allowed for papers: it indexes peer-reviewed research, not evaluators' CEAs.
- **No charity-specific converters.** The sandbox keeps the generic tools (`scripts/sheet-dump.py`,
  `scripts/convert-sheet.py`, `scripts/convert-guesstimate.py`); the per-evaluator import scripts are
  not in it, since they encode the repo's import. Build the model by hand from the sheet dump, or with
  the generic converter and a spec you write.
- Write the model to `/tmp/bt/import-village-enterprise/sandbox/models/global-health/village-enterprise-the-life-you-can-save-blind.json` (id `village-enterprise-the-life-you-can-save-blind`, charity `village-enterprise`,
  owner `the-life-you-can-save`) and a write-up to `/tmp/bt/import-village-enterprise/sandbox/writeups/village-enterprise-the-life-you-can-save-blind.md`. Put every figure the source
  shows in `expected` where the skill says to. Keep a research log at `/tmp/bt/import-village-enterprise/scratch/notes/research.md`
  (outside the sandbox): every URL, tab and cell read, every number taken.
- **Checks**: `cd /tmp/bt/import-village-enterprise/sandbox && npx tsx scripts/preflight.ts village-enterprise-the-life-you-can-save-blind` and `npx tsx scripts/check.ts
  village-enterprise-the-life-you-can-save-blind` until every `expected` reproduces; `npx tsx scripts/audit-model.ts models/global-health/village-enterprise-the-life-you-can-save-blind.json`.
  Then one audit round: spawn a subagent with the `audit-cea` skill, giving
  it only the model path, the rules above and the findings path `/tmp/bt/import-village-enterprise/sandbox/audits/audit-r1.md`; fix and
  re-audit while a high finding remains, at most 3 rounds.

Report at the end: the bottom line in the source's own unit and view (and the source's own figure next
to it), years of healthy life per $1,000 in our view with its joint low–high, how many `expected` values
reproduce and any that don't (with why), each standard step our view adds after the evaluator's bottom
line, audit rounds, every source you could not access, any blind-rule incidents, and anything in the
skill that was unclear, missing or wrong.
