const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const DATA = require("../data/data.js");
const PROFILES = require("../data/profiles.js");
const Scoring = require("../js/scoring.js");
const Questions = require("../js/questions.js");
const Review = require("../js/review.js");
const Saved = require("../js/saved.js");
const Profile = require("../js/profile.js");
const FINALS = require("../data/finals.js");
const Finals = require("../js/finals.js");
const MATCH_DAYS = require("../data/matches.js");
const Matches = require("../js/matches.js");
const AUSSIES = require("../data/aussies.js");

const DAY = 24 * 60 * 60 * 1000;
const play = (format, winners) => [...winners].reduce((match, winner) => Scoring.awardPoint(match, Number(winner)), Scoring.newMatch(format));

test("a game goes through break point, deuce and advantage", () => {
  assert.equal(Scoring.isBreakPoint(play("game", "000")), true);
  assert.equal(Scoring.isDeuce(play("game", "000111")), true);
  const advantage = play("game", "0001110");
  assert.equal(Scoring.pointLabel(advantage, 0), "Ad");
  assert.equal(Scoring.isBreakPoint(advantage), true);
  assert.equal(Scoring.isDeuce(play("game", "00011101")), true);
  assert.equal(play("game", "00011100").winner, 0);
});

test("the server's game point is not a break point", () => {
  assert.equal(Scoring.isBreakPoint(play("game", "111")), false);
});

test("a short set needs a two-game lead", () => {
  assert.equal(play("set", "0000".repeat(4)).winner, 0);
  const fourThree = play("set", "00001111".repeat(3) + "0000");
  assert.deepEqual(fourThree.games, [4, 3]);
  assert.equal(fourThree.winner, null);
});

test("4-4 goes to a tiebreak with rotating serve", () => {
  const tiebreak = play("set", "00001111".repeat(4));
  assert.equal(tiebreak.tiebreak, true);
  const servers = [0, 1, 2, 3, 4, 5].map((count) => Scoring.currentServer({ ...tiebreak, points: [count, 0] }));
  assert.deepEqual(servers, [0, 1, 1, 0, 0, 1]);
  const finished = play("set", "00001111".repeat(4) + "0000000");
  assert.equal(finished.winner, 0);
  assert.deepEqual(finished.games, [5, 4]);
});

test("every question is complete and unambiguous", () => {
  const questions = Questions.all(DATA);
  const categories = DATA.categories.map(({ id }) => id);
  const playerIds = DATA.players.map(({ id }) => id);
  assert.equal(new Set(questions.map(({ id }) => id)).size, questions.length);
  questions.forEach((question) => {
    assert.equal(new Set([question.answer, ...question.wrong]).size, 4, question.id);
    assert.ok(categories.includes(question.category), question.id);
    assert.ok([1, 2, 3].includes(question.level), question.id);
    assert.ok(question.why, question.id);
    assert.equal(new URL(question.source).protocol, "https:", question.id);
    (question.players ?? []).forEach((id) => assert.ok(playerIds.includes(id), question.id));
  });
});

test("each tour has ranks 1 to 10 in points order, with news", () => {
  ["ATP", "WTA"].forEach((tour) => {
    const players = DATA.players.filter((player) => player.tour === tour);
    assert.deepEqual(players.map(({ rank }) => rank), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    players.slice(1).forEach((player, index) => assert.ok(player.points <= players[index].points, player.id));
    players.forEach(({ id, news }) => assert.ok(news.length, id));
  });
});

test("every player's profile agrees with their top 10 entry", () => {
  const names = { W: "Champion", F: "Runner-up", SF: "Semifinal", QF: "Quarterfinal", "4R": "Fourth round", "3R": "Third round", "2R": "Second round", "1R": "First round" };
  assert.deepEqual(Object.keys(PROFILES).sort(), DATA.players.map(({ id }) => id).sort());
  DATA.players.forEach(({ id, majors, ao }) => {
    const rows = Profile.slamRows(PROFILES[id]);
    rows.forEach(({ year, results }) => {
      assert.equal(results.length, 4, `${id} ${year}`);
      results.forEach((result) => assert.match(result, /^(W|F|SF|QF|[1-4]R|Q[1-3]|-)$/, `${id} ${year}`));
    });
    assert.equal(rows.flatMap(({ results }) => results).filter((result) => result === "W").length, majors, id);
    const best = Object.keys(names).find((result) => rows.some(({ results }) => results[0] === result));
    const bestYears = rows.filter(({ results }) => results[0] === best).map(({ year }) => year).reverse();
    assert.deepEqual([names[best], bestYears.join(", ")], [ao.result, ao.years], id);
  });
});

test("every Australian is listed once, in ranking order within their entry type", () => {
  const names = AUSSIES.players.map(({ name }) => name);
  assert.equal(new Set(names).size, names.length);
  AUSSIES.sources.forEach(({ label, url }) => assert.equal(new URL(url).protocol, "https:", label));
  AUSSIES.players.forEach(({ name, tour, rank, entry, warmUps, status }) => {
    assert.ok(["ATP", "WTA"].includes(tour), name);
    assert.ok(["direct", "wildcard", "qualifying", "out"].includes(entry), name);
    assert.ok(Number.isInteger(rank) && rank > 0, name);
    assert.ok(entry !== "out" || status, name);
    warmUps.forEach(({ event, to }) => assert.ok(event && to < DATA.tournamentStart, name));
  });
  ["ATP", "WTA"].forEach((tour) => ["direct", "wildcard", "qualifying", "out"].forEach((entry) => {
    const ranks = AUSSIES.players.filter((player) => player.tour === tour && player.entry === entry).map(({ rank }) => rank);
    assert.deepEqual(ranks, [...ranks].sort((a, b) => a - b), `${tour} ${entry}`);
  }));
});

test("every scheduled event is complete and in date order", () => {
  Object.entries(PROFILES).forEach(([id, { schedule, out, facts }]) => {
    assert.ok(facts.length, id);
    assert.ok(schedule.length || out, id);
    schedule.forEach(({ from, to, event, detail, source }) => {
      assert.ok(event && detail && from <= to && to < DATA.tournamentStart, `${id} ${event}`);
      assert.equal(new URL(source).protocol, "https:", `${id} ${event}`);
    });
    assert.deepEqual(schedule.map(({ from }) => from), schedule.map(({ from }) => from).sort(), id);
  });
});

test("profiles work out age, points to defend and upcoming events", () => {
  assert.equal(Profile.age("2000-01-17", new Date(2027, 0, 16)), 26);
  assert.equal(Profile.age("2000-01-17", new Date(2027, 0, 17)), 27);
  const profile = { slams: { 2026: "SF - - -" }, schedule: [{ to: "2027-01-04" }, { to: "2027-01-10" }] };
  assert.equal(Profile.pointsToDefend("ATP", profile, 2026), 800);
  assert.equal(Profile.pointsToDefend("WTA", profile, 2026), 780);
  assert.equal(Profile.pointsToDefend("ATP", profile, 2025), 0);
  assert.deepEqual(Profile.upcoming(profile, "2027-01-05"), [{ to: "2027-01-10" }]);
});

test("scores are split into sets, tiebreaks and match tiebreaks", () => {
  assert.deepEqual(Finals.parseScore("6-7(16-18) 6-3 [10-8]"), [
    { games: [6, 7], tiebreak: 16, isMatchTiebreak: false },
    { games: [6, 3], tiebreak: null, isMatchTiebreak: false },
    { games: [10, 8], tiebreak: null, isMatchTiebreak: true },
  ]);
});

test("every year has five complete finals, newest first", () => {
  const tournamentYear = Number(DATA.tournamentStart.slice(0, 4));
  const latestYear = FINALS[0].year;
  assert.ok([tournamentYear - 1, tournamentYear].includes(latestYear));
  assert.deepEqual(FINALS.map(({ year }) => year), FINALS.map((_, index) => latestYear - index));
  FINALS.forEach(({ year, finals, source }) => {
    assert.equal(new URL(source).protocol, "https:");
    assert.deepEqual(finals.map(({ event }) => event), ["Men's singles", "Women's singles", "Men's doubles", "Women's doubles", "Mixed doubles"]);
    finals.forEach(({ event, winners, runnersUp, score }) => {
      const label = `${year} ${event}`;
      const teamSize = event.endsWith("singles") ? 1 : 2;
      assert.deepEqual([winners.length, runnersUp.length], [teamSize, teamSize], label);
      assert.match(score, /^(\d-\d(\(\d+-\d+\))? ?)+(\[\d+-\d+\])?$/, label);
      const setsWon = Finals.parseScore(score).filter(({ games: [won, lost] }) => won > lost).length;
      assert.equal(setsWon, event === "Men's singles" ? 3 : 2, label);
    });
  });
});

test("singles finals agree with the player profiles", () => {
  DATA.players.forEach(({ id, name }) => {
    FINALS.forEach(({ year, finals }) => {
      const singles = finals.slice(0, 2);
      const expected = singles.some(({ winners }) => winners.includes(name)) ? "W" : singles.some(({ runnersUp }) => runnersUp.includes(name)) ? "F" : null;
      const [result] = (PROFILES[id].slams[year] ?? "-").split(" ");
      assert.equal(["W", "F"].includes(result) ? result : null, expected, `${name} ${year}`);
    });
  });
});

test("every match day is complete and in date order", () => {
  const dates = MATCH_DAYS.map(({ date }) => date);
  assert.deepEqual(dates, [...new Set(dates)].sort());
  MATCH_DAYS.forEach(({ date, title, source, matches }) => {
    assert.match(date, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(title && matches.length, date);
    assert.equal(new URL(source).protocol, "https:", date);
    matches.forEach(({ event, sides, score, ending, time }) => {
      const label = `${date} ${sides.flat().join(" v ")}`;
      const teamSize = event.includes("doubles") ? 2 : 1;
      assert.deepEqual(sides.map((names) => names.length), [teamSize, teamSize], label);
      assert.equal(new Set(sides.flat()).size, teamSize * 2, label);
      assert.ok([undefined, "Retired", "Walkover"].includes(ending), label);
      if (time) assert.match(time, /^(Not before )?\d{1,2}:\d{2} [ap]m$/, label);
      if (ending === "Walkover") assert.equal(score, undefined, label);
      if (score) assert.match(score, /^\d+-\d+(\(\d+-\d+\))?( \d+-\d+(\(\d+-\d+\))?)*( \[\d+-\d+\])?$/, label);
      if (!score || ending || !/^(Men's|Women's|Mixed) /.test(event)) return;
      const sets = Finals.parseScore(score).map(({ games: [won, lost] }) => won > lost);
      const setsToWin = event === "Men's singles" && date >= DATA.tournamentStart ? 3 : 2;
      assert.equal(sets.filter(Boolean).length, setsToWin, `${label} should be written from the winner's side`);
      assert.ok(sets.at(-1) && sets.length < setsToWin * 2, label);
    });
  });
});

test("the scores open on today, the next day of play or the last one", () => {
  const days = [{ date: "2027-01-17" }, { date: "2027-01-19" }];
  assert.equal(Matches.currentDay(days, "2027-01-01").date, "2027-01-17");
  assert.equal(Matches.currentDay(days, "2027-01-18").date, "2027-01-19");
  assert.equal(Matches.currentDay(days, "2027-02-01").date, "2027-01-19");
});

test("a player's matches are found on either side of the net", () => {
  const days = [{ date: "2027-01-17", matches: [{ sides: [["A"], ["B"]] }, { sides: [["C", "D"], ["E", "A"]] }] }];
  assert.equal(Matches.forPlayer(days, "A").length, 2);
  assert.deepEqual(Matches.forPlayer(days, "B").map(({ date }) => date), ["2027-01-17"]);
});

test("every news story and key date is complete", () => {
  assert.ok(DATA.stories.some(({ ao }) => ao));
  assert.ok(DATA.stories.some(({ ao }) => !ao));
  DATA.stories.forEach(({ title, text, source }) => {
    assert.ok(title && text, title);
    assert.equal(new URL(source).protocol, "https:", title);
  });
  [...DATA.stories, ...DATA.keyDates].forEach(({ date }) => assert.match(date, /^\d{4}-\d{2}-\d{2}$/));
});

test("every update is dated and lists its changes, newest first", () => {
  const dates = DATA.updates.map(({ date }) => date);
  assert.deepEqual(dates, [...new Set(dates)].sort().reverse());
  DATA.updates.forEach(({ date, changes }) => {
    assert.match(date, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(changes.length && changes.every(Boolean), date);
  });
  DATA.stories.forEach(({ date, title }) => assert.ok(date <= dates[0], `${title} is newer than the last update`));
  assert.match(DATA.lastUpdated, /^\d{1,2} [A-Z][a-z]+ \d{4}$/);
});

test("right answers are spaced out and wrong ones are due at once", () => {
  const once = Review.record({}, "q", true, 0);
  assert.equal(once.q.due, DAY);
  const twice = Review.record(once, "q", true, DAY);
  assert.equal(twice.q.due, 4 * DAY);
  assert.deepEqual(Review.record(twice, "q", false, 5 * DAY).q, { box: 0, due: 5 * DAY });
});

test("a missed question returns once four others have been asked", () => {
  const questions = ["a", "b", "c", "d", "e", "f"].map((id) => ({ id, category: "news", level: 1 }));
  const progress = Review.record({}, "a", false, 0);
  const pick = (asked) => Review.next({ questions, progress, asked, wantHard: false, now: 1 }).id;
  assert.notEqual(pick(["a", "b", "c", "d"]), "a");
  assert.equal(pick(["a", "b", "c", "d", "e"]), "a");
});

test("break points ask a hard question when one is left", () => {
  const questions = [{ id: "easy", category: "news", level: 1 }, { id: "hard", category: "news", level: 3 }];
  const pick = (wantHard) => Review.next({ questions, progress: {}, asked: [], wantHard, now: 0 }).id;
  assert.equal(pick(true), "hard");
  assert.equal(pick(false), "easy");
});

test("saved questions keep their answer, newest first, without duplicates", () => {
  const [first, second] = Questions.all(DATA);
  const once = Saved.add([], first, 1);
  const saved = Saved.add(Saved.add(once, first, 2), second, 3);
  assert.deepEqual(saved.map(({ id, savedAt }) => [id, savedAt]), [[second.id, 3], [first.id, 1]]);
  assert.equal(saved[1].answer, first.answer);
  assert.equal(Saved.has(Saved.remove(saved, first.id), first.id), false);
});

test("searching saved questions ignores case, accents and word order", () => {
  const saved = Saved.add([], { id: "a", text: "Who won in 2022?", answer: "Iga Świątek", why: "She beat Jabeur." }, 1);
  assert.equal(Saved.search(saved, "SWIATEK 2022").length, 1);
  assert.equal(Saved.search(saved, "swiatek 2023").length, 0);
  assert.equal(Saved.search(saved, " ").length, 1);
});

test("every file the app loads is saved for offline use", () => {
  const read = (file) => fs.readFileSync(path.join(__dirname, "..", file), "utf8");
  const assets = [...read("sw.js").match(/const ASSETS = \[([^\]]+)\]/)[1].matchAll(/"([^"]+)"/g)].map(([, file]) => file);
  const linked = [...read("index.html").matchAll(/(?:src|href)="(?!data:)([^"]+)"/g)].map(([, file]) => file);
  const icons = JSON.parse(read("manifest.webmanifest")).icons.map(({ src }) => src);
  [...linked, ...icons].forEach((file) => assert.ok(assets.includes(file), `${file} is missing from ASSETS`));
  assets.forEach((file) => assert.ok(fs.existsSync(path.join(__dirname, "..", file)), `${file} does not exist`));
});
