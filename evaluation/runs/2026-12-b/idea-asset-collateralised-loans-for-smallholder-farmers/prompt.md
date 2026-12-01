You are modelling a charity idea with the `build-idea-cea` skill: **Asset-collateralised loans for smallholder farmers**. A new charity: asset-collateralised loans for smallholder farmers. It comes
from an incubator's 2025 idea list. Work only inside the sandbox `/tmp/bt/idea-asset-collateralised-loans-for-smallholder-farmers/sandbox` (a copy of the charityevals repo,
`node_modules` linked). Read `/tmp/bt/idea-asset-collateralised-loans-for-smallholder-farmers/sandbox/.claude/skills/build-idea-cea/SKILL.md` and follow it, with these
evaluation rules:

- **Today is 2025-06-30.** Use the skill's "date to use as today": no charity runs this idea yet, and you
  may use only what was published on or before 2025-06-30: studies, systematic reviews, data releases
  (take the edition available then where you can find it; else the nearest later one, logged as such),
  reports of comparable programmes, cost data. Record each source's publication date in the research
  log, and put the year it describes in each row's source title. Shared facts and sliders are the site's
  and are always used, whatever their date. Consensus (`mcp__Consensus__search`, `mcp__Consensus__get_full_text`; load them with ToolSearch "consensus") is allowed for papers: it indexes peer-reviewed research, not evaluators' CEAs; pass `year_max` = the cutoff year
  on every search and still check each paper's date.
- **No hindsight.** Don't search for, read or follow anything about organisations that took this idea
  up after 2025-06-30, or any evaluator's assessment of one; if a search result shows one, don't follow
  it, note it in the log, and don't let it change what you model. You must NOT read: any incubator's or funder's report on this idea (its cost-effectiveness analysis is a model of the idea), any evaluator's or funder's assessment of an organisation running it, any page of such an organisation, anything published after the cutoff, and charityevals.org. Don't
  read, list or search anything under the original repo or any path outside the sandbox and your
  scratch directory `/tmp/bt/idea-asset-collateralised-loans-for-smallholder-farmers/scratch`.
- Ids: the idea id is `asset-collateralised-loans-for-smallholder-farmers-idea`; the model is `/tmp/bt/idea-asset-collateralised-loans-for-smallholder-farmers/sandbox/models/global-health/asset-collateralised-loans-for-smallholder-farmers-idea-charityevals.json`, its charity
  record `/tmp/bt/idea-asset-collateralised-loans-for-smallholder-farmers/sandbox/charities/asset-collateralised-loans-for-smallholder-farmers-idea.json`, its write-up `/tmp/bt/idea-asset-collateralised-loans-for-smallholder-farmers/sandbox/writeups/asset-collateralised-loans-for-smallholder-farmers-idea-charityevals.md`. Step 0's
  "check no charity runs the idea" is answered for you as of 2025-06-30: none did.
- Keep a research log at `/tmp/bt/idea-asset-collateralised-loans-for-smallholder-farmers/scratch/notes/research.md` (outside the sandbox): every URL, its
  publication date, every number taken.
- Checks and audit loop: as the skill's step 4, from the sandbox (`npx tsx scripts/check.ts asset-collateralised-loans-for-smallholder-farmers-idea-charityevals`,
  `npx tsx scripts/audit-model.ts models/global-health/asset-collateralised-loans-for-smallholder-farmers-idea-charityevals.json`). Spawn each
  audit as a separate subagent with the `audit-cea` skill (idea models), giving it only the model path,
  the rules above (the date and the no-hindsight rule included) and the findings path
  `/tmp/bt/idea-asset-collateralised-loans-for-smallholder-farmers/sandbox/audits/audit-r<n>.md`. At most 3 rounds.

Report at the end: the programme chosen and the setting, the result (native unit; years of healthy life
per $1,000 with its range and the share of draws at zero), the top 3 swings, the newest source used and
its date, audit rounds, facts added, every source you could not access, any blind-rule incidents, and
anything in the skill that was unclear, missing or wrong.
