// /llms.txt (llmstxt.org): a plain-text map of the site for language models and other readers that
// don't run the page's JavaScript. Generated from the same models as the pages.
import type { APIRoute } from "astro";
import { lib, modelUrl, primaryOf, rankable } from "../lib/data";
import { comparable, isIdeaCharity, modelsOf } from "../engine/model";
import { abs, charityDefaultYears } from "../lib/seo";
import { formatYears, plainModelName, possessive } from "../lib/format";
import { repo } from "../lib/site";

const CAUSES = [["global-health", "Global health"], ["animal-welfare", "Animal welfare"], ["catastrophic-risk", "Catastrophic risk"], ["climate", "Climate"], ["meta", "Meta"]] as const;

export const GET: APIRoute = () => {
  const charities = [...lib.charities.values()].filter((c) => primaryOf(lib, c.id) && !isIdeaCharity(lib, c.id));
  const line = (id: string) => {
    const c = lib.charities.get(id)!;
    const models = modelsOf(lib, id);
    const m = primaryOf(lib, id)!;
    const x = charityDefaultYears(id);
    const owners = [...new Set(models.map((x) => lib.owners.get(x.owner)!.name))].join(", ");
    // Exactly zero (no net effect at the defaults) is a figure too; only an unconverted unit has none.
    const figure = x !== undefined || comparable(lib, m) ? `${formatYears(x ?? 0)} years of healthy life per $1,000 (default assumptions)` : `measured in ${lib.assumptions.units[m.output!.unit].label} per dollar`;
    return `- [${c.name}](${abs(modelUrl(lib, m))}): ${figure} in ${possessive(lib.owners.get(m.owner)!.name)} model${m.theoretical ? " (purely theoretical: an estimate of the idea from before the charity existed)" : ""}; ${models.length > 1 ? `${models.length} models` : "modelled"} by ${owners}`;
  };
  const sections = CAUSES.map(([cause, title]) => {
    const list = charities.filter((c) => c.cause === cause).sort((a, b) => a.name.localeCompare(b.name));
    return list.length ? `## ${title}\n\n${list.map((c) => line(c.id)).join("\n")}` : "";
  }).filter(Boolean);
  const variants = rankable.filter((m) => primaryOf(lib, m.charity)?.id !== m.id);

  const body = `# charityevals

> Open cost-effectiveness analyses (CEAs) of charities. Each model re-implements a published evaluator's analysis (GiveWell, Animal Charity Evaluators, Happier Lives Institute) or is charityevals' own where none exists. Every input has a source, a low/best/high range, a kind (observed, estimate or judgment) and an explanation. Visitors can change the shared value judgments (moral weights, exchange rates between outcomes, the discount rate, years a won reform counts, deaths per tonne of CO2) and every model recomputes; each evaluator's own conversions are replaced by the site's shared ones in charityevals' view, with the evaluator's figure kept in its own view.

Results are given in years of healthy life per $1,000 donated (DALYs averted, with income, wellbeing and animal outcomes converted at the shared exchange rates), on the site's default assumptions; GiveDirectly's cash transfers come to ${formatYears(charityDefaultYears(lib.models.get(lib.assumptions.common.benchmark)!.charity) ?? NaN)}; each page shows the plausible range and what drives it. The evaluators have not reviewed or endorsed this site. Estimates are for research, not financial advice.

## Key pages

- [Rankings](${abs("/")}): every charity, ranked by good done per dollar, re-ranked live by your assumptions
- [For AIs](${abs("/ai")}): connect an AI assistant to the MCP server at ${abs("/mcp")}, or use the data files and share links
- [CEO pay and overhead vs cost-effectiveness](${abs("/data/pay-and-overhead")}): how US charities' Form 990 pay and programme shares relate to their estimates, with the table as CSV
- [Method](${abs("/method")}): how models are built, checked against their sources, and compared across causes
- [About](${abs("/about")}): who runs the site and how to contribute
- [Source code and model files](${repo}): every model is a JSON file in a public git repository

## Data

Generated with the pages, at the default assumptions; each file carries its licence.

- [Every model in full, as text](${abs("/llms-full.txt")}): summary, result, range, top drivers and sources
- [Models](${abs("/data/models.json")}): each model's result, plausible range, licence and links; one model in full at /data/models/<id>.json
- [Results table](${abs("/data/results.csv")}): one row per model
- [Charities](${abs("/data/charities.json")}), [shared assumptions](${abs("/data/assumptions.json")}) and [shared facts](${abs("/data/facts.json")})
- [Library](${abs("/data/library.json")}): the inputs of the site's engine (src/engine/model.ts buildLibrary), to recompute any model under other assumptions

${sections.join("\n\n")}

## Optional

Other evaluators' models of the same charities, older versions, and country or program variants:

${variants.map((m) => `- [${plainModelName(m.name)}, ${lib.owners.get(m.owner)!.name}](${abs(modelUrl(lib, m))})`).join("\n")}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
