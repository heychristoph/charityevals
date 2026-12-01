// The subset of `rsync -a` that evaluation/make-sandbox.sh uses, for machines without rsync (cloud runners,
// whose package mirrors can be unreachable): node evaluation/copy-tree.mjs [--include P | --exclude P]… SRC/ DEST/
// Rules as rsync reads them, the first that matches wins: a pattern starting with "/" is anchored at SRC, one
// with another "/" matches the end of the path, one without matches the name at any depth; "*" stays within
// a path segment. Symlinks are copied as links.
import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const rules = [];
const paths = [];
for (let i = 0; i < args.length; i++) {
  if (args[i] === "-a") continue;
  if (args[i] === "--include" || args[i] === "--exclude") rules.push({ keep: args[i] === "--include", ...pattern(args[++i]) });
  else paths.push(args[i]);
}
if (paths.length !== 2) throw new Error("usage: copy-tree.mjs [--include P | --exclude P]… SRC/ DEST/");
const [src, dest] = paths.map((p) => path.resolve(p));

function pattern(p) {
  const anchored = p.startsWith("/");
  const body = p.replace(/^\//, "").replace(/\/$/, "");
  const re = body.split("*").map((s) => s.replace(/[.+?^${}()|[\]\\]/g, "\\$&")).join("[^/]*");
  return { test: anchored ? new RegExp(`^${re}$`) : body.includes("/") ? new RegExp(`(^|/)${re}$`) : new RegExp(`(^|/)${re}$`) };
}
const excluded = (rel) => {
  for (const r of rules) if (r.test.test(rel)) return !r.keep;
  return false;
};

function copy(rel) {
  const from = path.join(src, rel);
  const to = path.join(dest, rel);
  const st = fs.lstatSync(from);
  if (st.isSymbolicLink()) {
    fs.rmSync(to, { force: true });
    fs.symlinkSync(fs.readlinkSync(from), to);
  } else if (st.isDirectory()) {
    fs.mkdirSync(to, { recursive: true });
    for (const f of fs.readdirSync(from)) {
      const r = rel ? `${rel}/${f}` : f;
      if (!excluded(r)) copy(r);
    }
  } else {
    fs.copyFileSync(from, to);
    fs.chmodSync(to, st.mode);
  }
}
copy("");
