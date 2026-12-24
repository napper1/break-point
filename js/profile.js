const Profile = (() => {
  const TITLES = ["W"];
  const DEEP_RUNS = ["F", "SF", "QF"];
  // Ranking points for each Australian Open result, which drop off a year later.
  const AO_POINTS = {
    ATP: { W: 2000, F: 1300, SF: 800, QF: 400, "4R": 200, "3R": 100, "2R": 50, "1R": 10 },
    WTA: { W: 2000, F: 1300, SF: 780, QF: 430, "4R": 240, "3R": 130, "2R": 70, "1R": 10 },
  };

  // Results by year, newest first.
  const slamRows = ({ slams }) =>
    Object.entries(slams)
      .map(([year, results]) => ({ year: Number(year), results: results.split(" ") }))
      .sort((a, b) => b.year - a.year);

  function resultKind(result) {
    if (TITLES.includes(result)) return "title";
    if (DEEP_RUNS.includes(result)) return "deep";
    return result === "-" ? "absent" : "early";
  }

  function age(birthDate, today) {
    const [year, month, day] = birthDate.split("-").map(Number);
    const hadBirthday = today.getMonth() + 1 > month || (today.getMonth() + 1 === month && today.getDate() >= day);
    return today.getFullYear() - year - (hadBirthday ? 0 : 1);
  }

  function pointsToDefend(tour, { slams }, year) {
    const [aoResult] = (slams[year] ?? "-").split(" ");
    return AO_POINTS[tour][aoResult] ?? 0;
  }

  const upcoming = ({ schedule }, today) => schedule.filter(({ to }) => to >= today);

  return { slamRows, resultKind, age, pointsToDefend, upcoming };
})();

if (typeof module !== "undefined") module.exports = Profile;
