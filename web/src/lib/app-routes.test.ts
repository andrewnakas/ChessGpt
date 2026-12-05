import { describe, expect, it } from 'vitest';
import { isAppPage } from '../../../deploy/cloudflare/worker.js';

// Every +page.svelte under src/routes, as a URL with its [params] filled in.
const pages = Object.keys(import.meta.glob('/src/routes/**/+page.svelte')).map(
  (file) =>
    file
      .replace(/^\/src\/routes/, '')
      .replace(/\/\+page\.svelte$/, '')
      .replace(/\[[^\]]+\]/g, 'x') || '/'
);

describe('the edge Worker answers 404 only for paths the app has no page for', () => {
  it('finds the pages', () => expect(pages.length).toBeGreaterThan(10));
  it.each(pages)('%s is a page', (path) => expect(isAppPage(path)).toBe(true));
  it.each(['/play/', '/analyse/abc123', '/share/t0k3n/'])('%s is a page', (path) => expect(isAppPage(path)).toBe(true));
  it.each(['/nope', '/analyse', '/analyse/a/b', '/settings/x', '/wp-login.php', '/index.php'])('%s is not', (path) =>
    expect(isAppPage(path)).toBe(false)
  );
});
