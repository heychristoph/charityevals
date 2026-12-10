import { configDefaults, defineConfig } from "vitest/config";

// Agent worktrees under .claude/ are separate checkouts, and sources/ holds other projects' code we
// keep for reference; neither's tests are this checkout's. Whole-library tests take seconds, more when several
// checkouts test at once: four minutes before a test counts as hung.
export default defineConfig({
  plugins: [
    {
      // Vitest keeps transformed modules on disk between runs (node_modules/.vitest-cache), keyed by the file's
      // own text. It skips files that call `import.meta.glob(`, whose output depends on which files exist, but
      // not a typed call (`import.meta.glob<T>(`, as src/lib/data.ts makes): those kept the file list of their
      // first run, so a charity or model added later was unknown to the tests (December 2026). Never cache them.
      name: "no-fs-cache-for-globs",
      configureVitest({ defineCacheKeyGenerator }) {
        defineCacheKeyGenerator(({ sourceCode }) => (/import\.meta\.glob\b/.test(sourceCode) ? false : undefined));
      },
    },
  ],
  test: { exclude: [...configDefaults.exclude, ".claude/**", "sources/**"], testTimeout: 240_000 },
});
