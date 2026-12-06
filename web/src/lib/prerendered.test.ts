import { describe, expect, it } from 'vitest';
import { PRERENDERED } from './prerendered';

// Each route's +page.ts, by route id.
const options = import.meta.glob<string>('/src/routes/**/+page.ts', { query: '?raw', import: 'default', eager: true });
const built = Object.entries(options)
  .filter(([, src]) => /export const prerender = true/.test(src))
  .map(([file]) => file.replace(/^\/src\/routes/, '').replace(/\/\+page\.ts$/, '') || '/');

describe('pages built to static HTML', () => {
  it('match the list the layout uses', () => expect(new Set(built)).toEqual(PRERENDERED));
  it('include the pages search engines should find', () => {
    for (const p of ['/', '/about', '/play', '/drills', '/board', '/import']) expect(PRERENDERED.has(p), p).toBe(true);
  });
  it('leave personal pages to the app', () => {
    for (const p of ['/analyse/[id]', '/share/[token]', '/drills/[id]', '/settings', '/progress']) expect(PRERENDERED.has(p), p).toBe(false);
  });
});
