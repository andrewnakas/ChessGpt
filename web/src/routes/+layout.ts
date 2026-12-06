// Single-page app: pages render in the browser, except the public ones whose
// +page.ts turns on ssr and prerender (see $lib/prerendered).
export const ssr = false;
export const prerender = false;
