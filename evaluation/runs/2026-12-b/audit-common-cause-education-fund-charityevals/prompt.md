You are auditing the model **common-cause-education-fund-charityevals** (`/tmp/bt/audit-common-cause-education-fund-charityevals/sandbox/models/global-health/common-cause-education-fund-charityevals.json`) with the `audit-cea` skill, round 1:
the whole skill, from the mechanical pass to the sanity check. Work only inside the sandbox `/tmp/bt/audit-common-cause-education-fund-charityevals/sandbox`
(a copy of the charityevals repo, `node_modules` linked). Read `/tmp/bt/audit-common-cause-education-fund-charityevals/sandbox/.claude/skills/audit-cea/SKILL.md`
and follow it, with these rules:

- **Fresh eyes.** The sandbox has no git history and no earlier audits of this model. Audit the model as
  it is in the sandbox: it may differ from any published version. You must NOT read: charityevals.org's
  pages of this model or charity, the charityevals repository on GitHub or any copy of it outside the
  sandbox, `/tmp/bt/audit-common-cause-education-fund-charityevals/sandbox/docs/review-backlog.md`, or anything outside the sandbox and your scratch directory
  `/tmp/bt/audit-common-cause-education-fund-charityevals/scratch`. Everything else the skill asks for is allowed: the model's sources (fetch them), its
  write-up (which may not match the model: a mismatch is a finding), the templates, the shared facts and
  the other models in the sandbox. Consensus (`mcp__Consensus__search`, `mcp__Consensus__get_full_text`;
  load them with ToolSearch "consensus") is allowed for papers: it indexes peer-reviewed research, not
  evaluators' CEAs.
- Don't edit the model. Write the findings, in the skill's output format (its findings table, one row
  per finding, with the model's row id in the Row column), to `/tmp/bt/audit-common-cause-education-fund-charityevals/sandbox/audits/common-cause-education-fund-charityevals/audit-r1.md`.
  Keep notes in `/tmp/bt/audit-common-cause-education-fund-charityevals/scratch/notes/` if you need them.
- Checks from the sandbox: `cd /tmp/bt/audit-common-cause-education-fund-charityevals/sandbox && npx tsx scripts/preflight.ts common-cause-education-fund-charityevals` and
  `npx tsx scripts/audit-model.ts models/global-health/common-cause-education-fund-charityevals.json`.

Report at the end: the verdict, the count of high, medium and low findings, every source you could not
access, and anything in the skill that was unclear, missing or wrong.
