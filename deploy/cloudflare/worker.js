// chessgpt at the edge. The web app is served from Cloudflare directly, so it
// is up even when the server isn't; server paths are proxied to the origin
// server through a Cloudflare Tunnel. When the origin is down the app falls
// back to browser mode (Stockfish in the visitor's browser).

const PROXIED = ['/api/', '/mcp', '/oauth/', '/.well-known/', '/auth/'];
// Cloudflare's own "origin unreachable" statuses; chessgpt itself never sends these.
const ORIGIN_DOWN = new Set([502, 504, 520, 521, 522, 523, 524, 530]);

// Every page of the web app. web/src/lib/app-routes.test.ts checks this list
// against web/src/routes, so a new page can't be left out.
const APP_PAGE =
  /^\/(?:|about|board|connect|drills|faq|guides|import|login|play|privacy|progress|settings|terms|train|guides\/(?:free-chess-game-review|how-to-stop-blundering|chess-accuracy-explained)|(?:analyse|drills|share)\/[^/]+)\/?$/;

/** @param {string} path */
export function isAppPage(path) {
  return APP_PAGE.test(path);
}

const SITE = 'https://chessgpt.com';

// What search engines, AI crawlers and link previews see for each page. They
// read the HTML without running the app, so without this every page carried the
// home page's title and description. Titles match each page's own <title>
// (web/src/lib/app-routes.test.ts checks).
/** @type {Record<string, { title: string, description: string }>} */
export const PAGE_META = {
  '/': {
    title: 'chessgpt: free chess coach that reviews your games',
    description:
      'Free chess coach: import your Lichess or Chess.com games, get every move reviewed by Stockfish and explained at your level, then train on your own mistakes.'
  },
  '/import': {
    title: 'Import games · chessgpt',
    description:
      'Import your recent games from Lichess or Chess.com by username, or paste a PGN, a FEN or a Lichess game link, and get every move reviewed by Stockfish.'
  },
  '/play': {
    title: 'Play · chessgpt',
    description:
      'Play a chess bot rated 600 to 2600: Stockfish held back to play like a person of that rating. Afterwards the game is reviewed and your mistakes become puzzles.'
  },
  '/train': {
    title: 'Train · chessgpt',
    description:
      'Chess puzzles made from the mistakes in your own games, plus Lichess puzzles picked for the mistake you make most often.'
  },
  '/drills': {
    title: 'Drills · chessgpt',
    description:
      'One chess idea trained four ways: spot it, find it, stop it and use it. Plus a free daily drill of five positions, each checked by Stockfish.'
  },
  '/board': {
    title: 'Analysis board · chessgpt',
    description: 'A free chess analysis board with Stockfish running in your browser. Set up a position from a FEN and explore any line.'
  },
  '/progress': {
    title: 'Progress · chessgpt',
    description: 'Your performance rating, strength from move quality and recurring mistakes, from the chess games you have analysed.'
  },
  '/connect': {
    title: 'Claude & ChatGPT · chessgpt',
    description:
      'Add chessgpt to Claude or ChatGPT as a connector: your assistant gets Stockfish, move checking and your game library. No API key needed.'
  },
  '/about': {
    title: 'About · chessgpt',
    description:
      'chessgpt is an open-source chess coach: Stockfish analyses your games and a language model explains the key moments, with every move it mentions checked.'
  },
  '/faq': {
    title: 'FAQ · chessgpt',
    description:
      'Answers about chessgpt: is it free, do you need an account, how accuracy is calculated, reviewing Chess.com and Lichess games, and privacy.'
  },
  '/guides': {
    title: 'Chess improvement guides · chessgpt',
    description: 'Practical guides to getting better at chess from your own games: free game review, cutting out blunders and what accuracy means.'
  },
  '/guides/free-chess-game-review': {
    title: 'How to review your chess games for free · chessgpt',
    description:
      'A step-by-step way to review your Lichess and Chess.com games with Stockfish for free, and what to look for so each review makes you better.'
  },
  '/guides/how-to-stop-blundering': {
    title: 'How to stop blundering in chess · chessgpt',
    description:
      'The four patterns behind most chess blunders below 1800, and a ten-second check before every move that catches most of them.'
  },
  '/guides/chess-accuracy-explained': {
    title: 'Chess accuracy explained · chessgpt',
    description:
      'How chess accuracy and inaccuracy, mistake and blunder labels are calculated from Stockfish, with the exact Lichess formulas and examples.'
  },
  '/privacy': { title: 'Privacy policy · chessgpt', description: 'What chessgpt collects, why, who else is involved, and how to delete it.' },
  '/terms': { title: 'Terms of service · chessgpt', description: 'The terms of service for chessgpt.com.' },
  '/login': { title: 'Sign in · chessgpt', description: 'Sign in to chessgpt, or create a free account to keep your games on every device.' },
  '/settings': { title: 'Settings · chessgpt', description: 'chessgpt settings.' }
};

/** Shared game links are the pages people post in chats, so they get a preview of their own. */
const SHARED_GAME = {
  title: 'Shared game · chessgpt',
  description: 'A chess game reviewed move by move by Stockfish on chessgpt, the free chess coach.'
};

/**
 * The Workers runtime's HTMLRewriter, typed just enough for svelte-check.
 * @typedef {{ setInnerContent(content: string): void, setAttribute(name: string, value: string): void, append(content: string, options?: { html: boolean }): void }} RewriterElement
 * @typedef {{ element(e: RewriterElement): void }} RewriterHandlers
 * @typedef {{ on(selector: string, handlers: RewriterHandlers): Rewriter, transform(res: Response): Response }} Rewriter
 */
/** @returns {Rewriter} */
const rewriter = () => new (/** @type {any} */ (globalThis).HTMLRewriter)();

/**
 * The page's own title, description and canonical URL, written into the app's HTML.
 * @param {Response} res
 * @param {string} path
 */
function withPageMeta(res, path) {
  const page = path.replace(/\/+$/, '') || '/';
  const meta = PAGE_META[page] ?? (page.startsWith('/share/') ? SHARED_GAME : null);
  if (!meta) return res;
  // Only fixed pages get a canonical URL: game and share links are personal (robots.txt keeps them out of search).
  const canonical = PAGE_META[page] ? SITE + page : null;
  /** @param {string} content @returns {RewriterHandlers} */
  const set = (content) => ({ element: (e) => e.setAttribute('content', content) });
  let rw = rewriter()
    .on('title', { element: (e) => e.setInnerContent(meta.title) })
    .on('meta[name="description"]', set(meta.description))
    .on('meta[property="og:title"]', set(meta.title))
    .on('meta[property="og:description"]', set(meta.description));
  if (canonical) {
    rw = rw.on('head', {
      element: (e) => e.append(`<link rel="canonical" href="${canonical}" /><meta property="og:url" content="${canonical}" />`, { html: true })
    });
  }
  return rw.transform(res);
}

/** @param {string} path */
function proxied(path) {
  return PROXIED.some((p) => path === p.replace(/\/$/, '') || path.startsWith(p));
}

/** @param {URL} url */
function offline(url) {
  const msg = 'The chessgpt server is offline right now. Analysis still works in your browser.';
  if (url.pathname.startsWith('/api/') || url.pathname === '/mcp' || url.pathname.startsWith('/.well-known/')) {
    return new Response(JSON.stringify({ error: msg, offline: true }), {
      status: 503,
      headers: { 'content-type': 'application/json', 'retry-after': '60', 'cache-control': 'no-store' }
    });
  }
  const html = `<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1">
<title>chessgpt</title><body style="font-family:system-ui;max-width:32rem;margin:15vh auto;padding:0 1rem">
<h1>chessgpt is catching its breath</h1><p>${msg}</p><p><a href="/">Open chessgpt</a></p></body>`;
  return new Response(html, { status: 503, headers: { 'content-type': 'text/html; charset=utf-8', 'retry-after': '60' } });
}

export default {
  /**
   * @param {Request} request
   * @param {{ ASSETS: { fetch: typeof fetch }, ORIGIN: string }} env
   */
  async fetch(request, env) {
    const url = new URL(request.url);
    if (!proxied(url.pathname)) {
      // One address per page: www.chessgpt.com pages move to chessgpt.com.
      if (url.hostname.startsWith('www.') && (request.method === 'GET' || request.method === 'HEAD')) {
        url.hostname = url.hostname.slice(4);
        url.protocol = 'https:';
        return Response.redirect(url.toString(), 301);
      }
      let res = await env.ASSETS.fetch(request);
      // Public pages are static HTML files (/about is about.html). Any other path
      // gets the single-page app's shell, spa.html (served at /spa): for the app's
      // own routes (/analyse/…) that is the page; for anything else the app shows
      // its "no page here" screen, with a 404 status so search engines don't index
      // made-up URLs.
      if (res.status === 404) res = await env.ASSETS.fetch(new Request(new URL('/spa', url), request));
      const html = (res.headers.get('content-type') || '').startsWith('text/html');
      if (res.status === 200 && html && !isAppPage(url.pathname)) {
        return new Response(res.body, { status: 404, headers: res.headers });
      }
      return res.status === 200 && html ? withPageMeta(res, url.pathname) : res;
    }

    const target = new URL(url.pathname + url.search, env.ORIGIN);
    const headers = new Headers(request.headers);
    headers.set('x-forwarded-host', url.host);
    headers.set('x-forwarded-proto', 'https');
    try {
      const res = await fetch(target, {
        method: request.method,
        headers,
        body: request.method === 'GET' || request.method === 'HEAD' ? undefined : request.body,
        redirect: 'manual'
      });
      if (ORIGIN_DOWN.has(res.status)) return offline(url);
      return res;
    } catch {
      return offline(url);
    }
  }
};
