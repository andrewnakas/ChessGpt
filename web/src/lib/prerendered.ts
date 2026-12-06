/**
 * Routes built to static HTML at build time (each has a +page.ts with
 * `prerender = true`), so search engines and AI crawlers, which mostly don't run
 * JavaScript, read the page itself. Every other route is the single-page app's
 * shell (spa.html) and renders in the browser. web/src/lib/prerendered.test.ts
 * keeps this list and the +page.ts files in step.
 */
export const PRERENDERED = new Set([
  '/',
  '/about',
  '/board',
  '/connect',
  '/drills',
  '/faq',
  '/guides',
  '/guides/chess-accuracy-explained',
  '/guides/free-chess-game-review',
  '/guides/how-to-stop-blundering',
  '/import',
  '/login',
  '/play',
  '/privacy',
  '/terms',
  '/train'
]);
