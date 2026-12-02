// /data/library.json (src/lib/open-data.ts libraryJson): as plain JSON it is over Cloudflare's 25 MiB
// limit on one static asset, so the build writes it gzipped, /data/library.json.gz
// (src/pages/data/library.json.gz.ts), and this serves it at its old address: the gzipped bytes as is,
// marked Content-Encoding: gzip, to clients that accept gzip, and unpacked for the rest.

export const LIBRARY_PATH = "/data/library.json";
const GZIPPED = "/data/library.json.gz";

/** Whether an Accept-Encoding header allows gzip: named with a quality above 0, or not named while `*`
 * is (so `gzip;q=0` refuses it, whatever else the header says). */
export function acceptsGzip(header: string): boolean {
  const q: Record<string, number> = {};
  for (const part of header.split(",")) {
    const [name, ...params] = part.trim().toLowerCase().split(";");
    if (!name) continue;
    const quality = params.map((p) => p.trim()).find((p) => p.startsWith("q="));
    q[name.trim()] = quality ? Number(quality.slice(2)) || 0 : 1;
  }
  return "gzip" in q ? q.gzip > 0 : "x-gzip" in q ? q["x-gzip"] > 0 : (q["*"] ?? 0) > 0;
}

export async function libraryFile(request: Request, assets: { fetch: (r: Request) => Promise<Response> }): Promise<Response> {
  const res = await assets.fetch(new Request(new URL(GZIPPED, request.url), { method: request.method }));
  if (!res.ok) return res;
  // The asset's own headers (/data/* in public/_headers: CORS), as JSON rather than a .gz download.
  const headers = new Headers(res.headers);
  headers.set("Content-Type", "application/json; charset=utf-8");
  headers.append("Vary", "Accept-Encoding");
  // Cloudflare replaces a request's Accept-Encoding before the Worker sees it and keeps the client's own in
  // cf.clientAcceptEncoding: that one says whether the client can unpack gzip.
  const accepts = (request as { cf?: { clientAcceptEncoding?: string } }).cf?.clientAcceptEncoding ?? request.headers.get("Accept-Encoding") ?? "";
  if (acceptsGzip(accepts)) {
    headers.set("Content-Encoding", "gzip");
    // `encodeBody: "manual"`: the body is already gzipped, so the runtime sends it as is.
    return new Response(res.body, { status: res.status, headers, encodeBody: "manual" } as ResponseInit);
  }
  headers.delete("Content-Length");
  headers.delete("Content-Encoding");
  return new Response(res.body?.pipeThrough(new DecompressionStream("gzip")) ?? null, { status: res.status, headers });
}
