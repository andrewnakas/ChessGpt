import { describe, expect, it } from 'vitest';
import { isAppPage, PAGE_META } from '../../../deploy/cloudflare/worker.js';
import sitemap from '../../static/sitemap.xml?raw';

// Every +page.svelte under src/routes, by file name, with its source.
const sources = import.meta.glob<string>('/src/routes/**/+page.svelte', { query: '?raw', import: 'default', eager: true });
const fileOf = (path: string) => `/src/routes${path === '/' ? '' : path}/+page.svelte`;

// Each page as a URL, with its [params] filled in.
const pages = Object.keys(sources).map(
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

describe("the edge Worker's page titles match the pages' own", () => {
  it.each(Object.keys(PAGE_META))('%s', (path) => {
    const src = sources[fileOf(path)];
    expect(src, `${fileOf(path)} exists`).toBeDefined();
    const legal = src.match(/<LegalPage title="([^"]+)"/)?.[1];
    const own = src.match(/<title>([^<{]*)<\/title>/)?.[1] ?? (legal && `${legal} · chessgpt`);
    expect(PAGE_META[path].title).toBe(own);
    expect(PAGE_META[path].description.length).toBeLessThanOrEqual(160);
  });

  it('covers every page in the sitemap', () => {
    const urls = [...sitemap.matchAll(/<loc>https:\/\/chessgpt\.com([^<]*)<\/loc>/g)].map((m) => m[1] || '/');
    expect(urls.length).toBeGreaterThan(5);
    for (const url of urls) expect(PAGE_META, url).toHaveProperty([url]);
  });
});
