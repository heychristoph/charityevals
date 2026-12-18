// The site is static: Cloudflare serves dist/ directly. This Worker only runs for /api/*, /mcp, /card/* and
// /data/library.json (see run_worker_first in wrangler.jsonc; that file is served from its gzipped copy,
// worker/library-file.ts) and otherwise handles three things: the MCP server for AI assistants
// (worker/mcp/, answering from the build's /data/mcp-*.json files); the "suggest a charity" form, sent
// through Email Routing, which only delivers to the account's verified destination addresses (the
// secret SUGGEST_TO, the inbox hello@charityevals.org forwards to); and visitor analytics events,
// written to Workers Analytics Engine (worker/events.ts, docs/analytics.md). It also passes the charity
// cards (/card/*) through, to count how often other sites show them (cardView).

import { country } from "./country";
import { embedView, toDataPoint } from "./events";
import { LIBRARY_PATH, libraryFile } from "./library-file";
import { DAILY_CUSTOM } from "./mcp/budget";
import { cached, cachedLoader, LoadError, type LibraryInput } from "./mcp/library";
import { handleMcp, type RateLimiter } from "./mcp/server";
import type { Context } from "./mcp/tools";
import type { Json } from "./mcp/items";
import type { Precomputed } from "./mcp/catalogue";
import type { McpBudget } from "./budget-do";

export { McpBudget } from "./budget-do";

const CONTACT = "hello@charityevals.org";
const FROM = { email: "forms@charityevals.org", name: "charityevals suggestions" };
const MAX_BODY = 20_000;
const MIN_FILL_MS = 3_000; // bots post instantly; people take longer than this to fill the form in

type Fields = { charity: string; website: string; why: string; email: string };

function validate(form: FormData): { fields?: Fields; error?: string; spam?: boolean } {
  const get = (k: string) => String(form.get(k) ?? "").trim();
  // Honeypot: a field people never see. Anything in it is a bot.
  if (get("company_url")) return { spam: true };
  // The page script stamps when the form was opened; without JavaScript there's no stamp, and the
  // honeypot alone has to do. A stamp that says the form was filled in instantly is a bot.
  const started = Number(get("started"));
  if (started && Date.now() - started < MIN_FILL_MS) return { spam: true };
  const fields = { charity: get("charity"), website: get("website"), why: get("why"), email: get("email") };
  if (fields.charity.length < 2 || fields.charity.length > 200) return { error: "Please give the charity's name." };
  if (fields.website && (!/^https?:\/\/\S+\.\S+/i.test(fields.website) || fields.website.length > 300))
    return { error: "The website should be a full address, starting with https://." };
  if (fields.why.length > 4000) return { error: "Please keep the note under 4,000 characters." };
  if (fields.email && (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email) || fields.email.length > 200))
    return { error: "That email address doesn't look right." };
  return { fields };
}

const escape = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

async function suggest(request: Request, env: Env): Promise<Response> {
  const wantsJson = (request.headers.get("Accept") ?? "").includes("application/json");
  const reply = (status: number, body: { ok: boolean; error?: string }) =>
    wantsJson
      ? Response.json(body, { status })
      : Response.redirect(new URL(body.ok ? "/suggest?sent=1" : `/suggest?error=${encodeURIComponent(body.error ?? "")}`, request.url).toString(), 303);

  if (request.method !== "POST") return new Response("Method not allowed", { status: 405, headers: { Allow: "POST" } });
  if (Number(request.headers.get("Content-Length") ?? 0) > MAX_BODY) return reply(413, { ok: false, error: "That's too long to send." });

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return reply(400, { ok: false, error: "The form didn't come through. Please try again." });
  }
  const { fields, error, spam } = validate(form);
  // Bots get the same answer as people, so they learn nothing from it.
  if (spam) return reply(200, { ok: true });
  if (!fields) return reply(400, { ok: false, error });

  const lines = [
    `Charity: ${fields.charity}`,
    `Website: ${fields.website || "(not given)"}`,
    `From: ${fields.email || "(no email given)"}`,
    "",
    fields.why || "(no note)",
  ];
  if (!env.SUGGEST_TO) {
    console.error("SUGGEST_TO is not set: run `wrangler secret put SUGGEST_TO`");
    return reply(503, { ok: false, error: `The form isn't set up yet. Please email ${CONTACT} instead.` });
  }
  try {
    await env.SUGGESTIONS.send({
      to: env.SUGGEST_TO,
      from: FROM,
      subject: `Charity suggestion: ${fields.charity.slice(0, 120)}`,
      text: lines.join("\n"),
      html: `<p>${lines.map(escape).join("<br>")}</p>`,
      ...(fields.email ? { replyTo: fields.email } : {}),
    });
  } catch (e) {
    console.error("suggestion email failed", (e as { code?: string }).code, (e as Error).message);
    return reply(502, { ok: false, error: `It didn't send. Please email ${CONTACT} instead.` });
  }
  return reply(200, { ok: true });
}

const MAX_EVENT_BODY = 2_000;
const BOT = /bot|crawl|spider|slurp|headless|lighthouse|preview|monitor/i;

/**
 * POST /api/event: one analytics event from src/lib/analytics.ts. Always answers 204 with no body, so
 * the page learns nothing and never waits. The request's IP address and user agent are not recorded;
 * the user agent is only read to drop crawlers.
 */
async function event(request: Request, env: Env): Promise<Response> {
  const done = new Response(null, { status: 204, headers: { "Cache-Control": "no-store" } });
  if (request.method !== "POST") return new Response("Method not allowed", { status: 405, headers: { Allow: "POST" } });
  // Same-site only: browsers mark cross-site requests, and nobody else's page should write here.
  const site = request.headers.get("Sec-Fetch-Site");
  if (site && site !== "same-origin") return done;
  if (BOT.test(request.headers.get("User-Agent") ?? "")) return done;
  const text = await request.text();
  if (text.length > MAX_EVENT_BODY) return done;
  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    return done;
  }
  const point = toDataPoint(body, (request.cf as { country?: string } | undefined)?.country);
  // Not awaited: the runtime writes it in the background.
  if (point) env.EVENTS?.writeDataPoint(point);
  return done;
}

/**
 * GET /card/<id>.png or .svg: the card, as built, and one count if another site's page showed it (its host
 * name only, worker/events.ts embedView). The site is static, so this is the one way to know a card is
 * seen on a site whose visitors never follow its link. Not counted for crawlers, or when the browser asks
 * not to be tracked (Global Privacy Control, Do Not Track), as on our own pages.
 */
async function cardView(request: Request, env: Env): Promise<Response> {
  const res = await env.ASSETS.fetch(request);
  const h = request.headers;
  if (request.method === "GET" && res.ok && !BOT.test(h.get("User-Agent") ?? "") && h.get("Sec-GPC") !== "1" && h.get("DNT") !== "1") {
    const url = new URL(request.url);
    const point = embedView(url.pathname, h.get("Referer"), url.hostname);
    if (point) env.EVENTS?.writeDataPoint(point);
  }
  return res;
}

type McpEnv = Env & { MCP_LIMITER?: RateLimiter; MCP_BUDGET?: DurableObjectNamespace<McpBudget> };

/** A file the build wrote under /data/, as JSON; undefined where there is none. */
async function asset<T>(env: Env, origin: string, path: string): Promise<T | undefined> {
  const res = await env.ASSETS.fetch(new Request(new URL(path, origin)));
  if (!res.ok || !(res.headers.get("Content-Type") ?? "").includes("json")) return undefined;
  return res.json<T>();
}

// What the MCP server answers from, each read once per isolate (worker/mcp/tools.ts): the build's
// catalogue and precomputed figures, and the library for custom values.
let mcp: Omit<Context, "budget"> | undefined;
function mcpContext(env: McpEnv, origin: string): Context {
  mcp ??= {
    results: cached(async () => {
      const r = await asset<Precomputed>(env, origin, "/data/mcp-results.json");
      if (!r) throw new LoadError("/data/mcp-results.json is missing");
      return r;
    }),
    library: cachedLoader(async () => {
      const r = await asset<LibraryInput>(env, origin, "/data/mcp-library.json");
      if (!r) throw new LoadError("/data/mcp-library.json is missing");
      return r;
    }),
    answer: (id) => asset<Json>(env, origin, `/data/mcp/${id}.json`),
  };
  const ns = env.MCP_BUDGET;
  return { ...mcp, ...(ns ? { budget: { take: () => ns.get(ns.idFromName("global")).take(DAILY_CUSTOM) } } : {}) };
}

export default {
  async fetch(request, env): Promise<Response> {
    const { pathname } = new URL(request.url);
    if (pathname === "/mcp" || pathname === "/mcp/") return handleMcp(request, mcpContext(env, new URL(request.url).origin), (env as McpEnv).MCP_LIMITER);
    if (pathname === "/api/suggest") return suggest(request, env);
    if (pathname === "/api/event") return event(request, env);
    if (pathname === "/api/country") return country(request);
    if (pathname === LIBRARY_PATH) return libraryFile(request, env.ASSETS);
    if (pathname.startsWith("/card/")) return cardView(request, env);
    return env.ASSETS.fetch(request);
  },
} satisfies ExportedHandler<Env>;
