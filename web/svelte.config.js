import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
export default {
  preprocess: vitePreprocess(),
  kit: {
    // Public pages are built to static HTML (see src/lib/prerendered.ts); every
    // other route is the single-page app, served from spa.html by the Rust server
    // and the Cloudflare Worker.
    adapter: adapter({ fallback: 'spa.html', strict: false }),
    // Absolute /_app/ paths, like the shell's, so /about/ (trailing slash) loads too.
    paths: { relative: false },
    prerender: {
      // Links into the Rust server (sign-in with Lichess, the API) aren't pages
      // of this build; anything else that fails to render is a real error.
      handleHttpError: ({ path, message }) => {
        if (/^\/(api|auth|oauth|mcp|\.well-known)(\/|$)/.test(path)) return;
        throw new Error(message);
      }
    }
  }
};
