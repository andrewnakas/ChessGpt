<script lang="ts">
  import type { Snippet } from 'svelte';
  let { title, children }: { title: string; children: Snippet } = $props();
</script>

<article class="card">
  <p class="muted small"><a href="/guides">Guides</a></p>
  <h1>{title}</h1>
  {@render children()}
</article>

<style>
  article {
    max-width: 44rem;
    padding: 1.2rem 1.6rem;
    line-height: 1.6;
  }
  article :global(h1) {
    margin: 0.2rem 0 0.6rem;
    font-size: 1.6rem;
  }
  article :global(h2) {
    font-size: 1.15rem;
    margin: 1.5rem 0 0.3rem;
  }
  article :global(li) {
    margin: 0.3rem 0;
  }
  article :global(pre) {
    overflow-x: auto;
    font-size: 0.85rem;
  }
  article :global(table) {
    border-collapse: collapse;
    margin: 0.6rem 0;
  }
  article :global(th),
  article :global(td) {
    border: 1px solid var(--border);
    padding: 0.25rem 0.6rem;
    text-align: left;
  }
  .small {
    font-size: 0.85rem;
    margin: 0;
  }
</style>
