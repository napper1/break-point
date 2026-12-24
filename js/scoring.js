const Scoring = (() => {
  const POINT_NAMES = ["0", "15", "30", "40"];
  const SET_GAMES = 4;

  const newMatch = (format) => ({
    format,
    games: [0, 0],
    points: [0, 0],
    // In a single game the opponent serves, so reaching 40 earns you a break point.
    server: format === "game" ? 1 : 0,
    tiebreak: false,
    winner: null,
  });

  const leads = (scores, player, target) =>
    scores[player] >= target && scores[player] - scores[1 - player] >= 2;

  const addOne = (scores, player) => scores.map((score, index) => (index === player ? score + 1 : score));

  function awardPoint(match, player) {
    const points = addOne(match.points, player);
    if (!leads(points, player, match.tiebreak ? 7 : 4)) return { ...match, points };

    const games = addOne(match.games, player);
    const wonMatch = match.format === "game" || match.tiebreak || leads(games, player, SET_GAMES);
    return {
      ...match,
      games,
      points: [0, 0],
      server: 1 - match.server,
      tiebreak: games[0] === SET_GAMES && games[1] === SET_GAMES,
      winner: wonMatch ? player : null,
    };
  }

  function currentServer(match) {
    if (!match.tiebreak) return match.server;
    const pointsPlayed = match.points[0] + match.points[1];
    return Math.floor((pointsPlayed + 1) / 2) % 2 ? 1 - match.server : match.server;
  }

  function isBreakPoint(match) {
    const returner = 1 - match.server;
    return !match.tiebreak && match.points[returner] >= 3 && match.points[returner] > match.points[match.server];
  }

  const isDeuce = (match) => !match.tiebreak && match.points[0] >= 3 && match.points[0] === match.points[1];

  function pointLabel(match, player) {
    const own = match.points[player];
    const other = match.points[1 - player];
    if (match.tiebreak) return String(own);
    if (own >= 3 && other >= 3) return own > other ? "Ad" : "40";
    return POINT_NAMES[own];
  }

  return { newMatch, awardPoint, currentServer, isBreakPoint, isDeuce, pointLabel };
})();

if (typeof module !== "undefined") module.exports = Scoring;
