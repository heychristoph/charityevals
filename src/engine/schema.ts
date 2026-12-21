import { z } from "zod";

/** Where a number comes from. `observed`: read from data (filings, studies, the charity).
 * `estimate`: someone's calculation outside this model (e.g. another evaluator's sheet).
 * `judgment`: a guess, with reasoning in the explainer. */
export const Kind = z.enum(["observed", "estimate", "judgment"]);
export type Kind = z.infer<typeof Kind>;

export const Format = z.enum(["number", "integer", "percent", "usd", "multiple", "small", "toggle"]);

export const Source = z
  .object({
    title: z.string().optional(),
    url: z.string().url().optional(),
    /** Cell or range in the original spreadsheet, e.g. "New CEA!B23". */
    cell: z.string().optional(),
    note: z.string().optional(),
    /** When the page was read (YYYY-MM-DD). Required for inputs of charityevals' own models. */
    retrieved: z.string().optional(),
    /** Page, table or section in the document where the number appears. */
    page: z.string().optional(),
    /** The sentence or table cell the number is read from, verbatim (short). */
    quote: z.string().optional(),
  })
  .strict();

export const Range = z
  .object({ low: z.number().optional(), best: z.number(), high: z.number().optional() })
  .strict()
  .refine((r) => (r.low ?? r.best) <= r.best && r.best <= (r.high ?? r.best), {
    message: "needs low <= best <= high",
  });
export type Range = z.infer<typeof Range>;

const rowShape = {
  id: z.string().regex(/^[a-z][a-z0-9_]*$/, "row ids are snake_case"),
  label: z.string(),
  /** Shared assumptions: the jargon name economists use, shown once beside the plain label. */
  technical: z.string().optional(),
  /** Shared assumptions only: show the value times `factor`, in `format`, without changing what the
   * models read. Lets a multiplier on an evaluator's weights read in the site's own terms. */
  shown_as: z.object({ factor: z.number().positive(), format: Format.optional(), inverse: z.boolean().optional() }).strict().optional(),
  /** Shared assumptions only: a number taken from evidence rather than a judgment call. Listed with
   * its source and range on the assumptions page, but not offered as a slider. */
  fixed: z.boolean().optional(),
  /** Shared assumptions only: the slider's ends, when they differ from the plausible range the
   * uncertainty uses. `zero` adds a stop at 0 below a log scale, for a weight some readers set to
   * nothing at all; `linear` keeps positive ends on a linear scale (a share either side of a midpoint). */
  // `average`: the old risk setting's average option (before rules 0.5.0), kept so history pages can read
  // the assumption files of earlier commits; nothing reads it now.
  slider: z.object({ low: z.number().positive().optional(), high: z.number().positive().optional(), zero: z.boolean().optional(), linear: z.boolean().optional(), average: z.boolean().optional() }).strict().optional(),
  /** Shared assumptions only: how the reader sets it, when not a slider. `country`: a list of countries,
   * the value an ISO 3166 numeric code (facts/countries.json), 0 for none. */
  control: z.enum(["country"]).optional(),
  /** Shared assumptions only: the id of another assumption this one depends on. It is offered as a
   * control only while that one is above 0, where it can change a result. */
  shown_when: z.string().regex(/^[a-z][a-z0-9_]*$/).optional(),
  section: z.string().optional(),
  unit: z.string().optional(),
  format: Format.optional(),
  /** Input rows: a point value or a low/best/high range. */
  value: z.union([z.number(), Range]).optional(),
  /** Calculated rows: a formula over other rows, $assumptions and @facts. */
  formula: z.string().optional(),
  /** A published uncertainty range for a calculated row (e.g. GiveWell's 25th–75th percentile of
   * "years of effective coverage"). Sensitivity varies the row across it; the central value stays
   * the formula's. */
  range: z.object({ low: z.number(), high: z.number(), note: z.string().optional() }).strict().optional(),
  /** The source evaluator's value, when ours differs. The evaluator view uses it; the explainer
   * must say why we differ. On a calculated row (one that reads a shared fact in our view, say), the
   * evaluator view uses this number instead of the formula, so the sheet still reproduces. */
  published: z.union([z.number(), Range]).optional(),
  /** Facts that stand for one physical change (a hen moved out of a cage): the change in a few words,
   * for the note on rows that use the fact in place of an evaluator's own number. */
  change: z.string().optional(),
  kind: Kind.optional(),
  source: Source.optional(),
  /** Markdown. Why this row exists, how the number was chosen, what would change it. */
  explainer: z.string().optional(),
  /** The value the original source reports for this row. `npm run check` fails when the model
   * doesn't reproduce it, which is how an import proves itself. */
  expected: z.number().optional(),
  /** A side effect: good or harm beyond the programme's main chain (spillovers to others, effects on
   * other outcomes, displacement, system effects). Every row that reads it reads it scaled by
   * `$side_effect_weight` in our view (src/engine/model.ts withRowWeights): `added`, an amount or
   * share added to the result, times the weight; `factor`, a multiplier, its excess over 1 times the
   * weight. The evaluator view counts it in full. */
  side_effect: z.enum(["added", "factor"]).optional(),
  /** The good in lives that never start (docs/normalization.md 2.25): the healthy years or good days of
   * people or animals the work adds or prevents (future generations, births averted, animals never
   * bred), as an amount. Every row that reads it reads it times `$never_started_weight` in our view
   * (src/engine/model.ts withRowWeights). The suffering in such lives is never marked: it always counts.
   * With `side_effect: "added"` both weights apply. The evaluator view counts none, unless the model
   * pins the weight (an evaluator who counted them). */
  never_started: z.literal(true).optional(),
  /** `false`: the deaths this row values take with them the people who would have followed, and the model
   * counts those in a `never_started` row of its own (a catastrophe that ends the future). The shared
   * figures it reads then add only the survivors' own years (src/engine/population.ts). */
  descendants: z.literal(false).optional(),
  /** What the row's range means (its low/high, or `range` on a calculated row): the share of the time the
   * true value lies inside it. Default 0.9; GiveWell's 25th–75th percentiles are 0.5. */
  interval: z.number().gt(0).lt(1).optional(),
  /** How the range spreads around the best guess, where the source says: `lognormal` (the default for
   * positive ranges), `normal` (the default for a range through zero) or `beta` (a share). */
  shape: z.enum(["lognormal", "normal", "beta"]).optional(),
  /** A chance that one event happens at all (the new charity succeeds, the law passes), not a share of
   * many people or projects: the simulation draws it as happens (1) or doesn't (0), so a long shot shows 0
   * at a low risk and its full payoff at a high one. `true`, on its own; `{ with }`, events sharing the
   * key happen together as far as their chances allow (with and without the charity, the same event
   * under another funding bar); `{ one_of }`, exactly one of the key's scenarios happens. */
  /** On a branch's used share of credit (`attribution_share`, `<branch>_attribution_share`): what kind of
   * branch it is, for the mobiliser's share (docs/normalization.md 2.24, INV-22). `win`: a law, rule,
   * pledge, budget or court order that others carry out; `research`: results others adopt; both read
   * `mobiliser_share`. `delivery`: the organisation's own services, grants or purchases; reads none. */
  credit: z.enum(["win", "research", "delivery"]).optional(),
  /** Drawn with another row of this model (its id): the same series in another year or place, from one
   * source, so the simulation moves them together instead of letting their differences swing. */
  drawn_with: z.string().optional(),
  /** What kind of number an input is, so the simulation keeps every draw within what it can be (an
   * input's default spread, and a range drawn on its scale): `share`, a part of a whole from 0 to 1 (a
   * probability, an efficacy, a coverage); `percent`, the same written 0 to 100; `ratio`, a multiplier
   * whose effect is its distance from 1 (a relative risk of 1.11 in `rate × ratio − rate`); `positive`, a
   * count, an amount of money or time, a rate or factor above zero; `signed`, a change or adjustment that
   * can be either side of zero. Every input states it (INV-27); docs/normalization.md 2.18. */
  domain: z.enum(["share", "percent", "ratio", "positive", "signed"]).optional(),
  single_event: z.union([z.literal(true), z.object({ with: z.string() }).strict(), z.object({ one_of: z.string() }).strict()]).optional(),
};

export const Row = z
  .object(rowShape)
  .strict()
  .superRefine((r, ctx) => {
    if ((r.value === undefined) === (r.formula === undefined))
      ctx.addIssue({ code: "custom", message: `row ${r.id}: give exactly one of value or formula` });
    if (r.value !== undefined && !r.kind)
      ctx.addIssue({ code: "custom", message: `row ${r.id}: input rows need a kind` });
    if (r.value !== undefined && !r.source && !r.explainer)
      ctx.addIssue({ code: "custom", message: `row ${r.id}: input rows need a source or an explainer` });
    if (r.range !== undefined && r.formula === undefined)
      ctx.addIssue({ code: "custom", message: `row ${r.id}: range is for calculated rows; give inputs a low/best/high value` });
    if (r.published !== undefined && !r.explainer)
      ctx.addIssue({ code: "custom", message: `row ${r.id}: a published value needs an explainer saying why ours differs` });
  });
export type Row = z.infer<typeof Row>;

/** In a model that `extends` another, a row may override only some fields of the parent's row. */
export const RowPatch = z.object({ ...rowShape, label: z.string().optional() }).strict();
export type RowPatch = z.infer<typeof RowPatch>;

export const Cause = z.enum(["global-health", "animal-welfare", "catastrophic-risk", "climate"]);

/** Where a charity is filed on the site: a cause, or `meta` for an organisation whose good comes through
 * others' work (money moved, careers changed, evaluations and research others act on: Giving What We Can,
 * 80,000 Hours, GiveWell). Display only: its models keep the cause their value is counted in (`Model.cause`,
 * a cause-split mover's shares), and `#cause:x` portfolios name their charities in assumptions. */
export const CharityCause = z.enum([...Cause.options, "meta"]);
export type CharityCause = z.infer<typeof CharityCause>;

/** Intervention families for charityevals' own models (the build-cea skill). Each prescribes a row
 * structure, so models of the same family can be compared row by row. */
export const TemplateFamily = z.enum(["direct-health", "cash-income", "wellbeing", "corporate-campaign", "diet-change", "policy-research-meta", "domestic-services", "humanitarian-relief", "medical-research", "companion-animals", "conservation", "rights-advocacy", "catastrophic-risk"]);

/** `kind`: whose rows these are. evaluator (the default): rows that reproduce the evaluator's sheet.
 * ours: charityevals' steps after the evaluator's bottom line (credit, bridges, the species step), the
 * same for every model of the kind (docs/normalization.md). */
export const Section = z.object({ id: z.string(), title: z.string(), explainer: z.string().optional(), kind: z.enum(["evaluator", "ours"]).optional() }).strict();

export const Resource = z
  .object({
    title: z.string(),
    url: z.string().url(),
    type: z.enum(["evaluation", "model", "data", "study", "charity", "other"]),
    note: z.string().optional(),
  })
  .strict();

/** Who made a model: an evaluator whose analysis we reproduce, or charityevals itself. */
export const Owner = z
  .object({
    id: z.string().regex(/^[a-z0-9-]+$/),
    name: z.string(),
    /** The label beside each of its models on the rankings and the Ideas page. Never "CE" or "AIM" for
     * anyone but Ambitious Impact: both read as Ambitious Impact (formerly Charity Entrepreneurship). */
    short: z.string(),
    /** The label inside its dot on a rankings row with several evaluators, where `short` is too long to fit
     * (about five characters at most); `short` when unset. */
    mark: z.string().optional(),
    /** None for an umbrella owner, such as charities' own analyses. */
    url: z.string().url().optional(),
    kind: z.enum(["evaluator", "charityevals"]),
    about: z.string().optional(),
    /** false: the evaluator has asked us not to publish its models yet. They stay in models/ but leave the
     * library, so no page, ranking or other model shows or reads them. */
    published: z.boolean().optional(),
    /** Set when the evaluator gave us permission to publish its models (its licence alone doesn't allow
     * it): shown beside the licence on its models' pages and on its evaluator page. */
    permission: z.string().optional(),
    /** The evaluator's own record in charities/, where it differs from its id: a model of the evaluator reads
     * its own figures for the charities it recommends, whoever the site leads with (INV-29). */
    charity: z.string().optional(),
  })
  .strict();
export type Owner = z.infer<typeof Owner>;

/** A charity: the organisation itself. Any number of models, by different owners, can point to it. */
export const Charity = z
  .object({
    id: z.string().regex(/^[a-z0-9-]+$/),
    name: z.string(),
    cause: CharityCause,
    /** A narrower area within the cause (ai, biosecurity, nuclear, democracy, livelihoods), for a money
     * mover's split that names one: `#cause:<area>` averages it like a cause (docs/normalization.md 2.8). */
    area: z.enum(["ai", "biosecurity", "nuclear", "democracy", "livelihoods"]).optional(),
    website: z.string().url().optional(),
    /** Where to give: the charity's own donation page, or an evaluator's form for it. */
    donate: z.string().url().optional(),
    /** Set when `donate` goes through an evaluator's form rather than the charity's own page. */
    donate_via: z.string().optional(),
    /** For a company whose buyers' money buys exactly the output its model counts (tonnes removed, credits
     * retired): why its models cover all a gift does, so it needs no accounts or lines for coverage
     * (src/engine/ranking.ts `coverageProblems`). */
    buys_output: z.string().min(1).optional(),
    /** Why the charity's programme money can't be split into lines: it publishes no accounts (say where they
     * were looked for), or they aren't read yet. A short clause the caveat ends with ("it publishes no
     * accounts"). Its evaluators' figures then always carry the partial-coverage caveat, with no share. */
    coverage_unknown: z.string().min(1).optional(),
    summary: z.string().optional(),
    /** The charity checked the inputs its page uses (its spending, programmes and the figures taken from
     * its own reports) and told us so, in the month given: the page says "Inputs checked by <charity>,
     * <month>". Only on the charity's word, in writing (/for-charities); it says nothing about the
     * estimate itself, which stays ours. A note, if any, says what was checked. */
    checked_by_charity: z
      .object({ month: z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/), note: z.string().min(1).optional() })
      .strict()
      .optional(),
    /** The charity's own response to its page, in its words, as it asked for it to be shown: a "Response
     * from the charity" block on the page. Text as sent (only typos it agreed to fixed), the month it was
     * sent and, if it published it, where. */
    charity_response: z
      .object({ month: z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/), text: z.string().min(1).max(2000), url: z.string().url().optional() })
      .strict()
      .optional(),
    /** For a charity of several programmes, the sentence its page leads with (docs/story.md): what $1,000
     * pays for, its numbers live from the programmes' models, `{<line id>: <expression>|<format>}` over
     * that programme's rows, `result` and `share` (the programme's share of the money). */
    story: z.string().optional(),
    resources: z.array(Resource).default([]),
    /** What the charity spends on its programmes in a year, from its accounts: never an average, a guess or
     * the cost an evaluator's model is built on (that makes coverage full by construction; npm run check
     * refuses a source that is a ranked model's own sheet), except for a company that sells the modelled
     * output (`buys_output`) or a charity whose coverage is unknown (`coverage_unknown`). The total its lines
     * are part of. */
    spending: z
      .object({
        /** Programme expenses (no fundraising or management), in USD, for the year named. */
        programme: z.number().positive(),
        year: z.number().int(),
        /** URL and page of the accounts. */
        source: z.string(),
      })
      .strict()
      .optional(),
    /** Where the money goes, from the charity's latest full US Form 990 (scripts/form-990.py writes it; never
     * typed by hand): Part IX's split of total spending and Part VII's pay of the top executive. Shown on
     * the charity's page as filed, with the filing linked; it plays no part in any model or ranking. Only for
     * a filer that is the charity itself (not a fiscal sponsor or a US fundraising arm). */
    form_990: z
      .object({
        ein: z.string().regex(/^\d{2}-\d{7}$/),
        /** The filer's name on the return. */
        filer: z.string().min(1),
        /** The tax year (the year the filing's period began) and the period's last day. */
        tax_year: z.number().int(),
        period_end: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
        /** The IRS e-file object id of the return. */
        object_id: z.string().regex(/^\d{18}$/),
        /** The filing as ProPublica's Nonprofit Explorer shows it (the link on the page). */
        url: z.string().url(),
        /** The IRS bulk zip the XML was read from. */
        xml: z.string().url(),
        /** Part IX line 25, in USD: total functional expenses and columns B, C and D. */
        total: z.number().positive(),
        programme: z.number().nonnegative(),
        management: z.number().nonnegative(),
        fundraising: z.number().nonnegative(),
        /** Part VII Section A: the current officer whose title names the chief executive (else the executive
         * director, else the president), with columns D, E and F, and their sum. None: no such officer. */
        top_pay: z
          .object({
            name: z.string().min(1),
            title: z.string().min(1),
            from_org: z.number().nonnegative(),
            from_related: z.number().nonnegative(),
            other: z.number().nonnegative(),
            total: z.number().nonnegative(),
          })
          .strict()
          .optional(),
        retrieved: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
      })
      .strict()
      .refine((f) => f.programme + f.management + f.fundraising === f.total, "Part IX's columns B, C and D add up to its total")
      .refine((f) => !f.top_pay || f.top_pay.from_org + f.top_pay.from_related + f.top_pay.other === f.top_pay.total, "top_pay.total is columns D + E + F")
      .optional(),
    /** The charity's programmes, from its accounts' finest published split (src/engine/ranking.ts):
     * each line's money and the models of it. Each evaluator's newest model of each line counts on the
     * rankings, the lines combined by their money; a line no model matches is a programme not yet
     * modelled, shown in the coverage. Without lines, all of an evaluator's models are one programme. */
    lines: z
      .array(
        z
          .object({
            id: z.string(),
            label: z.string(),
            /** Regular expression over model ids, tried in order: a model belongs to the first line it
             * matches. None: no model of this line yet. */
            models: z.string().optional(),
            /** The line's money in USD: the charity's spending on it, or, where the donate route is an
             * evaluator's restricted fund, that fund's grants. Used only when every modelled line has one;
             * otherwise the evaluator's figure is the lines' median. 0: no donated money reaches it. */
            dollars: z.number().nonnegative().optional(),
            /** URL and a one-line note on how the money was reached. */
            source: z.string().optional(),
          })
          .strict(),
      )
      .optional(),
    /** Money per location for a model with location variants (src/engine/ranking.ts): its figure is the
     * funding-weighted mean of these entries instead of the median location. An entry can cover several
     * locations when the split between them isn't published (they count as their median). List every
     * location of the family; unfunded ones at weight 0. */
    locations: z
      .array(
        z
          .object({
            /** The family's own model (the one the variants extend), e.g. "against-malaria-foundation". */
            family: z.string(),
            label: z.string(),
            /** Regular expression over the family's model ids (the family's own model is a location too). */
            models: z.string(),
            /** Dollars granted there in the window the source note names. */
            weight: z.number().nonnegative(),
            /** URL and a one-line note. */
            weight_source: z.string(),
          })
          .strict(),
      )
      .optional(),
  })
  .strict();
export type Charity = z.infer<typeof Charity>;

export const Model = z
  .object({
    id: z.string().regex(/^[a-z0-9-]+$/),
    name: z.string(),
    /** charity: a ranked organisation. variant: same charity, different setting (e.g. country).
     * template: reusable structure that others extend, not ranked by itself. */
    kind: z.enum(["charity", "variant", "template"]),
    cause: Cause,
    /** What the bottom line's dollar is (docs/normalization.md 2.10, INV-18): `past_average`, an
     * organisation's (or a field's) past spending over everything it achieved, which reads the slider
     * `$marginal_vs_past_average`; `marginal`, the evaluator's estimate of the next grant or of planned
     * work; `unit_cost`, a price per item delivered that more money buys again. Neither of the last two
     * reads the slider. Required on every charity model; variants inherit it. */
    estimate_basis: z.enum(["past_average", "marginal", "unit_cost"]).optional(),
    extends: z.string().optional(),
    /** Where the people (or animals) a dollar helps are, for the reader's distance weight
     * ($distance_discount, src/engine/model.ts distanceNode): each country's share by ISO 3166 alpha-3
     * code, summing to 1, with a "world" share for a part spread by world population; "world" alone for
     * a benefit spread so (climate, research with global reach); "destinations" for a charity whose good is the money it moves, where each
     * destination read live (`#id`) brings its own. Variants inherit it. Filled by
     * scripts/beneficiary-countries.ts. */
    beneficiaries: z.union([z.record(z.string().regex(/^([A-Z]{3}|world)$/), z.number().positive().max(1)), z.enum(["world", "destinations"])]).optional(),
    /** How `beneficiaries` was set: the data it was read from, or why it is a judgment. */
    beneficiaries_note: z.string().optional(),
    /** For a model with beneficiaries of its own: the references (`#id`, `#owner:charity`, `#cause:x`,
     * written without the `#`) it reads as destinations, money it grants or moves to them and the
     * counterfactual of that money, at their figures on the rankings: each with its missing-data step,
     * age and risk, as a "destinations" model reads it, but without its distance weight (this model's own
     * applies). Every other reference is a stand-in (src/engine/model.ts refValues, docs/normalization.md
     * 2.12). Variants inherit it. */
    destination_reads: z.array(z.string().min(1)).optional(),
    /** For an imported (evaluator's) model: the share of its result whose outcome isn't measured for this
     * charity (reach or effect a judgment, or the effect from research on other delivery), which our view
     * counts at $missing_data_discount: the result is (1 − thin_share) + thin_share × the slider
     * (docs/normalization.md 2.12, src/engine/model.ts missingDataNode). `note` says why. Required on
     * every imported model with a result in common units (INV-21); variants inherit it. charityevals'
     * own models never carry it: their branches' `missing_data_adj` rows apply the slider. Filled by
     * scripts/missing-data.ts. */
    missing_data: z.object({ thin_share: z.number().min(0).max(1), note: z.string().min(1) }).strict().optional(),
    /** What the model leaves out or can only approximate, said plainly rather than dropped or improvised
     * silently (build-cea, import-cea, build-idea-cea): a programme, outcome or cost it doesn't model
     * (`left-out`), one carried by a catch-all share such as unmodelled_benefits_adj (`catch-all`), a
     * chain no template or recipe fits, modelled with a stand-in judgment (`stand-in`), or one modelled
     * only in part (`partial`). `share` is its share of the charity's programme spending (`of:
     * "spending"`) or of the result (`of: "result"`), where it can be told; `note` what it is, why, and
     * which way it moves the result. Shown on the model's page. An empty list says there is none. */
    gaps: z
      .array(
        z
          .object({
            what: z.string().min(1),
            handling: z.enum(["left-out", "catch-all", "stand-in", "partial"]),
            share: z.number().min(0).max(1).optional(),
            of: z.enum(["spending", "result"]).optional(),
            note: z.string().min(1),
          })
          .strict(),
      )
      .optional(),
    /** Every route by which the work could do good or harm, listed before the chain was chosen, each with
     * its decision (.claude/skills/build-cea/references/impact-routes.md; required for idea models,
     * preflight's `routes` check). `route` names who acts differently and what follows; `outcome` the final
     * change (two modelled routes ending in the same one each say in `overlap` how it is counted once);
     * `share` the route's share of the total by the builder's quick estimate; `decision` whether it is a
     * branch (`modelled`, its `rows`), in a catch-all or left out (both with a `gaps` entry whose `what`
     * starts with the route's name) or ruled out (`note` says why). A version of the programme not chosen
     * is a route ruled out. `pending` names the template proposal (.claude/skills/build-cea/templates/proposals/)
   * for a route the site must count the same way in every model of the family before this one can (one
   * consistent way): such a route may stay left out whatever its share. Shown on the model's page. */
    routes: z
      .array(
        z
          .object({
            route: z.string().min(1),
            actor: z.string().min(1).optional(),
            outcome: z.string().min(1),
            sign: z.enum(["good", "harm"]),
            share: z.number().min(0).max(1).optional(),
            decision: z.enum(["modelled", "catch-all", "left-out", "ruled-out"]),
            rows: z.array(z.string().min(1)).optional(),
            overlap: z.string().min(1).optional(),
            pending: z.string().min(1).optional(),
            note: z.string().min(1),
          })
          .strict(),
      )
      .optional(),
    /** For an imported (evaluator's) model: whether its good is done with resources another party commits
     * only because of the organisation (money it moves, a government's or company's delivery of what it
     * advised or won, adoption of its research), so that our view credits it at `$mobiliser_share`
     * (docs/normalization.md 2.24, INV-22): `true`, a row in an ours section multiplies the result by
     * `mobiliser_share` and the evaluator view pins it to 1; `false`, own delivery, which reads none.
     * Variants inherit it. charityevals' own models classify each branch on its share row (`credit`). */
    mobilised: z.boolean().optional(),
    /** The share of its programme line's money (charities/<id>.json `lines`) the model covers: `share` 1 with a
     * note on why the model's scope (grant, country, project, years) is the whole line; below 1 where it models
     * one project inside a line the accounts don't split further, `note` saying where the share comes from; no
     * `share` where the model is of part of the line and the part's money isn't published (the note says so).
     * The evaluator's coverage counts only this share, and an unknown share always carries the
     * partial-coverage caveat. Required on every ranked import (src/engine/ranking.ts `coverageProblems`);
     * our own models say what they leave out in `gaps` instead, which coverage reads. */
    covers: z.object({ share: z.number().gt(0).max(1).optional(), note: z.string().min(1) }).strict().optional(),
    /** For charityevals' own models: the build-cea template family the model follows. */
    template: TemplateFamily.optional(),
    /** The charity this model is about (inherited by variants). */
    charity: z.string().optional(),
    /** Who made the model: an id in owners.json (inherited by variants). */
    owner: z.string().optional(),
    /** Legacy: models before charities/ and owners.json named their organisation here. Accepted (and
     * ignored) so the history pages can still read those commits. */
    org: z.unknown().optional(),
    summary: z.string().optional(),
    source: z
      .object({
        publisher: z.string(),
        title: z.string(),
        url: z.string().url(),
        sheet: z.string().url().optional(),
        published: z.string().optional(),
        retrieved: z.string(),
        license: z.string().optional(),
      })
      .strict()
      .optional(),
    /** Everything a reader might want to check: the evaluator's review, its spreadsheets, the
     * charity's reports, and the studies and data the analysis cites. */
    resources: z.array(Resource).default([]),
    sections: z.array(Section).default([]),
    /** The model in plain words, for its page's top layers: one sentence, and the steps from $1,000 to the
     * result. `{expr}` is a live number: an expression over this model's rows and `result` (years of
     * healthy life per $1,000), optionally `{expr|$}`, `{expr|%}` or `{expr|y}` (in the reader's measure).
     * A step is a running `total` (an expression) or an `op` (text such as "× {share|%}"), each with its
     * `text`. Variants inherit their parent's. */
    story: z
      .object({
        sentence: z.string(),
        steps: z.array(z.object({ total: z.string().optional(), op: z.string().optional(), text: z.string() }).strict()).min(3),
        /** Plain questions for the evidence a reader can try other values of, by row id or "@fact.key". */
        questions: z.record(z.string(), z.string()).optional(),
      })
      .strict()
      .optional(),
    rows: z.array(RowPatch),
    /** The bottom line: a row whose value is benefit per dollar, in `unit`. */
    output: z
      .object({
        row: z.string(),
        unit: z.string(),
        label: z.string(),
        /** The evaluator's own bottom line, in its own unit (e.g. SADs per dollar), before our steps. */
        native: z.object({ row: z.string(), unit: z.string() }).strict().optional(),
        /** Animal models: the species their result passes through, each by its own `ced_<species>` row. */
        species: z.array(z.string()).optional(),
      })
      .strict()
      .optional(),
    /** A purely theoretical estimate: written about an idea before the charity existed (Ambitious
     * Impact's idea reports), not from the charity's own results. Every one is on the Ideas page (owner,
     * 2026-12-01); never a charity's main model while a model of its actual work exists; the site flags it
     * wherever the model or its dot appears. With `runs`, the charity that took the idea up; without, an
     * idea no charity took up (an evaluator's, or charityevals' own idea models, build-idea-cea): its
     * charity record is the hypothetical new charity's. Never ranked (`ranks()`, src/engine/model.ts). */
    theoretical: z
      .object({
        /** Why it is theoretical, in one sentence. */
        reason: z.string(),
        /** Evidence the charity runs the modelled programme today (what it runs, where). None for an
         * idea no charity runs yet. */
        runs: z.string().optional(),
        /** The page that evidence is from; for an idea no charity runs yet, the idea's own write-up
         * (the incubator's or funder's page that proposes it). */
        url: z.string().url(),
        /** When it was checked (YYYY-MM-DD). */
        checked: z.string(),
      })
      .strict()
      .optional(),
    /** Imported by a generic converter (scripts/convert-sheet.py, convert-guesstimate.py) and traced
     * from the evaluator's sheet. scripts/link-parameters.py ties its moral weights, discount rate and
     * DALY value to the shared assumptions, and shared data to facts. */
    bulk: z.boolean().optional(),
    /** Set by scripts/summaries.ts on a bulk model's browser stand-in whose full rows make it a
     * value-of-information sheet: the stand-in folds those rows away, so the browser can't tell. */
    value_of_information: z.boolean().optional(),
    /** How to reproduce the evaluator's own model: the assumption values it used. In the
     * evaluator view these replace the visitor's (exchange rates between causes stay theirs). */
    evaluator: z
      .object({ name: z.string(), assumptions: z.record(z.string(), z.number()) })
      .strict()
      .optional(),
  })
  .strict();
export type ModelFile = z.infer<typeof Model>;

export const Unit = z
  .object({
    label: z.string(),
    short: z.string(),
    /** Formula over $assumptions and @facts (and, by bare id, fixed rows of the model it converts,
     * docs/normalization.md 2.5): how many common units one of this unit is worth. Every unit a
     * charity model reports in needs one (`npm run check` fails otherwise); a model in a unit
     * without one would get a page in its own unit but drop off the rankings. */
    to_common: z.string().optional(),
    explainer: z.string().optional(),
  })
  .strict();

/** Shared facts: data several models use, such as a country's child mortality rate, kept in one
 * place so every model uses the same number. Referenced in formulas as @<file id>.<row id>. */
export const Facts = z
  .object({
    id: z.string().regex(/^[a-z][a-z0-9_]*$/),
    label: z.string(),
    /** Where a whole file's data comes from (facts/countries.json). */
    source: Source.optional(),
    rows: z.array(Row),
    /** facts/countries.json only: world regions (UN M49 codes) and every country in one, with its population. */
    regions: z.array(z.object({ m49: z.number().int(), name: z.string() }).strict()).optional(),
    countries: z
      .array(
        z
          .object({
            iso3: z.string().regex(/^[A-Z]{3}$/),
            m49: z.number().int().positive(),
            name: z.string(),
            region: z.number().int(),
            population: z.number().int().nonnegative(),
            population_source: z.literal("wpp").optional(),
            /** The World Bank's income group (low, lower-middle, upper-middle, high), where it classifies the
             * country: the group whose demographic and diet figures a model's beneficiaries read
             * (src/engine/population.ts). */
            income: z.enum(["L", "LM", "UM", "H"]).optional(),
          })
          .strict(),
      )
      .optional(),
  })
  .strict();
export type Facts = z.infer<typeof Facts>;

export const AssumptionGroup = z.object({ id: z.string(), title: z.string(), explainer: z.string().optional() }).strict();

/** Where money given to a cause goes when its recipients aren't named (`#cause:x`): named charities with
 * weights from a published allocation of real money (a fund's grants), so the figure moves with the
 * reader's values but never with which other charities are on the site. docs/normalization.md 2.8. */
export const Portfolio = z
  .object({
    source: z.object({ title: z.string(), url: z.string().url(), published: z.string().optional() }).strict(),
    note: z.string().optional(),
    members: z.array(z.object({ charity: z.string(), weight: z.number().positive() }).strict()).min(1),
  })
  .strict();

export const Assumptions = z
  .object({
    groups: z.array(AssumptionGroup),
    rows: z.array(Row),
    /** Ready-made sets of values (the values panel's picker): each sets these sliders, the rest stay at
     * the defaults. A reader who moves a slider from a set is on Custom. */
    presets: z.array(z.object({ id: z.string(), label: z.string(), about: z.string(), values: z.record(z.string(), z.number()) }).strict()).optional(),
    units: z.record(z.string(), Unit),
    portfolios: z.record(z.string(), Portfolio).optional(),
    common: z.object({
      unit: z.string(),
      benchmark: z.string(),
      benchmark_label: z.string().optional(),
      /** The date an estimate's age is counted to (`$estimate_age_discount`, src/engine/model.ts estimateAge):
       * fixed in the data, bumped when the site's data is refreshed, never the build's clock. */
      estimate_age_as_of: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
      /** With `$ignore_old_estimates` on, a model older than this many years leaves the rankings. */
      old_estimate_years: z.number().positive().optional(),
    }).strict(),
  })
  .strict();
export type Assumptions = z.infer<typeof Assumptions>;
