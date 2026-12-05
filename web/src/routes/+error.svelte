<script lang="ts">
  import { page } from '$app/state';

  const missing = $derived(page.status === 404);
</script>

<svelte:head><title>{missing ? 'Page not found' : 'Something went wrong'} · chessgpt</title></svelte:head>

<article class="card">
  {#if missing}
    <h1>There's no page here</h1>
    <p class="muted">
      Nothing lives at <code>{page.url.pathname}</code>. The link may be old or mistyped.
    </p>
  {:else}
    <h1>Something went wrong</h1>
    <p class="muted">{page.error?.message ?? 'An unexpected error stopped this page from loading.'}</p>
  {/if}
  <p>Where to next?</p>
  <ul>
    <li><a href="/">Review your games</a></li>
    <li><a href="/import">Import games</a> from Lichess, Chess.com or a PGN</li>
    <li><a href="/play">Play the bot</a></li>
    <li><a href="/train">Train</a> with puzzles</li>
  </ul>
</article>

<style>
  article {
    max-width: 40rem;
    padding: 1.2rem 1.6rem;
  }
  h1 {
    margin-top: 0;
    font-size: 1.5rem;
  }
  code {
    overflow-wrap: anywhere;
  }
  ul {
    margin: 0.3rem 0 0;
    padding-left: 1.2rem;
    line-height: 1.8;
  }
</style>
