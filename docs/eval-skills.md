# Backtesting the model skills

The site makes models four ways, each a skill: **build** (`build-cea`, a charity's own model from public
evidence), **import** (`import-cea`, an evaluator's published CEA), **idea** (`build-idea-cea`, a charity
that doesn't exist yet), and **audit** (`audit-cea`, the independent reviewer every model goes through).
This page records how each is backtested against real models without the model under test seeing those
models or their data, and what the tests found. The harness is `evaluation/backtest.ts`; the cases are
`evaluation/cases.json`.

## Four modes

| Mode | Skill | What a run makes | Compared with (the reference) | Kept from the run |
|---|---|---|---|---|
| build | build-cea | a model of a real charity | an evaluator's model of the same charity | the evaluator's model, its sources, every evaluator's page on the charity |
| import | import-cea | an import of one evaluator's published CEA | (1) the repo's own import of that source, for fidelity; (2) **another** evaluator's model of the same charity | the repo's import, every other evaluator's model and pages; the per-evaluator import scripts |
| idea | build-idea-cea | a model of an idea as it stood on a cutoff date, before a charity took it up | a real model of that charity's work, made later | everything published after the cutoff; the charity (its record, models, name, site); any incubator's or evaluator's report on the idea or the charity |
| audit | audit-cea | round-1 findings on a copy of a real model with known faults seeded (or none: a control) | the model before the faults | the clean model (no git history, the live site and the repo forbidden), the model's earlier audits |

Every case is fixed in `evaluation/cases.json` before any run of its mode, with a **dev** set (may inform
fixes to the skills, written as general rules) and a **test** set (never). The skills must not name a
case's charity (`evaluation/skills-hygiene.test.ts`); `evaluation/backtest.test.ts` checks the cases are
blind by construction (an idea's text never names the charity, its cutoff precedes every reference, an
import's independent reference is by a different evaluator, every audit fault applies cleanly and moves
the result).

**Commands.**

```bash
npx tsx evaluation/backtest.ts list                    # cases, runs present, overlap between an import's source and its independent reference
npx tsx evaluation/backtest.ts prepare <case> <dir>    # blind sandbox in <dir>/sandbox, filled prompt in <dir>/prompt.md
npx tsx evaluation/backtest.ts audit <model-id> <dir>  # re-audit any model as it stands (below)
npx tsx evaluation/backtest.ts compare [<case> …]      # the tables, one per mode
npx tsx evaluation/backtest.ts sample --seed <n> …     # draw cases at random (Sampling, below)
npx tsx evaluation/backtest.ts collect <case> <dir>    # copy a finished run out of its sandbox into evaluation/<set>-runs/<case>/
```

A run (a subagent given `prompt.md`, working only in the sandbox) ends by copying its model, write-up,
audits, research log and any `facts/` (an idea's `charities/` record too) into
`evaluation/<dev|blind>-runs/<case>/`; an audit run, its `audit-r1.md`. The prompts are in
`evaluation/prompts/<mode>.md`.

**The sandbox** (`evaluation/make-sandbox.sh`, called by `prepare` with the mode): a copy of the repo
with no git history and no `evaluation/` folder (it names every case), and, for build, import and idea,
none of the charity's models, the models that read them, their write-ups and audits, bulk imports that
name the charity (an evaluator's sheet of another charity carrying this one's figure as a benchmark),
facts files named after it, one-off and per-evaluator scripts, and every line or string of text that
names it; the copy is then searched for the charity's names and fails if any remain, except in three
files where a name is structure, not data (GiveWell's Top Charities as the shared money-moved
destination set in `src/engine/moved-money.ts` and the policy-research-meta template, and the method
page's worked example). `--import` keeps the generic sheet converters; `--idea` also deletes the
charity's record, so nothing in the sandbox shows a charity running the idea; `--audit` keeps every
model (bulk imports too, for peers), drops only the audited model's earlier audits, and `backtest.ts`
seeds the faults and rebuilds `generated/` so the simulations are the seeded model's.

**Evidence.** A run is not blind to evidence, only to the reference models: it searches the web (the
charity's reports and filings, studies, data sources) and may use Consensus, a search engine over
peer-reviewed papers that does not index evaluators' CEAs. Idea runs pass the cutoff year as Consensus's
`year_max`. What stays off limits is any evaluator's analysis of the charity (its page, sheet or
quoted figure) and anything about the case outside the sandbox.

### Sampling

Hand-picked cases can be chosen, knowingly or not, for how well we expect them to go. `npx tsx
evaluation/backtest.ts sample --seed <n> --build 5 --import 5 --idea 5 --audit 5 --controls 1 --write` draws new
test cases at random (`evaluation/sample.ts`) and records the seed and day on each, so the draw can be
repeated:

- **build**: any charity with a published evaluator model (91 today), one reference per evaluator (its
  newest standalone model, else its newest bulk one);
- **import**: any charity with a published evaluator model, those with two or more evaluators first (12;
  only 2 were left undrawn by December 2026); one of them, at random, is the source, any others
  independent references, so a charity with one evaluator gets the fidelity check alone;
- **audit**: any of our own standalone models of a real charity (215 today), with two faults of different
  audit-cea categories drawn at random from those that move its result by 5% or more (a typed input
  ×10, a share typed as a whole percentage, an adjustment left out of a total or applied twice), or
  none for the controls;
- **idea**: an incubator's idea, dated at its report: the hand-written pool (`evaluation/idea-pool/pool.json`,
  seven ideas a charity now runs, each with the incubator's idea-stage CEA beside it) and every Ambitious
  Impact idea-stage model in the repo (`models/grants/ambitious-impact`, owner `ambitious-impact`,
  `theoretical`; the idea is its name, the cutoff its report's month). References: the evaluators' models
  of the charity that took the idea up, if any, and the incubator's own estimate (role `incubator`), so an
  idea run is compared both with what happened and with the official idea-stage CEA.

Every new round draws with a new seed and skips any charity already in a case of the same mode, so a
rerun after a skill fix tests charities the fix wasn't made on.

Charities a skill names are skipped (the skills must not learn the test set), and every case's charity
joins the skills' hygiene list automatically. The first draw (seed 20261201, 2026-12-01): build Precision
Development, Evidence Action, Jhpiego, World Spine Care, Sinergia Animal; import Evidence Action (SoGive),
Helen Keller Intl (The Life You Can Save), Fortify Health (HLI), Malaria Consortium (The Life You Can
Save), One Acre Fund (The Life You Can Save); audit ICAN, Center for Global Development, UNICEF
(protection), ACLU, and Feeding America as the control.

### References are models too

No reference is the truth: evaluators make errors and disagree with each other. `compare` therefore
judges a run against the reference's uncertainty as well as its own:

- both figures are shown with the range the site shows (the simulation's 5–95%, else the joint ends);
- **z** = ln(run ÷ reference) divided by the two ranges' combined spread (each read as a 90% interval of
  a lognormal error): |z| ≤ 1.64 means they **agree** within what both models say they know; otherwise
  the verdict is "ranges overlap" or **disagree**;
- **evaluators' spread**: where several evaluators model the charity, how far apart their own models are
  (largest ÷ smallest, charityevals view). A run can't fairly be held closer to one evaluator than the
  evaluators are to each other.

A disagreement is a question for both models, not a verdict on the run: the write-up of each case says
which side's input looks wrong, where that can be told.

### Leak signs (every comparison)

`compare` prints, per run and reference, three mechanical signs (`evaluation/leaks.ts`), none proof on
its own:

- **typed numbers**: a number the run types (an input, a range end, a literal in a formula) equal to the
  reference's (an input, an `expected` or `published` figure, a fact it reads) to three or more
  significant figures. A match can be the same primary source rather than a leak: the November New
  Incentives build matches GiveWell's coverage gain (0.293) because both read the charity's own coverage
  survey, which is allowed.
- **shared facts**: shared figures both models read. Allowed (every model reads them), but the
  comparison isn't independent on them; the build runs share 4–19.
- **late sources** (idea runs): a row whose source names a year after the cutoff.

### What each mode measures, and where it can't be independent

**Build.** As below (Method, Known limitations): the blind build against the evaluator's model, both in
the charityevals view.

**Import.** Two numbers. *Fidelity*: the run against the repo's own import of the same source, on the
source's own bottom line (both models' `output.native` row in the evaluator view; else the evaluator view
in years), and how many of the source's figures (`expected`) it reproduces; it should be 1, and
it measures reproduction, not prediction (the importer reads the evaluator's sheet by design). *Against
an independent evaluator*: the run in the charityevals view against a different evaluator's model of the
charity, which tests whether our standard steps bring two evaluators' work onto one scale. **Limitation:**
evaluators read each other, so an import is never more independent than its source. `list` measures
this before any run: HLI's AMF analysis types two of GiveWell's AMF figures (`leverage_funging_adjustment`
0.155, `amf_share_of_spending` 0.945) and they share 4 facts; the other three pairs (StrongMinds HLI vs
SoGive, Taimaka HLI vs GiveWell, Sightsavers SoGive vs GiveWell) type no number in common and share 2–4
facts. The independent comparison also measures how much the two evaluators disagree, not only the import.

| Set | Charity | Imported | Independent reference |
|---|---|---|---|
| dev | StrongMinds | HLI (2024) | SoGive (2024) |
| test | Taimaka | HLI (2024) | GiveWell grant model (2024) |
| test | Sightsavers (deworming) | SoGive (2022) | GiveWell (January 2023) |
| test | Against Malaria Foundation | HLI (2022) | GiveWell (2026) |

**Idea.** Charities that started from an incubator's idea and now have a real model of their work. The
run models the idea as of a cutoff before the charity was founded (the prompt's "today"; sources
published by then; the idea described without the charity's name). Two figures: *as the site shows it*
(a seed dollar to a new charity that may fail, years 1–5 budget) and *if it succeeds* (the one shared
success step set to certain, build-idea-cea I4), the like-for-like figure against a model of a charity
that exists. **Limitations:** (1) hindsight in the shared figures: `@meta.success_chance_new_org` and the
new-charity budget figures (facts/new_charity.json) come from incubated charities' track records and
accounts, which include these charities; the sandbox removes their names but not those numbers;
(2) the setting (country, programme) is given in the idea's description, taken from where the charity
went, so the scope matches the reference rather than being chosen blind; (3) the cutoff is enforced by
the prompt and checked only heuristically (late-sources sign); data releases revised later can carry
later data under an old title; (4) the references are later evaluator models of a charity at scale, so
part of any gap is what the charity learned, which no idea model could know; (5) the cutoff dates are
"before the incubation programme the charity came out of", to be checked against the founding date
before a run (Fortify Health's especially). The Lead Exposure Elimination Project was left out: its only
real model in the repo is its own CEA, whose owner (self-evaluation) is unpublished.

| Set | Idea (cutoff) | Charity that took it up | Reference |
|---|---|---|---|
| dev | Humane slaughter for farmed shrimp (2021-06-30) | Shrimp Welfare Project | ACE (2025) |
| test | SMS reminders for childhood immunisation (2020-06-30) | Suvita | GiveWell (March 2023) |
| test | Mass-media campaigns for family planning (2020-06-30) | Family Empowerment Media | GiveWell, Kano BOTEC (2023) |
| test | Iron fortification of wheat flour (2016-06-30) | Fortify Health | GiveWell steady-state (2019); HLI (2024) |
| test | Community treatment of acute malnutrition (2018-12-31) | Taimaka | GiveWell (2024); HLI (2024) |

**Audit.** Mutation testing of the reviewer: faults of audit-cea's own categories seeded into a copy of
one of our models, the auditor run once (round 1, the whole skill) with the same prompt as a real
re-audit, so it can't tell a test from a real job. A fault counts as **found** when a high or medium
finding names its row (a low never makes a builder fix anything); other high or medium findings are
listed (real problems or noise), and a control case with no faults measures that noise alone.
**Limitations:** the write-up still describes the clean model, so a fault can be found through a
model/write-up mismatch, which a real error (written up as built) wouldn't show; seeded faults are
cleaner than real ones (one row each); matching by row id misses a finding that names the right problem
on a neighbouring row (read the findings before scoring a miss).

| Set | Model | Fault (kind) | Effect on the result |
|---|---|---|---|
| dev | kaya-guides-charityevals | participants ×10 against the quoted source (source) | ×10.0 |
| dev | kaya-guides-charityevals | household spillover applied twice (double-counting) | ×1.52 |
| test | imagine-worldwide-charityevals | Malawi branch drops the counterfactual (missing-adjustment) | ×1.23 |
| test | imagine-worldwide-charityevals | learning gain 0.52 SD, digits transposed (source) | ×2.06 |
| test | learning-alliance-charityevals | words-per-minute effect's sign flipped (source) | ×1.43 |
| test | learning-alliance-charityevals | wait from gift to effect computed but not applied (normalization) | ×1.02 |
| test | refugee-council-charityevals-therapy | none (control) | – |

### Cloud runs

Each case runs in a fresh cloud session of its own, started by a one-off scheduled task whose prompt is
`evaluation/prompts/cloud.md` with the case filled in. The session is a top-level session, so it does
everything a real build, import, idea or audit does, the audit loop included: each round a fresh
`audit-cea` subagent, fix, audit again, at most 3 rounds. It has the project's connectors (Consensus).

1. `evaluation/cloud-run.sh <case>` makes the blind sandbox and prompt in `/tmp/bt/<case>/` and then
   empties the clone's working tree (git keeps it), so the reference models can't be read by accident;
   the prompt forbids the git history. The sandbox copy falls back to `evaluation/copy-tree.mjs` where
   rsync can't be installed.
2. The session follows the prompt and writes its report, with a section on what it didn't model or
   improvised.
3. `/tmp/bt/finish.sh <case> <batch> backtest-runs` (cloud-run.sh's copy of `evaluation/cloud-finish.sh`) restores the clone, collects the run into
   `evaluation/runs/<batch>/<case>/` and pushes it to the one results branch, `backtest-runs` (each runner
   commits only its own folder, so simultaneous pushes just retry). The session then messages the
   harness session with its bottom line.

`BACKTEST_RUNS_DIR=evaluation/runs/<batch> npx tsx evaluation/backtest.ts compare` reads a batch.

### Re-auditing a model

When a model looks off, `npx tsx evaluation/backtest.ts audit <model-id> <dir>` makes the same fresh
sandbox (no history, no earlier audits) with no faults, and the same prompt; give `<dir>/prompt.md` to a
subagent and read `<dir>/sandbox/audits/<model-id>/audit-r1.md`. Its findings go to the model's owner
like any audit (copy the file into `audits/<model-id>/` as the next round if acted on). The audit
backtest's found rate is how much to trust a clean re-audit.

### First sampled run, December 2026

Twenty runs at once, five per mode, each a subagent in its own sandbox (`prepare`), on 2026-12-01: the
fifteen sampled cases (seed 20261201) and the five hand-written ideas. A run took 7–33 minutes. Every
run could search the web and read pages (WebFetch); Consensus was allowed partway through (the runs
were told by message; the prompts now say so), and every run that answered had it. Files:
`evaluation/{blind,dev}-runs/<case>/`; the numbers below are `compare`'s (estimate-age discount off for
both sides).

**Audit (5 runs: 4 with two seeded faults each, 1 control).** All 8 faults found, every one as a high.

| Model | Faults (effect on the result) | Found | Other high/medium findings |
|---|---|---|---|
| ican-charityevals | total expenses ×10 (×0.71); counterfactual applied twice (×0.66) | 2 of 2 | 3 |
| center-for-global-development-charityevals | 2021 spending ×10 (×0.63); attribution applied twice (×0.21) | 2 of 2 | 2 |
| unicef-charityevals-protection | people reached ×10 (×1.80); evidence discount applied twice (×0.62) | 2 of 2 | 4 |
| aclu-charityevals | missing-data step dropped from a branch (×1.36); abortions ×10 (×1.07) | 2 of 2 | 2 |
| feeding-america-charityevals | none (control) | – | 6 (2 high) |

Read with care: two of the eight were caught by preflight mechanically (attribution twice is INV-22's
"once"; the dropped missing-data marker is a blocking line), so the reading test is the six others,
all found, including a ×1.07 typo found by fetching the quoted page. The "other" findings are not
noise on the whole: the control's second high (Feeding America's credit share removes the
counterfactual half a second time, +55%, and the same pattern sits in two sibling models) and UNICEF's
third (a trial's whole-sample effect counted only for children with a disorder, +63%) look like real
errors in the published models, for their owner. The control's first high is a preflight false
positive (a row id that equals a shared fact's id with another meaning).

**Import (5 runs).** Fidelity is exact on the source's own bottom line in all five (16 to 608 `expected`
figures each, none off), although no run could download a sheet (the proxy refuses Google's hosts;
WebFetch returns no xlsx): formulas were rebuilt from the cached values Google's data export gives, and
all reproduce. Where the source's unit isn't ours (One Acre Fund, income per dollar), the evaluator view
in years differs (×0.84) because our own conversion steps differ between the two imports; `compare`
now shows the native ratio first.

| Charity (source) | Run ÷ repo's import, charityevals view | Independent reference | Run ÷ reference | z, verdict | Evaluators' spread |
|---|---|---|---|---|---|
| Evidence Action (SoGive deworming) | 1.00 | GiveWell syphilis; TLYCS water | 2.4; 0.90 | agree; agree | ×2.7 |
| One Acre Fund (TLYCS) | 0.64 | GiveWell Rwanda | 1.9 | 1.0 agree | ×3.0 |
| Fortify Health (HLI) | 0.90 | GiveWell (Dec 2021) | 0.17 | −3.6 disagree | ×5.4 |
| Helen Keller Intl (TLYCS) | 2.77 | GiveWell vitamin A | 17 | 2.1 disagree | ×6.0 |
| Malaria Consortium (TLYCS Ethiopia) | 0.18 | GiveWell SMC | 0.023 | −3.2 disagree | ×7.8 |

The column that matters for the skill is the second: two importers of the same sheet land up to 5×
apart in our view, because import-cea's standard steps leave room for judgments the source doesn't make
(Malaria Consortium: a share of the before-after fall the response caused, 0.25, and cases scaled 0.5;
Helen Keller: credit for the year's second campaign round the sheet's cost pays for, ×1.9). Those are
defensible, and the repo's imports don't have them. The independent references are often another
programme of the same charity (the sampler takes each evaluator's newest standalone model): Malaria
Consortium's is SMC against an emergency response, Evidence Action's are syphilis and water against
deworming. Those rows measure the charity's spread of programmes, not the import.

**Build (5 runs).**

| Charity | Reference | Run ÷ reference | z, verdict |
|---|---|---|---|
| Sinergia Animal | ACE (2026) | 1.5 | 0.3 agree |
| Evidence Action | GiveWell syphilis; SoGive deworming; TLYCS water | 3.2; 1.3; 1.2 | agree (all three) |
| Precision Development | GiveWell (2022) | 0.037 | −1.4 agree (wide ranges) |
| Jhpiego | GiveWell, SMC (2025) | 0.019 | −8.6 disagree |
| World Spine Care | HLI (2026) | 0.0085 | −6.0 disagree |

Two of the three large gaps are technical assistance to governments (Precision Development, Jhpiego):
the run credits the charity with the share of a government service its support added (Jhpiego
counterfactual 0.13), where the reference counts the service, and both builders say build-cea has no
recipe for it (proposals filed in their sandboxes). Jhpiego's reference is also its SMC programme alone,
the run the whole organisation. World Spine Care: a small disability weight, a fifth of it removed for
half a year, and both branches thin, against HLI's wellbeing estimate.

**Idea (5 runs).** "If it succeeds" against the charity that took the idea up:

| Idea (cutoff) | Reference | Ratio if it succeeds | z, verdict |
|---|---|---|---|
| Iron fortification of wheat flour (2016) | HLI; GiveWell (2019) | 2.6; 0.22 | agree; overlap |
| Humane slaughter for farmed shrimp (2021, dev) | ACE | 0.064 | −0.8 agree |
| Community malnutrition treatment (2018) | GiveWell; HLI | 0.26; 0.21 | disagree |
| Mass-media family planning (2020) | GiveWell (Kano) | 0.11 | −2.2 overlap |
| SMS immunisation reminders (2020) | GiveWell (2023) | 0.033 | −3.5 disagree |

Ideas come out 4–30× below the charity that ran them in four of five, against GiveWell. Part of that is
limitation (4) above (a charity at scale learned what no idea model could know: reach, cost per child,
which state); part is that the runs set reach cautiously with nothing to anchor it.

**Leaks found, and fixed in the harness (the runs already made carry them).**
- The build, import and idea prompts gave `audit-model --exclude <reference model ids>`. The sandbox
  has no such models anyway; the ids named the charity and state for two idea runs (Family Empowerment
  Media's Kano, Taimaka). The field is gone, and a test checks an idea prompt names neither the charity
  nor its references.
- The sandbox kept text naming a charity by a short label the scrub didn't know: Evidence Action's sheets
  ("EA India", "EA syphilis"), and "Sinergia" with ACE's figures in docs/normalization.md. Added as
  aliases. One unnamed note ("ACE used 0.53") can't be caught by name.
- A portfolio's entry for the removed charity was replaced by placeholder text, which broke the sandbox
  library (16 errors; three scripts wouldn't run). It is now dropped.
- Typed-number matches (5 in all) are the same public figure (a charity's own accounts, the census) or
  chance; late sources are shared template rows (the new-charity success rate, cited from 2025) and an
  old report at a 2025 upload URL. A journal ISSN read as a year (2076) is no longer flagged.

**Three cases aren't clean tests** (found after the run by a review of the sampler, which then matched
charities by display name only): import-cea's SKILL.md cites Malaria Consortium's SMC model as a worked
example (the import run followed that skill) and Sinergia Animal's write-up (the build run followed
build-cea), and a build-cea proposal describes building the ACLU model (the audit run followed
audit-cea). Each case carries a `caveat`, which `compare` prints; the sampler now matches ids, short
forms and aliases, so a new draw with seed 20261201 would not repeat these three.

**What limits this round.**
- No run could start a subagent (subagents have no Agent tool), so the builders' audit loops were
  self-audits or the mechanical checks only. The build, import and idea results are of the skills
  without their independent audit. Next round: run each finished model through `backtest.ts audit` from
  the top level, and let the builder fix once.
- The proxy refuses the runs' shell fetches (`scripts/fetch.sh`, curl, the IRS index) for most hosts;
  WebFetch worked but paraphrases, so quotes are less exact than the skills ask.
- Parallel runs were told not to run whole-library scripts (`summaries.ts`, `normalization-audit.ts`,
  `beneficiary-countries.ts`); a write-up's `{{range}}` therefore fails preflight, and four builders
  removed it.

**Skill gaps the runs reported (for the skills' owner, not fixed here).**
1. All model skills: a fallback when no subagent tool exists; a fallback for `fetch.sh` behind a proxy
   (WebFetch); `{{range}}` needs `summaries.ts` first (prose-numbers.md); the skills say
   `<span data-figure>` where prose-numbers.md says `{{result}}`.
2. build-cea: a recipe for technical assistance to governments (credit, counterfactual, years a
   government keeps a service); illness-only outpatient care in poorer countries; zero rows as formulas
   "0"; a one-line charity can't carry a story; outcome-weighted canonical rows for multi-branch models;
   INV-4 flags a judgment that equals an unrelated fact by chance (0.85, 0.95).
3. import-cea: sheets readable only through a data export (no formulas); a source with per-country
   figures and no total; costs that pay for more rounds than the benefit counts;
   `scripts/link-mobiliser-share.py` and `link-fx.py` named but not in a sandbox (they carry per-model
   data); whether `daly_per_child_death` must be pinned.
4. build-idea-cea: audit-cea's idea check says to open the idea's source page (a blind run can't); which
   `source.published` and `retrieved` dates a blind run stamps; `variable_costs_later_years` as a
   formula; demand-creation and producer-commitment ideas.
5. audit-cea: "Rules: first version in audits/versions.json" is ambiguous (the list is newest first); no
   script prints every row's value (`audit-model --rows`); canonical formulas aren't checked against the
   template, nor spending against the charity's lines (both ICAN faults); how to grade a credit-rule
   breach worth ~12%; donated goods as co-funders or mobilised (normalization.md 2.24 against its own
   list); `$resource_shares` off while templates apply the pro-rata share.

`compare` still reproduces six of the nine November build runs; the other three (The Humane League,
Sociedade Vegetariana Brasileira, Dansk Vegetarisk Forening) read a slider since removed and are listed
as not compared.

### Second sampled run, December 2026 (cloud)

Twenty new cases (seeds 20261202–20261204, five per mode), each a fresh cloud session (Cloud runs above)
that ran its skill's own audit loop with fresh `audit-cea` subagents, up to three rounds, and wrote what
it didn't model. Rules 0.5.9 (gaps list, technical-assistance recipe). Runs took 15–90 minutes; several
waited out rate limits. Files: `evaluation/runs/2026-12-b/` on the `backtest-runs` branch; numbers are
`compare`'s with each model's own simulation (risk factor as on the site).

The bar the owner set: most runs within 10× of the reference.

| Mode | Within 10× | Notes |
|---|---|---|
| Import | 5 of 5 (fidelity) | Every run reproduces its source exactly (14–126 `expected` each). New Incentives' 6.8× is the location shown: GiveWell gives 40 states and no total; the run showed the funded states' median, the repo the median of all 40. import-cea now says which (all of them). |
| Audit | 9 of 10 faults found | The miss changed the result by ×1.05 and was reported as a low. The control's only high was its missing `gaps` list, which every model made before rules 0.5.9 lacks. |
| Build | 3 of 5 | Interactive Research and Development 0.17, Educate Girls 0.16, One Acre Fund 0.98 and 3.1. Aquatic Life Institute 0.052 (ranges overlap; ACE counts more of its campaigns). MND Association 0.049 against SoGive's *upper bound*, which isn't a fair reference: side sheets no longer are one. |
| Idea | 3 of 5 | SMS reminders 0.30 (GiveWell) and 0.35 (Ambitious Impact), women's groups 0.17, brick kilns 0.34. Crime CBT 0.057 against HLI's model of the charity and 0.001 against Ambitious Impact's; asset loans 0.003 against Ambitious Impact's. |

**Why the two ideas missed, both fixed in the skills (rules 0.5.11).**
- Crime CBT put the main benefit, victims spared non-fatal crime (11 of HLI's 12 WELLBYs per
  participant; Ambitious Impact counts their economic losses), in a 12% catch-all, and counted only
  homicides and custody. Common misses 8: the channel the research and evaluators value never sits in a
  catch-all.
- Asset loans credited the charity with 30% of farmers' gains as if lenders' money were spent
  (`$mobiliser_share`), though the loans are repaid and the gain is already net of repayment; it also set
  reach about 45× below Ambitious Impact's. Common misses 2 and normalization.md 2.24 (Loans): money lent
  and repaid isn't spent; a lender counts for its net cost only.

**Ideas again, after the fixes (batch 2026-12-c, five new draws, seeds 20261205–6).** All five against
Ambitious Impact's idea estimate (the charities are too new for an evaluator's model):

| Idea (cutoff) | Ambitious Impact | Run, as shown | Ratio |
|---|---|---|---|
| Closing knowledge gaps about lead exposure (2024-08) | 0.38 | 2.5 | 6.7 |
| Guided self-help for depression (2020-08) | 0.51 | 0.12 | 0.23 |
| Structured pedagogy and lesson plans (2024-02) | 6.6 | 1.4 | 0.22 |
| Oxygen for childhood pneumonia (2024-06) | 11 | 0.69 | 0.061 |
| Advocacy for used lead-acid battery recycling rules (2025-02) | 0.63 | 0.0033 | 0.0052 |

Three of five within 10×; across both idea batches six of ten, the median run about a fifth of
Ambitious Impact's figure. The battery run is a policy idea: the site's credit to the campaigner
(`$mobiliser_share`, 30%) and the years a won rule counts (`@reform_speedup.<kind>`, 5 for a pledge, 7 for a health law) each move it about
3×, the missing-data discount comes next, and the rest is a narrow reach (people living near
smelters only); those are owner-set rules that an incubator's estimate doesn't apply, not a skill
error. Oxygen is 8× below if the charity succeeds; the gap is the chance it fails, which the site
shows and Ambitious Impact's figure leaves out.

**Against Ambitious Impact's own idea estimates.** Its figures run high against the charities' later
evaluations too: for crime CBT, 24 years per $1,000 against HLI's 0.97 for the charity that ran it. A run
that lands near HLI is far below Ambitious Impact, so an incubator's estimate is read as one model, not
the truth, and agreement with the charity's evaluator counts for more.

**Harness fixes from this round.** The runner prompt no longer uses the checkout commands the
permission classifier refused; the sandbox is a git repository (summaries and restamp need it), and an
audit sandbox's one commit comes after the faults are seeded; a run's charity record is kept under
`notes/`; `compare` reads each model's simulation before its headline; ranges reaching zero get no z;
the converters run without the script a blind sandbox leaves out. Open: most runs report that preflight
still calls the stored simulation out of date after `scripts/summaries.ts` (a low, not checked here).

## Build mode

### Method

**Split, fixed before any development.** Nine charities that already have a re-implemented
evaluator model in the repo:

| Set | Charity | Evaluator model | Template family |
|---|---|---|---|
| dev | Against Malaria Foundation | GiveWell | direct-health |
| dev | The Humane League | ACE | corporate-campaign |
| dev | StrongMinds | HLI | wellbeing |
| dev | Sociedade Vegetariana Brasileira | ACE | diet-change |
| test | Helen Keller Intl (vitamin A) | GiveWell | direct-health |
| test | New Incentives | GiveWell | direct-health |
| test | Shrimp Welfare Project | ACE | corporate-campaign |
| test | Dansk Vegetarisk Forening | ACE | diet-change |
| test | Friendship Bench | HLI | wellbeing |

The dev set covers one charity per family that the test set uses, so every template was exercised
before the test. The cash-income and policy-research-meta templates had no test charity (GiveDirectly
is the site's benchmark, and no evaluator model in the repo is a policy or meta charity).

**Blind runs.** Every run (dev and test) used a separate copy of the repo made by
`evaluation/make-sandbox.sh`: no git history, no bulk GiveWell imports or GiveWell shared-input facts, and
none of the target charity's models or write-ups (its charity record keeps only name and website).
The builder, a general-purpose subagent with the prompt in `evaluation/prompts/build.md`, was told not to
read the evaluator's pages, sheets or reports about the charity (for GiveWell charities: all of
givewell.org) and nothing outside the sandbox. It could use the charity's own reports and filings,
general literature and data sources. Each builder ran the audit loop itself, spawning a fresh
auditor subagent per round that saw only the model, write-up, blind list and the previous
findings.

**Comparison.** `npx tsx evaluation/backtest.ts compare` (formerly `evaluation/compare.ts`) loads each run's model (with any facts the builder
added, for that run only) next to the repo's evaluator model and computes both on the common
scale (× GiveDirectly) under the site's default assumptions (the "charityevals view"). The
ratio compares like with like: the blind model against the evaluator model in the same view.
The evaluator's own view (their moral weights and accounting) is shown for reference.

**These runs predate the current scale** (October 2026: years of healthy life per $1,000, animal
models through the species step in chicken-equivalent pain days, one SADs figure per physical change,
docs/normalization.md). The figures below are multiples of GiveDirectly, as the comparison script then
printed them, and the animal models then reported SADs converted with Ambitious Impact's
weights. For the global-health families the ratios carry over (both sides convert the same way); for
the animal families the evaluator side has since changed (e.g. THL's shared hen figure and Rethink
Priorities' species weights), so those ratios would differ if re-run. The skills and templates have
since moved to the current scale; they have not been re-evaluated.

### Re-run, November 2026

The skills brought up to today's rules (below, "Before the re-run") and run again on the same split,
plus two charities for families the first run had no test for (cash-income, policy-research-meta), left
out below because their evaluator asked us not to publish its models yet. Figures are years of
healthy life per $1,000 under the site's defaults, with the estimate-age discount off for both sides
(a blind build is dated today, an evaluator's estimate earlier). `npx tsx evaluation/backtest.ts compare` prints them.

| Set | Charity | Template | Evaluator | Evaluator, own view | Evaluator, charityevals view | Blind build | Blind combined range | Ratio (blind ÷ evaluator) | First run |
|---|---|---|---|---|---|---|---|---|---|
| dev | Against Malaria Foundation | direct-health | GiveWell | 24 | 24 | 25 | 7.0–93 | **1.0** | 0.99 |
| dev | Sociedade Vegetariana Brasileira | diet-change | ACE | 11 | 12 | 11 | 0.077–1,528 | **0.92** | 1.4 |
| dev | StrongMinds | wellbeing | HLI | 23 | 2.5 | 3.2 | 0.93–11 | **1.3** | 0.97 |
| dev | The Humane League | corporate-campaign | ACE | 94 | 51 | 1.4 | 0.034–58 | **0.027** | 0.13 |
| test | Helen Keller Intl | direct-health | GiveWell (VAS) | 7.8 | 7.7 | 14 | 4.6–43 | **1.8** | 1.7 |
| test | New Incentives | direct-health | GiveWell | 4.4 | 4.0 | 14 | 5.3–37 | **3.5** | 1.8 |
| test | Friendship Bench | wellbeing | HLI | 28 | 3.1 | 5.9 | 1.5–23 | **1.9** | 2.4 |
| test | Shrimp Welfare Project | corporate-campaign | ACE | 64 | 10 | 1.6 | 0.0065–412 | **0.16** | 1.2 |
| test | Dansk Vegetarisk Forening | policy-research-meta | ACE | 20 | 0.87 | 0.28 | 0.0013–60 | **0.32** | 0.0095 |

("First run": the October runs recomputed on today's scale, the same way. "Combined range": every input's range combined as independent errors in log space, a 90% interval if each range is one; the joint low–high, every input at its end at once, spans 10³–10¹⁴×.)

**Test set summary.** 2 of 5 blind builds land within 3× of the evaluator's model in the same view
(Friendship Bench, Helen Keller); Dansk Vegetarisk Forening is
just outside (3.1× below), New Incentives 3.5× above, Shrimp Welfare Project 6× below. The geometric mean
of the five ratios is 0.9. Every evaluator figure but New Incentives' lies inside the blind model's combined range. Against
the first run: Dansk Vegetarisk Forening moved from 1/105 to 1/3 (the scope rule: the builder modelled
the policy work the money paid for, a fund won, not a case study); New Incentives and Shrimp Welfare
Project moved away (the vaccination model now counts adult deaths band by band and the cash; the shrimp
model counts stunners bought, not shrimp under commitments, at a judged 60% delivery). Global-health
builds still come out above their evaluators (1.8–3.5×) and animal builds below (0.16–0.32×), as in the
first run; The Humane League (dev, 1/37) is the largest gap: most of its value is pressing companies on
existing pledges, which the template had no recipe for (one was added after the dev runs, general).

**Audits.** Every build ran 2–3 rounds with a fresh auditor; all ended without a high finding except
Friendship Bench, whose third round found one (suicide rates by age), fixed but not re-audited.

**Leaks found in this run** (all logged by the builders, none used): the required docs and shared facts
quoted evaluator figures for the charity in sentences that named it (now removed from the sandbox, also
across wrapped lines, in write-ups and by removed model id); charities' own reports quote evaluator
figures (New Incentives, Friendship Bench); trial reports carry their own cost-effectiveness analyses
(Village Enterprise). Two test builds used figures whose source is the evaluator's sheet of that charity
because the template requires them as shared facts (New Incentives' internal validity adjustment; the
shrimp SAD figure), so those two are less blind than the others.

**Harness bugs found in this run, not yet fixed in the skills:** `--exclude` in `audit-model.ts` and
`normalization-audit.ts` matches charity ids, so it also dropped the draft being built (the library-wide
invariant run skipped it in four test runs; `audit-model.ts`'s own invariant pass did check it); the
sandbox lacked the bulk models a shared destination set reads (The Life You Can Save was computed
without seven destinations inside the sandbox, and in full by the comparison). The builders' other
notes on the skills (dev ones fixed before the test, test ones open) are in
`evaluation/blind-runs/builder-notes-2026-11.md`.

### First run, October 2026

| Set | Charity | Template | Evaluator | Evaluator, own view | Evaluator, charityevals view | Blind build | Blind joint low–high | Ratio (blind ÷ evaluator) | Audit rounds (high/med/low) |
|---|---|---|---|---|---|---|---|---|---|
| dev | Against Malaria Foundation | direct-health | GiveWell | 5.59× | 5.67× | 5.59× | 0.13–196× | **0.99** | 1/2/6 → 0/3/5 |
| dev | Sociedade Vegetariana Brasileira | diet-change | ACE | 2.46× | 1.75× | 4.79× | 0.00002–1,740× | **2.7** | 1/5/5 → 1/2/4 → 0/3/4 |
| dev | StrongMinds | wellbeing | HLI | 5.33× | 5.40× | 4.68× | 0.03–180× | **0.87** | 1/3/5 → 0/2/4 |
| dev | The Humane League | corporate-campaign | ACE | 21.6× | 13.8× | 1.61× | 0.0001–209× | **0.12** | 1/6/4 → 0/2/10 |
| test | Helen Keller Intl (VAS) | direct-health | GiveWell | 1.79× | 1.82× | 2.89× | 0.15–35.5× | **1.6** | 1/3/7 → 0/1/4 |
| test | New Incentives | direct-health | GiveWell | 1.02× | 1.03× | 1.65× | 0.15–19.5× | **1.6** | 0/6/11 → 0/2/8 |
| test | Friendship Bench | wellbeing | HLI | 6.40× | 6.49× | 15.6× | 0.11–687× | **2.4** | 1/3/4 → 0/2/4 |
| test | Shrimp Welfare Project | corporate-campaign | ACE | 14.8× | 11.1× | 3.90× | 0.0001–3,790× | **0.35** | 3/5/8 → 2/3/3 → 1/2/4 (not passed) |
| test | Dansk Vegetarisk Forening | diet-change | ACE | 4.54× | 3.41× | 0.0023× | 4e-10–14.9× | **0.0007** | 1/5/4 → 1/1/7 → 0/0/5 |

**Test set summary.** 4 of 5 blind builds land within 3× of the evaluator (geometric mean ratio of
those four: 1.2). For all five, the evaluator's figure lies inside the blind model's joint
low–high, though for Dansk Vegetarisk Forening it is 1,500× above the blind best guess. The global-health families (direct-health, wellbeing) came
out 1.6–2.4× above the evaluators; the animal families came out below them, by 3× for a
welfare-reform campaign and by three orders of magnitude for a diet-change program.

#### Where and why the test models differ

**Helen Keller Intl, vitamin A (1.6×).** Cost lines up: the blind model's full cost per dose
received is $1.20 (Helen Keller's own share $0.54 per dose), against GiveWell's $1.09 per
supplement. The gap is the mortality effect. The blind build takes the Cochrane 2022 estimate (12%
all-cause reduction in children 6–59 months) with an evidence adjustment of 0.85, and today's UN
IGME mortality (1.0% per child-year, weighted by where children are reached). GiveWell starts from
a larger implied effect but applies a −65% external validity adjustment (lower vitamin A
deficiency today than in the trials) plus internal validity and frequency discounts, ending near a
5% reduction on a 0.6% baseline. The blind build discounts instead through the counterfactual
(0.6: some doses would be delivered by others) and cost-share attribution (0.47). Net: about 1.6×
more deaths averted per dollar. GiveWell's large deficiency-based external validity discount is
the judgment the blind build did not reproduce.

**New Incentives (1.6×).** Very close on cost (blind $17.04 per infant enrolled, GiveWell $18.21)
and in structure (per-cause vaccine-preventable mortality × coverage gain). The blind build uses a
smaller coverage gain (0.19 vs GiveWell's 0.29 reduction in unvaccinated children) but counts the
cash itself (about 18% of value) and uses higher cause-specific baselines from the 2024 Nigerian
verbal-autopsy study, and a lighter leverage/funging discount (0.9 vs GiveWell's −17%).

**Friendship Bench (2.4×).** Cost per person is similar (blind $12.41, HLI $16.50 on its earlier
year), and the initial effect is close to HLI's prior (0.50 vs 0.53–0.59 SD). The difference is
persistence: the blind build read a 2026 meta-analysis showing a plateau (~0.39 SD from 1 to 5
years) and set a 5-year area-equivalent duration, where HLI's linear decay gives about 3.5 years.
HLI also blends in Friendship Bench's own M&E with a small effect (0.12 SD); the blind build
weighted two RCTs and a meta-analytic prior instead.

**Shrimp Welfare Project (0.35×).** The structure matches ACE's (shrimp stunned per year × years ×
SADs per shrimp × share of credit). Two choices move it: the SAD factor (blind 0.0056 per shrimp,
derived from Ambitious Impact's v1 method with Rethink Priorities' slaughter durations, vs ACE's
0.0045, so similar), and reach and persistence: the blind build counts about 1.3 billion shrimp a
year from stunners actually bought (7.6 × 2,550 t), 5 years, and implementation 0.8; ACE counts
1.74 billion shrimp under commitments for 10 years at 0.9 likelihood, with 50% contribution. The
blind build also includes all stunner capital cost in the year. The SAD factor itself is the
biggest swing in both: Ambitious Impact's 2026 method (v2) would put the blind model at about 0.6×
GiveDirectly. Round 3 still had one high finding (disclosure of the SADs v1/v2 choice); it was
fixed but, under the 3-round cap, not re-audited, so this model counts as **not passed**.

**Dansk Vegetarisk Forening (0.0007×).** The blind model and ACE's model are of different things:
ACE modelled a chef-education case study (50 chefs × 5,000 plant-based meals a year × 10 years ×
60% replacing meat, at 2.58 SADs per meal); DVF publishes no meal counts, so the blind build
modelled all of DVF's 2024 grant-funded kitchen work bottom-up with reach entirely judgment (234,800
meals a year before delivery losses), a per-meal SAD figure adapted to the Danish meat mix (0.19
vs ACE's 2.58), the shared production response (0.76), and heavy discounts (total adjustment
0.07). Per meal, the blind build credits about 1/14 of ACE's suffering, a third of the years, and
a fifth of the meals per dollar; together these give the 1,500× gap. The template forced the
builder to use the shared per-meal fact, then scale it with sourced inputs; ACE's 2.58 is itself
30× its own SVB figure (0.084). This is the clearest case where the evaluator and the blind build
disagree about the basic facts (what a replaced Danish meal contains, how many meals change), not
about structure.

#### What the dev set taught (fixed before the test, all general)

- **Spread finding**: the mechanical audit's "joint range > 1000×" fired on every animal model
  because of the shared moral weights and exchange rates, which builders can't narrow. It now
  measures the spread with shared assumptions at their defaults, and prints both.
- **Conventions** added to `references/templates.md` after builders resolved the same questions
  differently: partner and government costs lower attribution rather than entering
  `cost_total` (so the charity's share of resources stays meaningful); reach is a flow, and only new additions get
  persistence (SVB's builder had credited one year's meals for 1.5 years); several branches in
  one family; one question per adjustment (accountability: years brought forward vs.
  counterfactual); optional rows (`indirect_deaths_ratio`, `delay_years`, …); currency rows;
  which year; contractors in staff costs; judgment anchors.
- **Direct health**: indirect deaths and an all-cause calibration (AMF round 1's high finding:
  counting direct malaria deaths only).
- **Wellbeing**: dose discounts only with dose-response evidence; state the implied multiple when
  calibrating against a charity's own RCT.
- **Shared facts**: per-meal SAD reference meal described; the cost-per-person explainer no longer
  points blind builders at an evaluator.
- **Process**: research log kept outside the audit folder (an auditor had read the builder's
  notes); PDF and bot-check advice in `references/research.md`; write-up requirement stated; eval
  sandbox commands.

#### After the test (general fixes, not re-run on the test set)

- Wellbeing template: effect duration is now an input and decay is derived, because the formula
  `initial ÷ decay` counted the effect size twice in the joint range (raised by both wellbeing
  builders). Friendship Bench's builder had already used a duration input.
- Stop rule clarified: a round that found high findings is always followed by another round on
  the fixed model.
- Conventions: averages with `avg()` and weight rows, not hidden literals; cost-share attribution
  on the same dose basis as `implementation_adj` (Helen Keller round 1's high finding); a cash
  branch for incentive programs; allowed resource types listed.
- Sandbox: write-ups of other models that name an excluded charity (two GiveWell grant write-ups
  mentioned New Incentives) are now removed too; the builder prompt passes `--exclude` to
  `audit-model.ts` in blind runs.

None of these were chosen to move a test result toward the evaluator; several would move results
away (e.g. the duration input lets a plateau, as in Friendship Bench, raise the estimate).

#### Before the re-run (November 2026: the skills brought up to today's rules, not re-run)

Every fix is a rule of the site applied generally, none tuned toward an evaluator's number:

- **Templates follow every rule out of the box.** Each skeleton (and a new climate one in tco2e)
  carries `estimate_basis`, a build date in `source.published`, staff pay from `@staff_pay`, deaths by
  age band, stillbirths, household sizes by place, the moved-money rows and the career-change step; a
  test (src/engine/templates.test.ts) runs every invariant and the lint on each skeleton filled in.
- **Animal weak spots.** Scope: the builder models the programmes the money pays for by spending (every
  one of a tenth or more, by funding weight) in the latest year, never a case study (DVF's gap). Reach
  and persistence of won commitments: every animal under the commitments, delivery only in the shared
  fulfilment rate, the kind's `@reform_speedup.<kind>` years from the discounted wait (SWP's and THL's gaps). Per-meal SADs:
  the shared figure × a meal-mix ratio from a published estimate covering both places, never rebuilt
  from a meat mix (DVF's 0.19). The lint enforces the shared reads; the critic checks scope and the
  cause's median.
- **The critic** runs every invariant on the model (scripts/audit-model.ts, drafts included) and the
  normalization audit, treats any violation as high, and gives a concrete fix for every finding.

### Known limitations

- **Small sample.** Five test charities, one or two per family; no test of the cash-income or
  policy-research-meta templates. The ratios are anecdotes, not a calibration.
- **Not fully blind.** The shared facts carry evaluator numbers: GiveWell's moral weights (from the
  AMF CEA), WELLBY conversion and household spillover (from HLI's StrongMinds and Friendship Bench
  sheet: Friendship Bench's run used them), SAD factors from ACE sheets of dev-set and other
  charities. The Shrimp Welfare Project builder took Ambitious Impact's shrimp SAD method from
  ACE's Aquatic Life Institute sheet, likely the same parameter ACE uses for SWP. Several charities'
  own sites quote evaluator figures (New Incentives' history page, Helen Keller's VAS page, THL's
  annual report); builders reported seeing and not using them. Search snippets surfaced evaluator
  material in three runs (logged, not used). All incidents are listed in the run reports
  summarised above.
- **Template structure came from the evaluator models**, including the test charities' evaluators.
  This is by design (comparability), but it means agreement on structure is not evidence.
- **Different scope.** A blind build may model a different program or year than the evaluator
  (DVF most of all); the ratio then measures scope as much as accuracy.
- **Shared exchange rates dominate cross-cause uncertainty.** For animal models the shared rates
  (a chicken against a person, and a day of disabling pain in healthy life) swing the result more
  than anything the builder decides; the joint ranges above include them.
- **Audits are LLM reviews.** They verified sources by fetching them and caught real errors (a
  misread RCT, missing indirect deaths, a double-counted delivery shortfall, a misread UNICEF
  trend), but an auditor can share the builder's blind spots.
- **Effort.** Each build took 30–55 minutes of agent time and 2–3 audit rounds.

## The runs

`evaluation/blind-runs/<charity>/` (test) and `evaluation/dev-runs/<charity>/` (dev) hold each model, its
write-up, the audit findings for every round and the builder's research log. They are not in
`models/`, so the site doesn't publish them. Facts a builder added (country mortality data for
Helen Keller, a shrimp SAD factor for SWP) are in the run's `facts/` folder, not in the repo's
shared facts. Re-run the comparison with `npx tsx evaluation/backtest.ts compare`; make a sandbox and
prompt with `npx tsx evaluation/backtest.ts prepare <case> <dir>`. Runs of the other modes go in the
same folders, named by case id (`import-…`, `idea-…`, `audit-…`).
