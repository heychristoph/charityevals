You are importing **Animal Charity Evaluators's** published cost-effectiveness analysis of **Animal Welfare Observatory** with the
`import-cea` skill: Animal Welfare Observatory review, https://animalcharityevaluators.org/charity-review/animal-welfare-observatory/. Work only inside the sandbox `/tmp/bt/import-animal-welfare-observatory/sandbox` (a copy of the
charityevals repo, `node_modules` linked). Read `/tmp/bt/import-animal-welfare-observatory/sandbox/.claude/skills/import-cea/SKILL.md` and
follow it, with these evaluation rules:

- **What you may read.** The source above and what Animal Charity Evaluators publishes with it about this charity
  (its write-up, the sheet and the tabs it links): that is what you are importing. The charity's own
  site, general literature and data sources, as the skill allows. Other models in the sandbox, including
  Animal Charity Evaluators's imports of other charities (the skill's worked examples).
- **Blind to the repo's own import and to every other evaluator.** The sandbox has none of this
  charity's models (any owner's), write-ups or audits, and text naming it was removed. You must NOT read:
  the repo's own import of this source; charityevals.org's pages of this charity, and any copy of the charityevals repository outside the sandbox. Don't read, list or search anything under the original repo or any path outside the
  sandbox and your scratch directory `/tmp/bt/import-animal-welfare-observatory/scratch`. If a search result shows another evaluator's figure for
  this charity, don't follow it and don't use it; note it in the log. Shared facts and sliders are the
  site's and are always used. Consensus (`mcp__Consensus__search`, `mcp__Consensus__get_full_text`; load them with ToolSearch "consensus") is allowed for papers: it indexes peer-reviewed research, not evaluators' CEAs.
- **No charity-specific converters.** The sandbox keeps the generic tools (`scripts/sheet-dump.py`,
  `scripts/convert-sheet.py`, `scripts/convert-guesstimate.py`); the per-evaluator import scripts are
  not in it, since they encode the repo's import. Build the model by hand from the sheet dump, or with
  the generic converter and a spec you write.
- Write the model to `/tmp/bt/import-animal-welfare-observatory/sandbox/models/animal-welfare/animal-welfare-observatory-ace-blind.json` (id `animal-welfare-observatory-ace-blind`, charity `animal-welfare-observatory`,
  owner `ace`) and a write-up to `/tmp/bt/import-animal-welfare-observatory/sandbox/writeups/animal-welfare-observatory-ace-blind.md`. Put every figure the source
  shows in `expected` where the skill says to. Keep a research log at `/tmp/bt/import-animal-welfare-observatory/scratch/notes/research.md`
  (outside the sandbox): every URL, tab and cell read, every number taken.
- **Checks**: `cd /tmp/bt/import-animal-welfare-observatory/sandbox && npx tsx scripts/preflight.ts animal-welfare-observatory-ace-blind` and `npx tsx scripts/check.ts
  animal-welfare-observatory-ace-blind` until every `expected` reproduces; `npx tsx scripts/audit-model.ts models/animal-welfare/animal-welfare-observatory-ace-blind.json`.
  Then one audit round: spawn a subagent with the `audit-cea` skill, giving
  it only the model path, the rules above and the findings path `/tmp/bt/import-animal-welfare-observatory/sandbox/audits/audit-r1.md`; fix and
  re-audit while a high finding remains, at most 3 rounds.

Report at the end: the bottom line in the source's own unit and view (and the source's own figure next
to it), years of healthy life per $1,000 in our view with its joint low–high, how many `expected` values
reproduce and any that don't (with why), each standard step our view adds after the evaluator's bottom
line, audit rounds, every source you could not access, any blind-rule incidents, and anything in the
skill that was unclear, missing or wrong.
