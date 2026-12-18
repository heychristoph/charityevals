import { defineConfig } from "astro/config";
import { fileURLToPath } from "node:url";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import { lastmodFor } from "./scripts/sitemap-lastmod.mjs";
import { proseNumbers } from "./src/lib/prose-plugin.ts";
import { browserSlim } from "./src/lib/browser-slim.ts";

// The history pages read git from the repository root, wherever the build is started from.
const repoRoot = fileURLToPath(new URL(".", import.meta.url));
const lastmod = lastmodFor(repoRoot);

export default defineConfig({
  site: "https://charityevals.org",
  // URLs have no trailing slash: /about is built as about.html, which Cloudflare serves at /about
  // directly (and redirects /about/ to it). With directories (about/index.html) every link to /about
  // took a redirect first.
  trailingSlash: "never",
  build: { format: "file" },
  integrations: [
    react(),
    {
      name: "charityevals:client-model",
      hooks: {
        "astro:config:setup": ({ addClientDirective }) =>
          addClientDirective({ name: "model", entrypoint: fileURLToPath(new URL("./src/lib/model-directive.ts", import.meta.url)) }) ||
          addClientDirective({ name: "results", entrypoint: fileURLToPath(new URL("./src/lib/results-directive.ts", import.meta.url)) }),
      },
    },
    sitemap({
      // The 404 page, the history pages (noindex: tables rebuilt from git, little to search for) and the
      // shared quiz results (noindex: one per value set, src/pages/quiz).
      filter: (page) => !/\/(404|assumptions|data)\/?$/.test(page) && !/\/history\/?$/.test(page) && !/\/quiz\//.test(page),
      serialize: (item) => {
        const date = lastmod(item.url);
        return date ? { ...item, lastmod: date } : item;
      },
    }),
  ],
  devToolbar: { enabled: false },
  // Write-ups' numbers come from the models (docs/prose-numbers.md); the browser's copy of the models is
  // slimmed (src/lib/browser-slim.ts).
  vite: { define: { __REPO_ROOT__: JSON.stringify(repoRoot) }, plugins: [proseNumbers(), browserSlim(fileURLToPath(new URL("./generated/distributions.json", import.meta.url)))] },
});
