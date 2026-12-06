<script lang="ts">
  import { jsonLd } from '$lib/seo';

  // The questions and answers shown on the page; the FAQPage markup below is built
  // from the same list, so the two can't drift apart.
  const faq: { q: string; a: string }[] = [
    {
      q: 'Is chessgpt free?',
      a: 'Yes. Game review, the bot, drills, puzzles and the analysis board are free on chessgpt.com. There is no paid plan and no advertising.'
    },
    {
      q: 'Do I need an account?',
      a: 'No. Without an account, Stockfish runs in your browser and your games are saved on your device. A free account keeps your games on every device and adds the coach, puzzles made from your mistakes and drills that learn from your games.'
    },
    {
      q: 'How do I review my Chess.com games?',
      a: "Enter your Chess.com username on the home page or the Import page. chessgpt reads your recent games from Chess.com's public data API, so you never sign in to Chess.com or share a password. You can also paste a PGN of any game."
    },
    {
      q: 'How do I review my Lichess games?',
      a: 'Enter your Lichess username, paste a Lichess game link or a PGN, or sign in with Lichess, which also imports your Lichess games.'
    },
    {
      q: 'How is accuracy calculated?',
      a: "With the same formulas Lichess uses: each move's accuracy comes from how much it lowered your winning chances, and the game score averages a volatility-weighted mean and a harmonic mean of those. Inaccuracies, mistakes and blunders use Lichess's thresholds too, so the numbers are comparable with Lichess. They are not comparable with Chess.com, which uses its own method."
    },
    {
      q: "How is it different from Chess.com's Game Review or Lichess's analysis?",
      a: 'It uses the same Stockfish evaluation, then explains the key moments at your rating, checks every move the explanation mentions, and turns your mistakes into puzzles and drills. It also has no paid tier, and the code is open source.'
    },
    {
      q: 'What rating does the bot play at?',
      a: 'You choose, from 600 to 2600. It is Stockfish held back to play like a person of that rating rather than a perfect engine that blunders on purpose. When the game ends you can send it straight to review.'
    },
    {
      q: 'Does it work on my phone?',
      a: 'Yes, in the browser on phones, tablets and computers; there is no app to install. Without an account the engine runs on your device, so deep analysis takes longer on older phones.'
    },
    {
      q: 'What engine does chessgpt use?',
      a: "Stockfish 19. It runs in your browser through WebAssembly, or on chessgpt's server when you are signed in."
    },
    {
      q: "Why are the coach's explanations checked?",
      a: 'Language models can describe moves that are illegal or simply bad. Every move the coach mentions is checked against Stockfish and the rules of chess; invented moves are corrected or removed, and each explanation shows whether it passed.'
    },
    {
      q: 'Can I use chessgpt inside ChatGPT or Claude?',
      a: 'Yes. Add https://chessgpt.com/mcp as a connector and your assistant can use Stockfish, check moves and read your game library. No API key is needed.'
    },
    {
      q: 'Is my data private?',
      a: 'Without an account your games stay in your browser. With an account they are stored on our server, never sold, never used for advertising and never used to train AI models, and you can delete everything in Settings. Google Analytics counts visits and which features are used, never your games or what you type.'
    },
    {
      q: 'Is chessgpt open source?',
      a: 'Yes, under the GNU AGPL-3.0. The code is at github.com/andrewnakas/ChessGpt, and you can run your own copy.'
    },
    {
      q: 'Can I use it during a game?',
      a: 'No. chessgpt is for games that are over. Using it during a game breaks the fair-play rules of Chess.com, Lichess and every other site, and our terms.'
    }
  ];

  const ld = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } }))
  };
</script>

<svelte:head>
  <title>FAQ · chessgpt</title>
  {@html jsonLd(ld)}
</svelte:head>

<article class="card">
  <h1>Frequently asked questions</h1>
  {#each faq as { q, a } (q)}
    <section>
      <h2>{q}</h2>
      <p>{a}</p>
    </section>
  {/each}
  <p class="more">
    More: <a href="/guides">guides</a> to reviewing your games and cutting out blunders,
    <a href="/about">how moves are judged</a> and the <a href="/privacy">privacy policy</a>.
  </p>
</article>

<style>
  article {
    max-width: 44rem;
    padding: 1.2rem 1.6rem;
    line-height: 1.6;
  }
  h1 {
    margin-top: 0;
    font-size: 1.6rem;
  }
  h2 {
    font-size: 1.05rem;
    margin: 1.3rem 0 0.2rem;
  }
  p {
    margin: 0;
  }
  .more {
    margin-top: 1.5rem;
  }
</style>
