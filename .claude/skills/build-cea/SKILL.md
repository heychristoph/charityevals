---
name: build-cea
description: Build charityevals' own cost-effectiveness analysis (CEA) for a charity from public evidence (annual reports, audited financials, program data, studies, evaluator reviews), as a model JSON from a fixed template per intervention family that ends in years of healthy life per 1,000 dollars by the site's standard steps. Runs an independent audit (audit-cea skill, separate subagent) and fixes until no high-severity findings remain. Use when asked to model, evaluate, build a CEA for, or estimate the cost-effectiveness of a charity that has no evaluator CEA to import (to import a published CEA, use import-cea; ideas: build-idea-cea).
---

# Build a CEA

This skill produces charityevals' own model of one charity, `models/<cause>/<charity>-charityevals.json`:
from what the charity spent in a year and what that did to **years of healthy life per 1,000 dollars
donated**, the site's one scale. The loop: research, list every route ([references/impact-routes.md](references/impact-routes.md)), build from a template, preflight, an independent
audit (audit-cea, fresh subagent), fix, verify until no high or medium finding remains. Terms (uov, SAD,
canonical row, INV-n, Convention n): [glossary](references/templates.md#glossary).

1. **One consistent way.** Every conversion, value of a death, discount, cash benchmark, currency rate,
   household size, species weight, SADs figure, years a won reform counts, pledges kept and sign
   convention is the site's shared one (docs/normalization.md sections 2 and 3); two models of a family
   differ only where the charities differ.
2. **Best guesses**: a cautious figure beside others' best guesses ranks unfairly; caution goes into
   the range.
3. **Every number accounted for**: a sourced fact (URL, retrieval date, quote or page), a shared
   figure, or a labelled judgment (`kind: "judgment"`) with a reason, an anchor and a range.
4. **Faithful to the evidence**: thin evidence gets a wide range and a plain sentence.
5. **Fix, don't flag.** An inconsistency you find is fixed; a
   template or family-doc gap gets a proposal (step 3).

The templates read every shared figure their family needs and pass every check as they stand. `npx tsx scripts/preflight.ts <id>` enforces the mechanical rules: run it as you go. Check [references/common-misses.md](references/common-misses.md) before the first audit.

## 0. Scope and setup

- Inputs: the charity's name or website; optionally an output path, a **blind list** (sources you must
  not read, for test runs: docs/eval-skills.md) and a date to use as today. Reading shared facts and
  sliders in a blind run isn't peeking; don't open their source links or use an evaluator's figure for
  this charity you happen to see.
- Read assumptions/default.json, the facts/*.json labels, src/engine/templates.ts and
  [references/templates.md](references/templates.md) (its **Conventions** first). Skim a model of the
  family or intervention unless the blind list forbids it.
- A charityevals model of the charity exists already: update it.
- **What to model: every programme**, in the latest year with audited financials and reach for the
  same period, main programme first: branches of one model when they share a family (Convention 4),
  else one model per family (`<charity>-charityevals-<program>`), each matching its line in
  `charities/<id>.json` (`spending`, `lines`: normalization.md 2.17). Grants to sister organisations
  count as the activities they fund; technical assistance: references/technical-assistance.md. Never a
  case study, pilot or other year in place of the programme. Thin or no outcome data: Convention 12,
  never another model's result.
- An Ambitious Impact idea-stage model of this charity (`theoretical`) goes once yours is in models/:
  add its id and reason to `REMOVE` in scripts/aim-theoretical.py and run it. Yours is never `theoretical`.

## 1. Pick the template family

| Family | Use for | Unit (native → output) | Usual `estimate_basis` |
|---|---|---|---|
| `direct-health` | deaths and illness averted: nets, seasonal malaria chemoprevention (SMC), vitamin A, vaccines, deworming, malnutrition, maternal care | uov | unit_cost |
| `cash-income` | cash transfers, graduation, agriculture or livelihood programmes measured in consumption | uov | unit_cost |
| `wellbeing` | psychotherapy, mental-health care, life satisfaction or depression scores | wellby | unit_cost |
| `corporate-campaign` | cage-free, broiler, fish or shrimp stunning and other company or producer reforms, accountability on pledges | SADs → ced | past_average |
| `diet-change` | institutional meal replacement, pledges, cooking classes, plant-based outreach | SADs → ced | unit_cost (past_average for won menu changes) |
| `policy-research-meta` | legislation, research, fundraising/meta, capacity building, career changes | uov, wellby or SADs → ced; climate skeleton, tco2e | past_average |
| `domestic-services` | food banks, housing, youth, veterans, older people, gifts in rich countries | WELLBYs, uov, DALYs → daly | unit_cost |
| `humanitarian-relief` | disasters, conflict, refugees, emergency food (blood supply: direct-health) | uov, DALYs → daly | unit_cost |
| `medical-research` | research, guidelines and advocacy of disease charities | DALYs → daly | past_average |
| `companion-animals` | shelters, rehoming, neutering, vet care for dogs and cats | pain days → ced | unit_cost |
| `conservation` | land, water and species protection | tco2e, uov, WELLBYs, DALYs, ced → daly | unit_cost |
| `rights-advocacy` | litigation, laws changed, people released | WELLBYs, uov, DALYs → daly | past_average |
| `catastrophic-risk` | AI safety, biosecurity, nuclear risk: research, evaluations, policy, field-building | uov, DALYs → daly | past_average |

Hospitals and hospices in rich countries: `direct-health` with illness in DALYs, or `wellbeing`, at the
country's costs and rates. Each new family's chain, shared figures and pitfalls:
[references/families/](references/families/). Never force a programme into a family whose chain
doesn't fit.

## 2. Research (a sonnet subagent), then model from its notes

A **sonnet** subagent collects the sources into research notes in the fixed format of
[references/research.md](references/research.md); you model from that file and fetch only what is
missing or a top driver the notes don't quote:

```
Agent(subagent_type: "general-purpose", model: "sonnet", description: "Research <charity>",
      prompt: "Follow .claude/skills/build-cea/references/research.md for <charity> (<website>).
               Write the research notes to <scratch>/<charity id>/research-notes.md. <blind list>.
               Work only in <repo dir>; don't write to it.")
```

Before modelling, check the notes' evaluations table: a programme with a tenth or more of spending
and "none found" gets your own search first.

## 3. Write the model

Copy `templates/<family>.json` to the output path and fill it in.

- `id` `<charity>-charityevals`, `kind: "charity"`, `charity`, `owner: "charityevals"`, `template`,
  `cause`, `estimate_basis`, `summary` (2–4 plain sentences: what the charity does, where, the year,
  the result in years of healthy life per 1,000 dollars, the biggest uncertainty, branches discounted
  for missing data), `source` (`publisher: "charityevals"`, `title`, `url`: its page, `https://charityevals.org/<charity>` for the charity's main model, else `/<charity>/<id>`,
  `published` = the build date, `retrieved`) and `resources`. No `evaluator` block.
- `beneficiaries` (INV-20): add to OURS in scripts/beneficiary-countries.ts and run it.
- **Keep every canonical row id, `output` and the section kinds**. Replace every `TEMPLATE:` explainer
  and example value; each says which shared figure the row reads and when to change it. A branch that
  doesn't apply stays at 0 with an explainer saying why. Added rows feed canonical rows.
- **Before you type a number**, look for it in this order: facts/ (grep concept and value), then
  `@next_dollar.<charity>`, then the template's default. Missing shared data goes into the right facts
  file with a source and range. The usual reads:
  - deaths `@moral_weights.<age band>` (an `@death_ages` mix for many ages), stillbirths
    `@givewell_shared.uov_per_stillbirth`, both × `$life_value_multiplier`;
  - income ln(consumption) × `$uov_per_ln_consumption`; GiveWell's house constants `@givewell_shared.*`
    and supplementary figures `@givewell_common.*`;
  - household size, consumption, PPP, currency (`@fx`) and prices (`@cpi`, Convention 8) from facts;
  - cash multiples × `@cash.uov_per_dollar`; depression through `@wellby_factors` and `@depression`;
  - animals `@sad_factors.*`: one figure per physical change, pledges kept
    (`commitment_fulfilment_cage_free` / `_broiler`), `production_response`, `sads_per_meal_replaced`,
    `meal_sads_share_<s>`;
  - staff pay `@staff_pay.share_<kind>` / `gap_<kind>`; meta `@meta.*` and the moved-money rows.
  A new assumption only for a cross-model value judgment no fact can settle; never relabel existing ones.
- **The standard steps** are in the template; keep them intact:
  - every future benefit, and every wait before it, reads `$discount_rate`; never a typed present value;
  - a won reform counts `$win_years_counted` years, the wait discounted; coalition credit by Convention 2;
  - `estimate_basis`: Convention 11;
  - money moved: the shared rows of src/engine/moved-money.ts word for word
    (`python3 scripts/moved-money.py <model> <set> net`), destinations live; career changes through
    `career_change_value` (INV-12);
  - every branch's `missing_data_adj` (Convention 12); other units only through the bridge rows (2.6);
  - animal families: the species step (templates.md), the species split a sourced fact or ranged judgment;
  - climate: the climate skeleton's `years_until_avoided` and `conversion` rows (normalization.md 2.5).
- **Every way the work does good or harm is a row**: side effects are estimated rows tagged
  `side_effect` (normalization.md 2.16), never a list. The good of lives that never start (future
  people, births averted, animals never bred) is a row of its own tagged `never_started` (2.25), their
  suffering untagged; the people and animals a death averted adds come with the shared figures.
- **Ranges and the simulation** (normalization.md 2.18): every input's `domain` (INV-27); each range's
  `interval` and `shape` as the source states; a chance that one event happens at all is `single_event` (`{ with }`, `{ one_of }`),
  never a yearly rate or a share of many; one series' figures from one source `drawn_with` its first;
  no range on a year (unit "Year"); a reported figure, not a remainder of large ones.
- **Adjustments**: Convention 5; an RCT's effect is already net of its control group; say what isn't
  adjusted for. **Animals**: Convention 3.
- **Summary** and write-up: the model's own reasons, never a comparison with other charities, medians
  or peers (linking them is fine). Never mention effective altruism or EA as a movement; name
  organisations. Far from the cause's median: check scope, reach and persistence first. An honest net
  harm keeps its negative result (normalization.md 2.22).
- **Write-up** `writeups/<id>.md` for the charity's main model, following import-cea section 7, plus
  "How this model was checked" (audit rounds and what changed). Model numbers in the summary, write-up
  and explainers are placeholders (`{{result}}`, `{{row:<id>}}`; docs/prose-numbers.md), never typed.
- **Story** in the model file (docs/story.md).
- **Charity record** `charities/<id>.json` if missing (`spending`, `lines`, `website`), giving routes (giving-routes skill).
- **Logo**: `npx tsx scripts/fetch-logos.ts --only <id>` (the charity's own icon from its `website`, re-encoded
  to public/logos/<id>.webp and recorded in generated/logos.json). Then look at the file: a CMS default, a
  generic globe, a photo or someone else's mark is not its logo. If the fetch fails or picks wrong (16px
  favicon, bot wall, a Wix or Squarespace default), find the charity's own logo file on its site and run
  `--source <id>=<url>` (`--bg <id>=#rrggbb` for a white mark), and add the URL to OVERRIDES in the script
  so a full re-run keeps it. No website (a closed charity): its incubator's or a giving platform's copy.
  `npm run check` fails for any charity that isn't an idea without a logo.
- **A template or family-doc gap** (a missing path, row or recipe): model this charity right, and write
  `.claude/skills/build-cea/templates/proposals/<date>-<slug>.md` (what, why, the diff) instead of a
  report note; the orchestrator applies proposals between waves (README.md there).

## 4. Preflight, then the audit loop (independent)

`npx tsx scripts/preflight.ts <id>` (model in models/) must pass: fix every blocking line, and keep its
output for the auditor. Waivers only for checked false positives, with reasons.

Round 1 is a full audit on the strongest model (opus or fable) in a **fresh subagent**, given only the model, write-up, blind list
and the preflight output (not your notes):

```
Agent(subagent_type: "general-purpose", model: "opus", description: "Audit CEA <id> round 1",
      prompt: "Use the audit-cea skill (.claude/skills/audit-cea/SKILL.md) to audit <path>.
               Preflight output: <path>. Write the findings to audits/<id>/audit-r1.md.
               <blind list, if any, and --exclude <ids>>. Work only in <repo dir>. Don't edit the model.")
```

(A blind run writes receipts where its builder prompt says.)

1. Fix every **high** and **medium** finding with the fix it names (or a better one, said next round);
   fix lows unless the fix would be wrong, and say why, before the next round. Lows of the passing
   round: fix only value-preserving ones and re-stamp (`scripts/restamp.ts`); list the rest.
2. Preflight again, then round n+1: a scoped verification (audit-cea, "Rounds", picks the model), given the
   model, write-up, preflight output, `audit-r<n>.md` and what you changed, writing `audit-r<n+1>.md`.
3. Stop at the first round with no open high or medium. Publish only on a passing latest round on the
   model as it is (its `Model-sha`; a test checks); else fix and verify once more, or keep it out of `models/`.

## 5. Verify and report

`npm run check` (it fails on a missing logo or giving file), `npx vitest run`, `npx tsc --noEmit` and the pages (`npm run dev`: `/<charity>`,
`/<id>`: the logo shows, not initials; not in an unattended run; many at once: import-cea references/batch.md).

Report: the result (native unit; years per 1,000 dollars with its range), year and programmes (weights;
which are thin), top 3 swings, audit rounds with counts, facts, assumptions and proposals added.

To apply a template proposal: edit and run `scripts/gen-templates.py`, keep src/engine/templates.ts in
step, run `npx vitest run src/engine/templates.test.ts src/engine/lint.test.ts`.
