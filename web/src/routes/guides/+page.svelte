<script lang="ts">
  const guides = [
    {
      href: '/guides/free-chess-game-review',
      title: 'How to review your chess games for free',
      blurb: 'Bring in your Lichess or Chess.com games, let Stockfish check every move, and turn what you find into training.'
    },
    {
      href: '/guides/how-to-stop-blundering',
      title: 'How to stop blundering in chess',
      blurb: 'The four patterns behind most blunders and a ten-second check before every move that catches them.'
    },
    {
      href: '/guides/chess-accuracy-explained',
      title: 'Chess accuracy explained',
      blurb: 'How accuracy and the inaccuracy, mistake and blunder labels are worked out, with the formulas and examples.'
    }
  ];
</script>

<svelte:head><title>Chess improvement guides · chessgpt</title></svelte:head>

<article class="card">
  <h1>Chess improvement guides</h1>
  <p class="muted">Short, practical guides to getting better from your own games.</p>
  <ul>
    {#each guides as g (g.href)}
      <li>
        <a href={g.href}>{g.title}</a>
        <p>{g.blurb}</p>
      </li>
    {/each}
  </ul>
  <p>Questions about chessgpt itself? See the <a href="/faq">FAQ</a>.</p>
</article>

<style>
  article {
    max-width: 44rem;
    padding: 1.2rem 1.6rem;
    line-height: 1.55;
  }
  h1 {
    margin-top: 0;
    font-size: 1.6rem;
  }
  ul {
    list-style: none;
    padding: 0;
  }
  li {
    margin: 1rem 0;
  }
  li a {
    font-size: 1.1rem;
    font-weight: 600;
  }
  li p {
    margin: 0.2rem 0 0;
  }
</style>
