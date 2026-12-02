// Fails when a built file is too large for Cloudflare Workers to serve as a static asset (25 MiB each):
// wrangler would refuse the whole deploy after the build. CI runs it after its build, so a pull request
// that grows a file past the limit (/data/library.json grows with every model) fails before it merges;
// the deploy runs it before wrangler. Warns from 90% of the limit, so there is time to slim a file.
// Usage: tsx scripts/asset-sizes.ts [dist]
import { readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const LIMIT = 25 * 1024 * 1024;
const WARN = 0.9 * LIMIT;
const root = process.argv[2] ?? "dist";
const mib = (n: number) => `${(n / 1024 / 1024).toFixed(1)} MiB`;

const files = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? files(join(dir, e.name)) : [join(dir, e.name)]));

let failed = false;
for (const f of files(root)) {
  const size = statSync(f).size;
  const name = relative(root, f);
  if (size > LIMIT) {
    console.log(`::error::${name} is ${mib(size)}, over Cloudflare's ${mib(LIMIT)} limit on one asset: the deploy would fail. Make the file smaller.`);
    failed = true;
  } else if (size > WARN) console.log(`::warning::${name} is ${mib(size)}, close to Cloudflare's ${mib(LIMIT)} limit on one asset.`);
}
if (failed) process.exit(1);
console.log(`asset sizes: every file in ${root} is under ${mib(LIMIT)}`);
