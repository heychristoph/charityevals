# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro with React islands, static build (Cloudflare Pages or Vercel). Per-charity pages are static HTML; the assumption controls, tables and charts that recompute are React islands. The engine (`src/engine/`) is plain TypeScript shared by the site and the CLI checks.

## Users

Primary: donors who care about effectiveness deciding where to give. They want to see why a charity ranks where it does, which numbers carry the result, and how the ranking changes under their own values (moral weights, exchange rates between causes). They read carefully but are not economists.

Secondary, not designed for first: grantmakers and analysts auditing inputs; researchers building or critiquing CEAs who fork models.

## Product Purpose

charityevals.org publishes open cost-effectiveness analyses (CEAs) for charities, as JSON models in git. Each model reproduces a published evaluator's numbers (GiveWell, ACE) or builds new ones where no evaluator exists (AI safety, more animal welfare). Visitors change shared assumptions and see every model recompute. Success: a donor can trace any ranking back to the two or three inputs that decide it and set them to what they believe.

## Positioning

Every number is inspectable: each input has a source, a low/best/high range, a kind (observed, estimate, judgment) and a plain-language explainer, and the visitor's own assumptions re-rank everything. Evaluators publish spreadsheets; this makes them readable, comparable across causes, and forkable.

## Operating Context

- Models live in `models/<cause>/<id>.json`; shared moral weights and cause exchange rates in `assumptions/default.json`.
- Models can inherit from another model and override rows (`extends`), e.g. GiveDirectly Malawi from Kenya.
- `npm run check` proves an import reproduces the source's own figures (`expected`).
- An `import-cea` Claude skill turns a published sheet into a model.
- No accounts. User assumptions live in URL params and localStorage, so a set of assumptions is shareable as a link.

## Capabilities and Constraints

- Each result is a Monte Carlo of 1,000 draws (bar from 5% to 95%), plus a one-at-a-time tornado. Rankings use the figure at the visitor's setting for how much long shots count (3 by default; 10 is the average).
- Every model ends on one scale, years of healthy life (DALYs averted); evaluators' units convert to it through visible, user-set rates.
- Sensitivity flags: spread over 100×, share of uncertainty from judgment, inputs without ranges, stale sources (over 18 months), assumptions that flip the ranking.
- Prefer "unmodelled" over forcing a model to fit.
- Undecided: licensing of ACE-derived data; AI safety templates; feedback channel.

## Brand Commitments

Name: charityevals (domain charityevals.org). Voice: rigorous, calm, transparent; plain words over jargon; never overclaim precision.

## Readers

Each page is written for the person who lands on it, not for the person who built it. Most visitors are donors, not researchers: they know no statistics and came with an everyday question.

| Page | Who lands there | Their question |
| --- | --- | --- |
| Rankings, charity pages | A donor choosing where to give | Which charity does the most good with my money? |
| Pay and overhead | Someone worried a charity's CEO is overpaid | Does a big CEO salary or high overhead mean my gift is wasted? |
| Giving by country, tax calculator | A donor in that country | Can I give tax-deductibly from here, and what does it cost me? |
| Quiz | A curious visitor, often from a share | Which charities fit what I care about? |
| For charities, card | A charity's staff | What do you say about us, and how do we fix it? |
| Header search | Anyone who knows a charity's name | Is my charity here, and where is its page? |
| Agent, For AIs | A developer or an AI tool | How do I query this? |

**The Reader First Rule.** The first screen (title, dek and the paragraph after) answers the reader's question in their words. Statistics terms (correlation, ρ, interval, bootstrap, log scale, significance, regression) never appear there; they go in a method section further down, each explained in a plain sentence.

## Evidence on Hand

- Models: about 400 across some 225 charities, imported from evaluators (GiveWell, ACE, HLI, SoGive, The Life You Can Save, Ambitious Impact) or built by charityevals. Every imported one reproduces its source's figures.
- No testimonials, users, partners or endorsements exist. Do not imply any. Do not imply GiveWell or ACE endorse this site.

## Product Principles

1. Show the lever, not just the number: the inputs that decide a result are always one step away.
2. Uncertainty is first-class: intervals and flags sit next to every point estimate, never in a footnote.
3. Values are the visitor's: moral weights and exchange rates are visible, adjustable, and labelled as judgments.
4. Faithful before clever: imported models match their source; disagreements are explained, not hidden.
5. Everything has provenance: no number without a source or a reason.

## Visual Commitment

The visitor chose the category standard over a distinctive world (2026-10-26): a research-site look, executed straight. Sit alongside Our World in Data and GiveWell; their craft level is the bar. No novelty theming.
