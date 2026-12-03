// client:results: hydrates an island that shows results (the rankings, a charity's headline) once the
// rankings at the default values are worked out. src/lib/use-results.ts starts that work, in slices
// between frames, when the island's code loads; hydrating before it finished would do it all at once,
// in one long task that freezes the page for seconds on a phone.
import type { ClientDirective } from "astro";

const results: ClientDirective = async (load) => {
  const hydrate = await load();
  await (globalThis as { __charityevalsDefaults?: Promise<void> }).__charityevalsDefaults;
  await hydrate();
};

export default results;
