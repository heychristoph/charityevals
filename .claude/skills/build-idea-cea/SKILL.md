---
name: build-idea-cea
description: Build charityevals' write-up and cost-effectiveness model of a charity IDEA (an intervention no charity runs yet, e.g. an incubator's or funder's idea list), as a theoretical model JSON on a build-cea family template plus the idea rows (a new charity's budget and ramp-up over its first five years, the shared chance it succeeds), ending in years of healthy life per 1,000 dollars by the site's standard steps; shown on the Ideas page, never ranked. Runs the independent audit (audit-cea, idea models) until no high or medium finding remains. Use when asked to model, write up or estimate an idea, a proposed or not-yet-founded charity, or an incubation shortlist. For a charity that exists, use build-cea; to import an incubator's published CEA of an idea a charity now runs, import-cea.
---

# Build a CEA of an idea

This skill produces charityevals' model of an idea no charity runs yet,
`models/<cause>/<idea-id>-charityevals.json`, and its write-up: what a dollar given to the new charity in
its first years would do, in **years of healthy life per 1,000 dollars donated**. It is build-cea for a
charity that doesn't exist: the same loop (research, build from a family template, preflight, independent
audit, fix), the same principles, shared figures, standard steps and Conventions. Read build-cea's
SKILL.md and [references/templates.md](../build-cea/references/templates.md) first; this file says only
what ideas change. The idea rows and their Conventions (I1–I10): [references/idea-rows.md](references/idea-rows.md).

What is different:

- **`theoretical`** without `runs` (the marker the Ideas page selects on; never ranked, `ranks()` in
  src/engine/model.ts, docs/normalization.md decision 2026-10-31 #1). The lint's `idea` checks enforce the rest.
- **The dollar** is a dollar of the new charity's budget over its first `@new_charity.years_counted`
  years (`estimate_basis: "marginal"`), reached by the one shared chance that a new organisation
  succeeds (`@meta.success_chance_new_org`, the same as meta models'), split so the single event is only
  the charity closing (`@new_charity.survival_chance`) and the rest a share of its reach, with the shared
  success step's failure costs. That split is for a direct idea, whose whole output stops if the charity
  closes; a money-moved or careers idea takes the shared step alone (a failing one still moves some money,
  so no draw is zero). Both read the same 55.7%: the rule and its reason are in references/idea-rows.md I4.
  Its budget reads the shared new-charity figures (facts/new_charity.json:
  first year, fixed costs at scale, `later_years_scale_share` for the growth into them); the idea types
  only its own variable costs, unless its write-up plans otherwise (a sourced input).
- **No charity data**: every branch is thin (`$missing_data_discount`), reach and effect come from the
  intervention's evidence and a reference class of comparable organisations, never another model's result.

## 0. Scope and setup

- Inputs: the idea's title, a short description and its source link (the incubator's or funder's page);
  optionally an output path, a blind list and a date to use as today.
- **An idea, not an area.** A "frontier problem" or incubation category with no single programme fixed
  (Ambitious Impact's 2027 categories and titles, whose founders explore before they pick) is modelled as
  that exploration (references/idea-rows.md I11): two to four concrete candidate programmes (who acts, on
  whom, where, with what), the source's own example among them where it gives one, each the strongest
  credible version of its kind, valued as the expected value of picking among them. A version the source
  argues against: never. An idea that names one programme is modelled as that programme. An area (a funder's priority area) is
  first turned into a concrete idea in the idea list's column for it, and modelled only then.
- **Ids**: `<idea-id>` is the title in kebab case (`juvenile-fish-welfare`); the model is
  `<idea-id>-charityevals` in `models/<cause>/`; the charity record `charities/<idea-id>.json`
  (step 3). Check first that no charity record or model of a charity **running** the idea exists
  (search charities/, models/, the source's list of charities it founded and the web for the intervention in that place): if one does, the idea has a
  charity, so build-cea models its actual work instead (an incubator's idea-stage model of it: import-cea).
- An idea model of this idea exists already: update it. The idea list (`inventory/ideas-*.md`) gets the
  model's id and status.

## 1. Pick the template family

build-cea step 1's table, by what the new charity would do (a producer-reform charity is
`corporate-campaign`, a policy charity `policy-research-meta`, a delivery charity its delivery family).
Never force an idea into a family whose chain doesn't fit; a talent or research idea is
`policy-research-meta` (careers, research adopted).

## 2. Research (a sonnet subagent), then model from its notes

As build-cea step 2, with this skill's [references/research.md](references/research.md) (the idea's own
write-up, the intervention's evidence, scale and baselines, comparable organisations, costs):

```
Agent(subagent_type: "general-purpose", model: "sonnet", description: "Research idea <idea-id>",
      prompt: "Follow .claude/skills/build-idea-cea/references/research.md for the idea <title>
               (<description>; source <url>). Write the notes to <scratch>/<idea-id>/research-notes.md.
               <blind list>. Work only in <repo dir>; don't write to it.")
```

## 2b. List every impact route and steelman the idea (before choosing the chain)

The step that keeps a model from crediting only the first route its builder saw. Follow
[impact-routes.md](../build-cea/references/impact-routes.md) word for word, from the research notes:

1. List every route: each reason the source gives, then the lenses (own delivery, governments and
   courts, companies and investors, funders, other organisations' work, public and media, talent, field
   and precedent, AI systems, timing, information value, harms), then two or three versions of the
   programme the source allows.
2. Size each one roughly in the model's units and take its share of the total.
3. Decide each: `modelled` (a fifth or more of the total gets its own branch), `catch-all`, `left-out`
   (with its size and direction in `gaps`) or `ruled-out` (a reason naming the evidence or the other
   route). Model the version that does the most good, or the source's own example, never the one that
   is easiest to model.
4. Count each change once (section 4 there): routes ending in the same change share one count, a
   multiplier on others' work counts the increase only, and the sum stays under a ceiling from the top.
5. Record the list in the model's `routes` and as the table that opens the write-up's "How the impact
   would happen". Preflight's `routes` check blocks an idea model without it.

Steelman the route list and the version, never the numbers: every figure stays a best guess with a
range (build-cea principle 2), and harms get the same search.

## 3. Write the model

Copy `../build-cea/templates/<family>.json`, then add the idea rows (references/idea-rows.json, by the
recipe in idea-rows.md). Everything in build-cea step 3 applies, except:

- Fields: `id`, `kind: "charity"`, `charity: "<idea-id>"`, `owner: "charityevals"`, `template`, `cause`,
  `estimate_basis: "marginal"`, `name` `"<Title>: <the programme in a few words> (charityevals idea
  model, <year>)"`, `theoretical: { reason, url, checked }` (reason: one sentence, "An idea for a new
  charity that no one runs yet: <who proposes it>"; url: the idea's source page; no `runs`), `summary`
  opening "An idea, not a charity:", then the programme, the dollar counted, the result `{{result}}`,
  the biggest uncertainty. `source.url` `https://charityevals.org/<idea-id>`.
- **Charity record** `charities/<idea-id>.json`: `id`, `name` `"<Title> (idea)"`, `cause`, `summary`
  ("An idea for a new charity, not yet founded: …", and who proposes it). No website, donate link,
  `spending` or `lines`: there are no accounts, and no logo (an idea has no organisation; its pages show
  initials, and `npm run check` exempts ideas). Once a charity runs the idea it gets a record of its own,
  with its logo (build-cea). It has its pages and its row on the Ideas page, but stays
  out of the lists of charities (`isIdeaCharity`, src/engine/model.ts: llms.txt, similar charities); the
  full data files (/llms-full.txt, /data/charities.json) keep every record, the idea's summary saying what it is.
- `beneficiaries`: OURS in scripts/beneficiary-countries.ts, from the place the programme is set.
- A new physical change's figure (SADs per animal, an effect per person) goes into facts/ as a ranged
  judgment, like any shared figure (Convention I7).
- **Write-up** `writeups/<idea-id>-charityevals.md`, build-cea's with these headings: Summary, What the
  idea is, How the impact would happen, How the model works, What drives the result, Biggest
  uncertainties, What isn't modelled, How this model was checked, Sources. The summary's first sentence
  says it is an idea no one runs yet; the result is a live figure, never compared with a charity.
- **Story** (docs/story.md): "$1,000 to a new charity …, counting the chance the new charity fails" (the figure is an expectation that already carries the shared success step; never "if the charity succeeds", which reads as conditional; owner decision 2026-12-09).
- `gaps` (build-cea Convention 14): every part of the idea, outcome or cost the model leaves out,
  carries in a catch-all share or models with a stand-in, matching the write-up's "What isn't modelled"
  and every route of step 2b left out or in a catch-all.
- `routes` (step 2b): every route listed, with its decision; a branch per `modelled` route.

## 4. Preflight, then the audit loop

build-cea step 4, word for word; the auditor uses audit-cea with references/idea-models.md (the prompt
says "an idea model (build-idea-cea)"). Round 1's auditor lists the impact routes itself before reading
`routes` (idea-models.md, "Routes"), so a route the builder dropped is found by someone who didn't.

## 5. Verify and report

build-cea step 5. Report: the programme chosen for the idea and why, the routes (modelled, left out, ruled out), the result (native unit; years per
1,000 dollars with its range and the share of draws at zero), top 3 swings, audit rounds, facts added,
and the idea list's row updated.

From the pilot (juvenile-fish-welfare-charityevals): a shared fact taken from an incubator's template
can equal a typed input of that incubator's imported sheets (INV-4 in `npx vitest run src`): waive it
with the reason (the sheet's own figure, the fact's source) rather than rewire the import. A source page
the environment can't reach (bot check, host not allowed) is named in the notes and the idea list, its
content taken from another copy or search summaries and marked "to check against the page".

**When a charity takes the idea up**: the idea model stays an idea (its own record, no `runs`) and the
idea list names the charity; once the charity publishes accounts and reach, build its own model
(build-cea), delete the idea model and its record, and mark the row "retired: <charity> runs it (<model id>)".
