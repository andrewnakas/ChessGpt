<script lang="ts">
  import Guide from '$lib/components/Guide.svelte';
  import { articleLd, jsonLd } from '$lib/seo';

  const title = 'How to stop blundering in chess';
  const description =
    'Why most chess games below 1800 are lost to blunders, the four patterns behind them, and a ten-second check before every move that catches most of them.';
</script>

<svelte:head>
  <title>How to stop blundering in chess · chessgpt</title>
  {@html jsonLd(articleLd('/guides/how-to-stop-blundering', title, description))}
</svelte:head>

<Guide {title}>
  <p>
    Below master level, most games aren't won by deep plans. They're lost by blunders: one move that throws away a
    piece, walks into a fork or allows mate. Cut those out and you win games you would have lost, without learning a
    single new opening. Here is what a blunder is, the handful of patterns behind most of them, and a habit that catches
    them before you let go of the piece.
  </p>

  <h2>What counts as a blunder</h2>
  <p>
    chessgpt, like Lichess, calls a move a blunder when it lowers your win percentage by 15 points or more, for example
    from a balanced 50% to 35%, or from a winning 80% to an equal 65%. Mistakes cost 10 points and inaccuracies 5. Allowing
    a forced mate is almost always a blunder. These thresholds come from the evaluation, not from a judgement about how
    hard the move was, so a blunder can be a subtle one. Most, though, are simple.
  </p>

  <h2>The four patterns behind most blunders</h2>
  <ul>
    <li>
      <b>Hanging pieces.</b> A piece that is attacked and not defended, or attacked more times than it is defended. This is
      the most common blunder at every level below 1500: you move a defender away, or move a piece to a square it can
      simply be taken on.
    </li>
    <li>
      <b>Forks.</b> One piece attacks two things at once and you can only save one. Knights fork most often, but queens and
      pawns fork too. Watch squares where an enemy knight could land with check.
    </li>
    <li>
      <b>Pins and skewers.</b> A piece can't move (or loses something when it does) because a more valuable piece stands
      behind it on the same line. Pieces lined up on a file, rank or diagonal with your king or queen are an invitation.
    </li>
    <li>
      <b>Back-rank and king weaknesses.</b> A king boxed in by its own pawns can be mated by one rook or queen on the back
      rank. Many "where did that come from?" losses are this.
    </li>
  </ul>
  <p>
    Discovered attacks, trapped pieces and overloaded defenders round out the list, but if you remove the four above you
    remove most of the points you give away.
  </p>

  <h2>The ten-second check before every move</h2>
  <p>Before you play a move, run through this. It takes ten seconds once it's a habit.</p>
  <ol>
    <li><b>What does my opponent's last move do?</b> What does it attack, and what did it stop defending?</li>
    <li><b>Checks, captures, threats.</b> List the checks, captures and threats your opponent would have after your move, not just before it.</li>
    <li><b>What does my move leave behind?</b> Which piece was it defending, and is that piece now loose?</li>
    <li><b>Is the destination square safe?</b> Count attackers and defenders on it.</li>
  </ol>
  <p>
    If you have time on the clock, do this every move. If you're short of time, do it at least on captures, checks, and
    any move that changes the pawn structure around your king.
  </p>

  <h2>Find out which blunder is yours</h2>
  <p>
    Everyone has a favourite way to lose material. Review your last ten games and count: is it pieces left hanging?
    Forks you didn't see coming? Back-rank mates? chessgpt does the counting for you. <a href="/">Review your games</a>
    and each mistake is tagged with the idea behind it. With a free account, the <a href="/progress">Progress</a> page shows
    which ideas cost you the most, and the <a href="/drills">Drills</a> page puts those first.
  </p>

  <h2>Train the pattern, not just the position</h2>
  <p>
    Seeing a pattern once in a review isn't enough; you need to recognise it at a glance. chessgpt's
    <a href="/drills">drills</a> train one idea four ways:
  </p>
  <ul>
    <li><b>Spot it:</b> answer a question about the position without moving: is there a fork here, which piece is loose?</li>
    <li><b>Find it:</b> find the moves in fresh positions, some of them redrawn from your own games.</li>
    <li><b>Stop it:</b> a careless move here walks into the trick; play a safe one.</li>
    <li><b>Use it:</b> play the position out against the bot.</li>
  </ul>
  <p>
    The "stop it" drills are the ones that cut blunders, because they train the defensive look you skip during a game.
    Start with the free daily drill: five positions, a few minutes a day. With an account, every clear mistake from your
    own games also becomes a "find the better move" puzzle on <a href="/train">Train</a>, on a spaced-repetition
    schedule.
  </p>

  <h2>Play slower, then practise</h2>
  <p>
    Blunders multiply in fast games. If you mostly play blitz, play some rapid games (15+10 or longer) where you can run
    the check on every move. You can also <a href="/play">play the bot</a> at your rating with no clock pressure: it plays
    like a person of that rating, and the finished game goes straight into a review, so you see at once which blunders
    you still make.
  </p>
</Guide>
