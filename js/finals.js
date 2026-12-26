const Finals = (() => {
  // "7-6(7-4)" is a set with a tiebreak. "[10-8]" is a match tiebreak.
  function parseSet(text) {
    const [won, lost, ...tiebreak] = text.match(/\d+/g).map(Number);
    return {
      games: [won, lost],
      tiebreak: tiebreak.length ? Math.min(...tiebreak) : null,
      isMatchTiebreak: text.startsWith("["),
    };
  }

  const parseScore = (score) => score.split(" ").map(parseSet);

  return { parseScore };
})();

if (typeof module !== "undefined") module.exports = Finals;
