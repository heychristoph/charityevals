// /data/library.json, gzipped: the inputs of buildLibrary, for rebuilding the site's models elsewhere (see
// libraryJson in src/lib/open-data.ts). As plain JSON the file is over Cloudflare's 25 MiB limit on one
// static asset, so the build writes it gzipped and the Worker serves it at /data/library.json, as is to
// clients that accept gzip and unpacked for the rest (worker/library-file.ts).
import { gzipSync } from "node:zlib";
import type { APIRoute } from "astro";
import { libraryJson } from "../../lib/open-data";

export const GET: APIRoute = () => new Response(gzipSync(JSON.stringify(libraryJson()), { level: 9 }), { headers: { "Content-Type": "application/gzip" } });
