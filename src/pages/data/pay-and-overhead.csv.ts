// /data/pay-and-overhead.csv: the table of /data/pay-and-overhead, one row per charity (src/lib/pay-data.ts).
import type { APIRoute } from "astro";
import { payCsv } from "../../lib/pay-data";

export const GET: APIRoute = () => new Response(payCsv(), { headers: { "Content-Type": "text/csv; charset=utf-8" } });
