import { describe, expect, it } from 'vitest';
import appHtml from '../app.html?raw';

const keyFiles = import.meta.glob<string>('/static/*.txt', { query: '?raw', import: 'default', eager: true });

describe('structured data', () => {
  it('is valid JSON-LD describing the app', () => {
    const json = appHtml.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1];
    expect(json).toBeDefined();
    const data = JSON.parse(json!);
    const types = data['@graph'].map((n: { '@type': string }) => n['@type']);
    expect(types).toContain('WebApplication');
    expect(types).toContain('WebSite');
  });
});

describe('IndexNow', () => {
  it('has exactly one key file, named after the key it holds', () => {
    const keys = Object.entries(keyFiles).filter(([path]) => /\/[0-9a-f]{32}\.txt$/.test(path));
    expect(keys).toHaveLength(1);
    const [path, body] = keys[0];
    expect(path).toBe(`/static/${body.trim()}.txt`);
  });
});

describe('page JSON-LD', () => {
  it('parses back and cannot close its script tag early', async () => {
    const { jsonLd } = await import('./seo');
    const tag = jsonLd({ name: 'a </script><b>' });
    const body = tag.replace(/^<script type="application\/ld\+json">/, '').replace(/<\/script>$/, '');
    expect(body).not.toContain('</');
    expect(JSON.parse(body).name).toBe('a </script><b>');
  });

  const guides = import.meta.glob<string>('/src/routes/guides/*/+page.svelte', { query: '?raw', import: 'default', eager: true });
  it('finds the guides', () => expect(Object.keys(guides).length).toBeGreaterThanOrEqual(3));
  it.each(Object.entries(guides))('%s has Article markup for its own URL and an h1', (file, src) => {
    const path = file.replace(/^\/src\/routes/, '').replace(/\/\+page\.svelte$/, '');
    expect(src).toContain(`articleLd('${path}'`);
    expect(src).toMatch(/<Guide \{title\}>/);
  });
});
