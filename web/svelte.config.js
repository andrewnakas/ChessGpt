import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
export default {
  preprocess: vitePreprocess(),
  kit: {
    // Public pages are built to static HTML (see src/lib/prerendered.ts); every
    // other route is the single-page app, served from spa.html by the Rust server
    // and the Cloudflare Worker.
    adapter: adapter({ fallback: 'spa.html', strict: false })
  }
};
