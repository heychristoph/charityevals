/// <reference types="node" />
import { gzipSync } from "node:zlib";
import { describe, expect, it } from "vitest";
import { acceptsGzip, libraryFile } from "./library-file";

const body = JSON.stringify({ models: [{ id: "x" }] });
const assets = {
  fetch: async (r: Request) =>
    new URL(r.url).pathname === "/data/library.json.gz"
      ? new Response(gzipSync(body), { headers: { "Content-Type": "application/gzip", "Access-Control-Allow-Origin": "*" } })
      : new Response("not found", { status: 404 }),
};

describe("/data/library.json", () => {
  it("sends the gzipped file as is to clients that accept gzip", async () => {
    const r = await libraryFile(new Request("https://charityevals.org/data/library.json", { headers: { "Accept-Encoding": "gzip, br" } }), assets);
    expect(r.headers.get("Content-Encoding")).toBe("gzip");
    expect(r.headers.get("Content-Type")).toContain("application/json");
    expect(r.headers.get("Access-Control-Allow-Origin")).toBe("*");
  });

  it("unpacks it for the rest", async () => {
    const r = await libraryFile(new Request("https://charityevals.org/data/library.json"), assets);
    expect(r.headers.get("Content-Encoding")).toBeNull();
    expect(await r.text()).toBe(body);
  });

  it("answers HEAD with the JSON's headers", async () => {
    const r = await libraryFile(new Request("https://charityevals.org/data/library.json", { method: "HEAD" }), assets);
    expect(r.headers.get("Content-Type")).toContain("application/json");
  });

  it("refuses gzip only where the client does", async () => {
    for (const h of ["gzip", "gzip, deflate, br", "br;q=1.0, gzip;q=0.8", "*", "x-gzip"]) expect(acceptsGzip(h), h).toBe(true);
    for (const h of ["", "identity", "gzip;q=0", "gzip; q=0.000, identity;q=1", "*;q=0", "br, *;q=0", "*, gzip;q=0"]) expect(acceptsGzip(h), h).toBe(false);
    const r = await libraryFile(new Request("https://charityevals.org/data/library.json", { headers: { "Accept-Encoding": "gzip;q=0, identity;q=1" } }), assets);
    expect(r.headers.get("Content-Encoding")).toBeNull();
    expect(await r.text()).toBe(body);
  });
});
