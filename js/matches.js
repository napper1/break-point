const Matches = (() => {
  const isFinished = ({ score, ending }) => Boolean(score || ending);

  // Today if there's play, otherwise the next day with play, otherwise the last one.
  const currentDay = (days, today) => days.find(({ date }) => date >= today) ?? days.at(-1);

  const forPlayer = (days, name) =>
    days.flatMap(({ date, matches }) =>
      matches.filter(({ sides }) => sides.flat().includes(name)).map((match) => ({ date, ...match })));

  return { isFinished, currentDay, forPlayer };
})();

if (typeof module !== "undefined") module.exports = Matches;
