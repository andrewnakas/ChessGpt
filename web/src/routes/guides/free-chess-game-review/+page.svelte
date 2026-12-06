<script lang="ts">
  import Guide from '$lib/components/Guide.svelte';
  import { articleLd, jsonLd } from '$lib/seo';

  const title = 'How to review your chess games for free';
  const description =
    'A step-by-step way to review your Lichess and Chess.com games with Stockfish for free, and what to look for so each review actually makes you better.';
</script>

<svelte:head>
  <title>How to review your chess games for free · chessgpt</title>
  {@html jsonLd(articleLd('/guides/free-chess-game-review', title, description))}
</svelte:head>

<Guide {title}>
  <p>
    Reviewing your own games is the fastest way to improve at chess. Every game you lose already tells you what to work
    on; a review just makes it say so out loud. You don't need a paid membership to do it properly. This guide shows how
    to review your Lichess and Chess.com games for free with chessgpt, and how to get the most out of each review.
  </p>

  <h2>Step 1: bring your games in</h2>
  <p>
    On the <a href="/">home page</a>, type your Lichess or Chess.com username. chessgpt fetches your recent games
    straight from the site: Chess.com's public data API or Lichess's API. You don't sign in to Chess.com or share a
    password; your games are public, so the username is enough.
  </p>
  <p>
    You can also go to <a href="/import">Import</a> and paste a PGN, a FEN or a Lichess game link. That works for any game,
    including over-the-board games you typed up and games from other sites that export PGN.
  </p>

  <h2>Step 2: let Stockfish check every move</h2>
  <p>
    Pick a game and chessgpt analyses it with Stockfish 19. Without an account the engine runs in your own browser, so
    nothing is sent anywhere; with a free account it runs on chessgpt's server. You can review the game for the side you
    played or for both sides. The review uses the rating from the game, so explanations are pitched at your level.
  </p>
  <p>Each move gets a label:</p>
  <ul>
    <li><b>Inaccuracy, mistake, blunder</b>: the move lowered your win percentage (0 to 100, from your side) by at least 5, 10 or 15 points, exactly as Lichess judges it.</li>
    <li><b>Best and excellent</b>: the engine's first choice, or a move that cost almost nothing.</li>
    <li><b>Book</b>: a known opening move.</li>
    <li><b>Missed win</b>: you had a winning position and a mistake let it slip.</li>
  </ul>
  <p>
    You also get an accuracy score for each player and an evaluation graph showing who was better as the game went on.
    The <a href="/guides/chess-accuracy-explained">accuracy guide</a> explains how those numbers are worked out.
  </p>

  <h2>Step 3: read the key moments, not every move</h2>
  <p>
    A forty-move game has eighty positions, and most of them don't matter. chessgpt picks out the key moments: the
    biggest mistakes (your own count for more), the turning point after which the loser never recovered, and the largest
    swing in each phase of the game. Signed-in players get a written explanation for each one: what happened, why, the
    better move with the engine's own line, and a short takeaway. Every move in an explanation is checked against
    Stockfish and the rules before you see it.
  </p>

  <h2>Step 4: guess before you look</h2>
  <p>
    The most useful habit in any review is to stop at each key moment and find the better move yourself before reading
    the answer. Ask the questions you should have asked at the board: what did my opponent's last move threaten? Which of
    my pieces are undefended? Is there a check, a capture or a threat I missed? A review you only read slides off; a
    review you work through sticks.
  </p>

  <h2>Step 5: look for the pattern across games</h2>
  <p>
    One game is an anecdote. Ten games show a pattern. If the same thing keeps losing you games (pieces left hanging,
    forks you walked into, a weak back rank), that is what to train. With a free account, chessgpt's
    <a href="/progress">Progress</a> page tracks what your mistakes are made of and how your error rate changes by phase of
    the game, and your mistakes become "find the better move" puzzles on <a href="/train">Train</a>.
  </p>

  <h2>Step 6: train the weakness</h2>
  <p>
    Close the loop by drilling what the reviews found. <a href="/drills">Drills</a> train one tactical idea four ways:
    spot it, find it, stop it and use it. There's also a free daily drill of five positions. If the
    <a href="/guides/how-to-stop-blundering">blundering guide</a> sounds like your games, start there.
  </p>

  <h2>A quick routine</h2>
  <ol>
    <li>After each serious game, review it while you still remember what you were thinking.</li>
    <li>Find your own mistakes first, then check them against the engine.</li>
    <li>Read the key moments and write down one takeaway.</li>
    <li>Once a week, look across your games for the mistake that keeps coming back, and drill it.</li>
  </ol>
  <p>
    Ready? <a href="/">Enter your username</a> and review your last game. It's free, and you don't need an account.
  </p>
</Guide>
