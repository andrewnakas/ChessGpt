<script lang="ts">
  import Guide from '$lib/components/Guide.svelte';
  import { articleLd, jsonLd } from '$lib/seo';

  const title = 'Chess accuracy explained: what the percentage means';
  const description =
    'How chess accuracy and the inaccuracy, mistake and blunder labels are calculated from Stockfish evaluations, with the exact Lichess formulas and worked examples.';
</script>

<svelte:head>
  <title>Chess accuracy explained · chessgpt</title>
  {@html jsonLd(articleLd('/guides/chess-accuracy-explained', title, description))}
</svelte:head>

<Guide {title}>
  <p>
    After a game, analysis sites show an accuracy percentage for each player and label some moves as inaccuracies,
    mistakes or blunders. These numbers look simple, but they're built in a specific way, and knowing how helps you read
    them. chessgpt uses exactly the formulas Lichess uses, so this page is also how Lichess's numbers work.
  </p>

  <h2>Step 1: from engine score to win percentage</h2>
  <p>
    Stockfish scores a position in centipawns: +100 means White is about a pawn better. But a pawn matters much more in
    a level position than when you're already a rook up. So the score is turned into a <b>win percentage</b>, the share
    of games a player in that position would be expected to win:
  </p>
  <pre class="mono">win% = 50 + 50 × (2 / (1 + e<sup>−0.00368208 × cp</sup>) − 1)</pre>
  <p>Scores are capped at ±1000 centipawns, and a forced mate counts as 1000. Some values:</p>
  <table>
    <thead><tr><th>Engine score</th><th>White's win%</th></tr></thead>
    <tbody>
      <tr><td>0.00</td><td>50%</td></tr>
      <tr><td>+0.50</td><td>55%</td></tr>
      <tr><td>+1.00</td><td>59%</td></tr>
      <tr><td>+2.00</td><td>68%</td></tr>
      <tr><td>+3.00</td><td>75%</td></tr>
      <tr><td>+5.00</td><td>86%</td></tr>
      <tr><td>+10.00</td><td>97.5%</td></tr>
    </tbody>
  </table>
  <p>
    The curve flattens out: going from +5 to +10 changes the win% far less than going from 0 to +2. That's why a move
    that drops two pawns in a won position can still be fine, while dropping half a pawn in a tense equal position is not.
  </p>

  <h2>Step 2: inaccuracies, mistakes and blunders</h2>
  <p>For each move, compare the mover's win% before and after it:</p>
  <table>
    <thead><tr><th>Win% lost by the move</th><th>Label</th></tr></thead>
    <tbody>
      <tr><td>15 points or more</td><td>Blunder</td></tr>
      <tr><td>10 points or more</td><td>Mistake</td></tr>
      <tr><td>5 points or more</td><td>Inaccuracy</td></tr>
    </tbody>
  </table>
  <p>
    Mates have their own rules. Walking into a forced mate is a blunder unless you were already lost; letting a forced mate
    of your own slip is a blunder unless you're still clearly winning. Choosing a slower mate is never penalised.
  </p>
  <p>
    chessgpt adds a few labels on top: <b>book</b> for known opening moves, <b>best</b> for the engine's first choice,
    <b>excellent</b> for moves that cost less than about one point, and <b>missed win</b> when a mistake drops you from
    winning (85% or more) to below 85%.
  </p>

  <h2>Step 3: accuracy for each move</h2>
  <p>Each move's accuracy comes from how many win% points it lost (the drop, d):</p>
  <pre class="mono">accuracy = 103.1668 × e<sup>−0.04354 × d</sup> − 3.1669 + 1</pre>
  <p>clamped to 0–100, and 100 for a move that lost nothing. Some values:</p>
  <table>
    <thead><tr><th>Win% lost</th><th>Move accuracy</th></tr></thead>
    <tbody>
      <tr><td>0</td><td>100%</td></tr>
      <tr><td>1</td><td>97%</td></tr>
      <tr><td>2</td><td>92%</td></tr>
      <tr><td>5 (inaccuracy)</td><td>81%</td></tr>
      <tr><td>10 (mistake)</td><td>65%</td></tr>
      <tr><td>15 (blunder)</td><td>52%</td></tr>
      <tr><td>30</td><td>26%</td></tr>
    </tbody>
  </table>

  <h2>Step 4: accuracy for the game</h2>
  <p>
    A plain average would let a long stretch of easy moves hide one losing blunder. So the game score is the average of
    two things: a mean weighted by how volatile the position was at each move (sharp moments count for more), and a
    harmonic mean, which is pulled down hard by a few very bad moves. One blunder therefore lowers your accuracy much more
    than several small inaccuracies.
  </p>

  <h2>Reading your numbers</h2>
  <ul>
    <li>
      <b>Accuracy depends on the game.</b> In a quiet game where nothing much happens, both players can score 90%. In a
      sharp tactical game, 75% can be a good result. Compare your accuracy across many games, not one.
    </li>
    <li>
      <b>Blunders matter more than the percentage.</b> One blunder usually decides a game below 1800. Counting blunders per
      game, and their causes, tells you more than the headline number.
    </li>
    <li>
      <b>Depth changes borderline calls.</b> A deeper search can turn a "mistake" into an "inaccuracy". chessgpt's engine
      runs at a different depth than Lichess's server, so the same game can differ on close moves.
    </li>
    <li>
      <b>Sites differ.</b> chessgpt and Lichess use the formulas on this page, so their numbers are comparable. Chess.com
      calculates its accuracy differently, so its percentages aren't on the same scale.
    </li>
  </ul>

  <p>
    The full rules, with sources, are in chessgpt's
    <a href="https://github.com/andrewnakas/ChessGpt/blob/main/docs/classification.md">classification notes</a>. To see
    them on your own games, <a href="/">review your games</a> for free, or read
    <a href="/guides/how-to-stop-blundering">how to stop blundering</a> if the blunder count is what stands out.
  </p>
</Guide>
