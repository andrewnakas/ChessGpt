import type { Handle } from '@sveltejs/kit';

// app.html carries the home page's <title> for the single-page shell (and the
// edge Worker rewrites it per page). A page built to static HTML adds its own
// <title> after it; drop the shell's so each page has exactly one.
export const handle: Handle = ({ event, resolve }) =>
  resolve(event, {
    transformPageChunk: ({ html }) => ((html.match(/<title>/g) ?? []).length > 1 ? html.replace(/<title>[^<]*<\/title>\s*/, '') : html)
  });
