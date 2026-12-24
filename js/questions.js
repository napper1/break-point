const Questions = (() => {
  const AO_RESULTS = ["Champion", "Runner-up", "Semifinal", "Quarterfinal", "Fourth round", "Third round", "Second round"];

  function shuffle(items) {
    const shuffled = [...items];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }

  const pickWrong = (candidates, answer) =>
    shuffle([...new Set(candidates)].filter((candidate) => candidate !== answer)).slice(0, 3);

  const nearbyNumbers = (number) =>
    [-4, -3, -2, -1, 1, 2, 3, 4].map((step) => number + step).filter((value) => value >= 0).map(String);

  const lastName = (player) => player.name.split(" ").pop();

  function plural(count, noun) {
    return `${count} ${noun}${count === 1 ? "" : "s"}`;
  }

  function forPlayer(player, data) {
    const tourPlayers = data.players.filter(({ tour }) => tour === player.tour);
    // The answer is part of the id, so a changed fact counts as a new question.
    const build = (kind, level, text, answer, candidates, why) => ({
      id: `p-${player.id}-${kind}-${answer}`,
      category: "players",
      players: [player.id],
      source: player.source,
      level, text, answer, why,
      wrong: pickWrong(candidates, answer),
    });

    const questions = [
      {
        ...build(
          "rank", player.rank <= 3 ? 1 : 2,
          `Who is No. ${player.rank} in the ${player.tour} rankings?`,
          player.name, tourPlayers.map(({ name }) => name),
          `${player.name} has ${player.points.toLocaleString("en-AU")} points in the rankings of ${data.rankingsDate}.`,
        ),
        id: `p-${player.id}-rank-${player.rank}`,
        source: data.rankingsSource,
      },
      build(
        "country", 1, `Which country does ${player.name} come from?`,
        player.country, data.players.map(({ country }) => country),
        `${lastName(player)} was born in ${player.born} and is ranked No. ${player.rank}.`,
      ),
      build(
        "ao", 2, `What is ${player.name}'s best singles result at the Australian Open?`,
        player.ao.result, AO_RESULTS,
        `${player.ao.result} in ${player.ao.years}.`,
      ),
      build(
        "majors", 2, `How many Grand Slam singles titles has ${player.name} won?`,
        String(player.majors), nearbyNumbers(player.majors),
        `${lastName(player)} has ${plural(player.majors, "major")} among ${plural(player.titles, "career singles title")}.`,
      ),
      build(
        "titles", 3, `How many tour-level singles titles has ${player.name} won?`,
        String(player.titles), nearbyNumbers(player.titles),
        `${lastName(player)} has won ${plural(player.titles, "title")}, including ${plural(player.majors, "major")}.`,
      ),
    ];

    // A family coach with the same surname would give the answer away.
    if (!player.coach.includes(lastName(player))) {
      questions.push(build(
        "coach", 3, `Who coaches ${player.name}?`,
        player.coach, data.players.map(({ coach }) => coach),
        `${player.coach} was listed as ${lastName(player)}'s coach at our last update, ${data.lastUpdated}.`,
      ));
    }
    return questions;
  }

  const all = (data) => [...data.questions, ...data.players.flatMap((player) => forPlayer(player, data))];

  return { all, shuffle };
})();

if (typeof module !== "undefined") module.exports = Questions;
