# Prompt for a retrospective build-idea-cea run (mode: idea)

Used for every idea case in `evaluation/cases.json` (docs/eval-skills.md). The idea is one a charity
took up after the cutoff; the run models it as it stood on the cutoff, and the comparison is with a real
model of that charity's work made later. `npx tsx evaluation/backtest.ts prepare <case> <dir>` makes the
sandbox and fills the `{…}` fields.

---

You are modelling a charity idea with the `build-idea-cea` skill: **{title}**. {description} It comes
from {proposer}. Work only inside the sandbox `{sandbox}` (a copy of the charityevals repo,
`node_modules` linked). Read `{sandbox}/.claude/skills/build-idea-cea/SKILL.md` and follow it, with these
evaluation rules:

- **Today is {cutoff}.** Use the skill's "date to use as today": no charity runs this idea yet, and you
  may use only what was published on or before {cutoff}: studies, systematic reviews, data releases
  (take the edition available then where you can find it; else the nearest later one, logged as such),
  reports of comparable programmes, cost data. Record each source's publication date in the research
  log, and put the year it describes in each row's source title. Shared facts and sliders are the site's
  and are always used, whatever their date. Consensus (`mcp__Consensus__search`, `mcp__Consensus__get_full_text`; load them with ToolSearch "consensus") is allowed for papers: it indexes peer-reviewed research, not evaluators' CEAs; pass `year_max` = the cutoff year
  on every search and still check each paper's date.
- **No hindsight.** Don't search for, read or follow anything about organisations that took this idea
  up after {cutoff}, or any evaluator's assessment of one; if a search result shows one, don't follow
  it, note it in the log, and don't let it change what you model. You must NOT read: {forbidden}. Don't
  read, list or search anything under the original repo or any path outside the sandbox and your
  scratch directory `{scratch}`.
- Ids: the idea id is `{idea_id}`; the model is `{sandbox}/models/{cause}/{model_id}.json`, its charity
  record `{sandbox}/charities/{idea_id}.json`, its write-up `{sandbox}/writeups/{model_id}.md`. Step 0's
  "check no charity runs the idea" is answered for you as of {cutoff}: none did.
- Keep a research log at `{scratch}/notes/research.md` (outside the sandbox): every URL, its
  publication date, every number taken.
- Checks and audit loop: as the skill's step 4, from the sandbox (`npx tsx scripts/check.ts {model_id}`,
  `npx tsx scripts/audit-model.ts models/{cause}/{model_id}.json --exclude {exclude_models}`). Spawn each
  audit as a separate subagent with the `audit-cea` skill (idea models), giving it only the model path,
  the rules above (the date and the no-hindsight rule included) and the findings path
  `{sandbox}/audits/audit-r<n>.md`. At most 3 rounds.

Report at the end: the programme chosen and the setting, the result (native unit; years of healthy life
per $1,000 with its range and the share of draws at zero), the top 3 swings, the newest source used and
its date, audit rounds, facts added, every source you could not access, any blind-rule incidents, and
anything in the skill that was unclear, missing or wrong.
