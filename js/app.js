const STORAGE_KEY = "break-point-progress";
const SAVED_KEY = "break-point-saved";
const YOU = 0;
const OPPONENT = 1;
const REFRESH_AFTER_MS = 60 * 60 * 1000;
const PROFILE_HASH = "#player-";
const RECENT_YEARS = 6;
const DEFENDING_YEAR = Number(DATA.tournamentStart.slice(0, 4)) - 1;

const loadedAt = Date.now();
const melbourneToday = () => new Date().toLocaleDateString("en-CA", { timeZone: "Australia/Melbourne" });
const main = document.getElementById("main");
const allQuestions = Questions.all(DATA);

const state = {
  view: "play",
  tour: "ATP",
  profileId: null,
  finalsYear: FINALS[0].year,
  matchDate: null,
  category: "all",
  format: "game",
  progress: JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}"),
  saved: JSON.parse(localStorage.getItem(SAVED_KEY) ?? "[]"),
  session: null,
};

function el(tag, props = {}, ...children) {
  const { dataset = {}, aria = {}, ...rest } = props;
  const node = Object.assign(document.createElement(tag), rest);
  Object.assign(node.dataset, dataset);
  Object.entries(aria).forEach(([name, value]) => node.setAttribute(`aria-${name}`, value));
  node.append(...children.filter((child) => child !== null));
  return node;
}

const button = (label, className, onclick) => el("button", { type: "button", className, onclick }, label);

const sourceLink = (url, label = "Source") =>
  el("a", { href: url, target: "_blank", rel: "noopener", className: "source" }, `${label}: ${new URL(url).hostname.replace(/^(www|en)\./, "")}`);

function saveProgress(progress) {
  state.progress = progress;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

function toggleSaved(question) {
  state.saved = Saved.has(state.saved, question.id)
    ? Saved.remove(state.saved, question.id)
    : Saved.add(state.saved, question, Date.now());
  localStorage.setItem(SAVED_KEY, JSON.stringify(state.saved));
}

function saveButton(question, onToggle = () => {}) {
  const node = button("", "secondary save", () => {
    toggleSaved(question);
    update();
    onToggle();
  });
  const update = () => {
    const isSaved = Saved.has(state.saved, question.id);
    node.textContent = isSaved ? "Saved" : "Save";
    node.setAttribute("aria-pressed", isSaved);
    node.setAttribute("aria-label", `${node.textContent}: ${question.text}`);
  };
  update();
  return node;
}

function isPlaying() {
  const { view, session } = state;
  return view === "play" && session !== null && (session.match.winner === null || session.picked !== null);
}

function render() {
  document.body.classList.toggle("is-playing", isPlaying());
  document.querySelectorAll(".nav-link").forEach((link) => {
    if (link.dataset.view === state.view) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  if (state.view === "news") return main.replaceChildren(newsView());
  if (state.view === "scores") return main.replaceChildren(scoresView());
  if (state.view === "saved") return main.replaceChildren(savedView());
  if (state.view === "finals") return main.replaceChildren(finalsView());
  if (state.view === "players") return main.replaceChildren(state.profileId ? profileView() : playersView());
  if (!state.session) return main.replaceChildren(startView());
  main.replaceChildren(isPlaying() ? matchView() : resultView());
}

function clearProfile() {
  state.profileId = null;
  if (window.location.hash) window.history.replaceState(null, "", window.location.pathname);
}

function show(view) {
  clearProfile();
  state.view = view;
  render();
  window.scrollTo(0, 0);
}

// Start screen

function radioOption(group, value, title, detail) {
  const input = el("input", {
    type: "radio", name: group, value, checked: state[group] === value,
    onchange: () => { state[group] = value; },
  });
  return el("label", { className: "option" }, input,
    el("span", { className: "option-title" }, title),
    el("span", { className: "option-detail" }, detail));
}

function progressSummary(questions) {
  const learned = questions.filter(({ id }) => Review.isLearned(state.progress, id)).length;
  const due = questions.filter(({ id }) => Review.isDue(state.progress, id, Date.now())).length;
  return `${learned} of ${questions.length} learned${due ? `, ${due} to review` : ""}`;
}

function startView() {
  const categoryOptions = DATA.categories.map(({ id, name }) =>
    radioOption("category", id, name, progressSummary(allQuestions.filter(({ category }) => category === id))));

  const form = el("form", {
    className: "setup",
    onsubmit: (event) => {
      event.preventDefault();
      startSession();
    },
  },
  el("fieldset", {}, el("legend", {}, "What do you want to practise?"),
    radioOption("category", "all", "Everything", progressSummary(allQuestions)), ...categoryOptions),
  el("fieldset", {}, el("legend", {}, "How long have you got?"),
    radioOption("format", "game", "One game", "A few minutes. Break your opponent's serve."),
    radioOption("format", "set", "Short set", "First to 4 games, with a tiebreak at 4–4.")),
  el("button", { type: "submit", className: "primary" }, "Start playing"));

  return el("div", { className: "start" },
    el("div", { className: "intro" },
      el("h1", {}, "Get match-fit for Melbourne"),
      el("p", {}, "Every right answer wins you a point. Every wrong one gives it to your opponent. Break points bring harder questions, and anything you miss comes back until you know it.")),
    form,
    Object.keys(state.progress).length ? button("Reset my progress", "quiet", resetProgress) : null);
}

function resetProgress() {
  if (!window.confirm("Forget which questions you've learned and start again?")) return;
  saveProgress({});
  render();
}

// Match

function startSession(playerId = null) {
  clearProfile();
  state.session = {
    playerId,
    match: Scoring.newMatch(playerId ? "game" : state.format),
    category: state.category,
    asked: [],
    missed: [],
    correctCount: 0,
  };
  state.view = "play";
  nextQuestion();
  window.scrollTo(0, 0);
}

function sessionQuestions({ playerId, category, asked }) {
  if (playerId) {
    const aboutPlayer = allQuestions.filter(({ players = [] }) => players.includes(playerId));
    if (aboutPlayer.some(({ id }) => !asked.includes(id))) return aboutPlayer.filter(({ id }) => !asked.includes(id));
    return allQuestions.filter((question) => question.category === "players");
  }
  return category === "all" ? allQuestions : allQuestions.filter((question) => question.category === category);
}

function nextQuestion() {
  const { session } = state;
  const question = Review.next({
    questions: sessionQuestions(session),
    progress: state.progress,
    asked: session.asked,
    wantHard: Scoring.isBreakPoint(session.match),
    now: Date.now(),
  });
  session.question = question;
  session.options = Questions.shuffle([question.answer, ...question.wrong]);
  session.callText = callFor(session.match);
  session.picked = null;
  render();
  document.getElementById("question").focus({ preventScroll: true });
}

function callFor(match) {
  const serving = Scoring.currentServer(match) === YOU;
  if (Scoring.isBreakPoint(match)) {
    return serving ? "Break point against you. Here's a harder one." : "Break point to you. Here's a harder one.";
  }
  if (match.tiebreak) return "Tiebreak, first to 7";
  if (Scoring.isDeuce(match)) return "Deuce";
  return serving ? "Your serve" : "Opponent to serve";
}

function answer(option) {
  const { session } = state;
  if (session.picked) return;
  const { question } = session;
  const correct = option === question.answer;

  session.picked = option;
  session.asked.push(question.id);
  if (correct) session.correctCount += 1;
  else session.missed.push(question);
  session.match = Scoring.awardPoint(session.match, correct ? YOU : OPPONENT);
  saveProgress(Review.record(state.progress, question.id, correct, Date.now()));

  render();
  const next = document.getElementById("next");
  next.focus({ preventScroll: true });
  next.scrollIntoView({ block: "nearest" });
}

function advance() {
  if (state.session.match.winner === null) return nextQuestion();
  state.session.picked = null;
  render();
  window.scrollTo(0, 0);
}

function scoreRow(match, player, name) {
  const serving = match.winner === null && Scoring.currentServer(match) === player;
  return el("tr", {},
    el("th", { scope: "row" }, name, serving ? el("span", { className: "serving", title: "Serving" }, el("span", { className: "visually-hidden" }, " (serving)")) : null),
    match.format === "set" ? el("td", { className: "games" }, String(match.games[player])) : null,
    el("td", { className: "points" }, match.winner === null ? Scoring.pointLabel(match, player) : player === match.winner ? "Won" : ""));
}

function scoreboard(match) {
  return el("table", { className: "scoreboard" },
    el("caption", { className: "visually-hidden" }, "Score"),
    el("thead", { className: "visually-hidden" }, el("tr", {},
      el("th", { scope: "col" }, "Player"),
      match.format === "set" ? el("th", { scope: "col" }, "Games") : null,
      el("th", { scope: "col" }, "Points"))),
    el("tbody", {}, scoreRow(match, YOU, "You"), scoreRow(match, OPPONENT, "Opponent")));
}

function zone(option, index) {
  const { picked, question } = state.session;
  const isAnswer = option === question.answer;
  const isPicked = option === picked;
  const verdict = picked && isAnswer ? "Correct answer" : isPicked ? "Your answer, out" : null;
  const node = el("button", { type: "button", className: "zone", disabled: Boolean(picked), onclick: () => answer(option) },
    el("span", { className: "zone-key", ariaHidden: "true" }, String(index + 1)),
    el("span", { className: "zone-text" }, option),
    verdict ? el("span", { className: "zone-verdict" }, verdict) : null);
  if (picked && isAnswer) node.classList.add("is-answer");
  if (isPicked && !isAnswer) node.classList.add("is-out");
  if (isPicked) node.append(el("span", { className: "ball landed", ariaHidden: "true" }));
  return node;
}

function feedback() {
  const { picked, question, match } = state.session;
  const correct = picked === question.answer;
  return el("section", { className: "feedback", ariaLive: "polite" },
    el("h2", {}, correct ? "Your point" : `Out. It's ${question.answer}`),
    el("p", {}, question.why),
    sourceLink(question.source),
    el("div", { className: "actions" },
      el("button", { type: "button", id: "next", className: "primary", onclick: advance }, match.winner === null ? "Next point" : "See the result"),
      saveButton(question)));
}

function matchView() {
  const { match, question, options, picked, callText, playerId } = state.session;
  const player = DATA.players.find(({ id }) => id === playerId);
  return el("div", { className: "match" },
    el("div", { className: "match-top" },
      scoreboard(match),
      el("div", { className: "match-side" },
        player ? el("p", { className: "subject" }, `Quiz: ${player.name}`) : null,
        button("End match", "quiet", endSession))),
    el("p", { className: callText.startsWith("Break point") ? "call is-break-point" : "call" }, callText),
    el("h1", { id: "question", tabIndex: -1 }, question.text),
    el("div", { className: "court" },
      el("div", { className: "zones", role: "group", ariaLabel: "Answers" }, ...options.map(zone)),
      el("div", { className: "net", ariaHidden: "true" }),
      el("div", { className: "your-side", ariaHidden: "true" }, picked ? "" : el("span", { className: "ball" }))),
    picked ? feedback() : null);
}

function endSession() {
  state.session = null;
  render();
}

function resultView() {
  const { match, missed, asked, correctCount, playerId } = state.session;
  const won = match.winner === YOU;
  const unit = match.format === "game" ? "Game" : "Game and set";
  const uniqueMissed = [...new Set(missed)];
  return el("div", { className: "result" },
    el("h1", {}, won ? `${unit}, you` : `${unit}, opponent`),
    el("p", {}, `${match.format === "set" ? `You finished ${match.games[YOU]}–${match.games[OPPONENT]}. ` : ""}You got ${correctCount} of ${asked.length} right.`),
    uniqueMissed.length ? el("section", { className: "missed" },
      el("h2", {}, "Worth another look"),
      el("p", {}, "These will come up again next time you play."),
      el("dl", {}, ...uniqueMissed.flatMap((question) => [
        el("dt", {}, question.text),
        el("dd", {}, el("strong", {}, question.answer), ` ${question.why}`, saveButton(question)),
      ]))) : null,
    el("div", { className: "actions" },
      button("Play again", "primary", () => startSession(playerId)),
      button("Change quiz", "secondary", endSession)));
}

// News

const formatDate = (date, options) => new Date(date).toLocaleDateString("en-AU", { timeZone: "UTC", ...options });

const newestFirst = (stories) => [...stories].sort((a, b) => b.date.localeCompare(a.date));

function countdown() {
  const melbourneMidnight = new Date(`${DATA.tournamentStart}T00:00:00+11:00`);
  const days = Math.ceil((melbourneMidnight - Date.now()) / (24 * 60 * 60 * 1000));
  if (days < 1) return null;
  return el("p", { className: "countdown" }, days === 1 ? "1 day to go" : `${days} days to go`);
}

function storyItem({ title, text, date, source }) {
  return el("article", { className: "story" },
    el("h3", {}, title),
    el("p", {}, text),
    el("p", { className: "news-meta" }, `${formatDate(date, { day: "numeric", month: "long" })}. `, sourceLink(source, "Read more")));
}

function storySection(title, stories) {
  return el("section", { className: "stories" }, el("h2", {}, title), ...newestFirst(stories).map(storyItem));
}

function keyDatesPanel() {
  return el("aside", { className: "key-dates" },
    el("h2", {}, "Australian Open 2027"),
    countdown(),
    el("dl", {}, ...DATA.keyDates.map(({ date, text }) => el("div", {},
      el("dt", {}, formatDate(date, { weekday: "short", day: "numeric", month: "short" })),
      el("dd", {}, text)))));
}

const changeList = (changes) => el("ul", {}, ...changes.map((change) => el("li", {}, change)));

function changesPanel() {
  const [latest, ...earlier] = DATA.updates;
  const updateDate = (date) => formatDate(date, { day: "numeric", month: "long" });
  return el("section", { className: "changes" },
    el("h2", {}, "What's changed"),
    el("h3", {}, updateDate(latest.date)),
    changeList(latest.changes),
    earlier.length ? el("details", {},
      el("summary", {}, "Earlier updates"),
      ...earlier.flatMap(({ date, changes }) => [el("h3", {}, updateDate(date)), changeList(changes)])) : null);
}

function newsView() {
  return el("div", { className: "news" },
    el("div", { className: "news-top" },
      el("h1", {}, "Tennis news"),
      el("p", {}, `Last updated ${DATA.lastUpdated}.`),
      changesPanel()),
    el("div", { className: "news-stories" },
      storySection("Australian Open", DATA.stories.filter(({ ao }) => ao)),
      storySection("Around the tours", DATA.stories.filter(({ ao }) => !ao))),
    keyDatesPanel());
}

// Players

function playerRow(player) {
  const facts = [
    ["Best at the AO", `${player.ao.result} (${player.ao.years})`],
    ["Singles titles", `${player.titles}, including ${player.majors} major${player.majors === 1 ? "" : "s"}`],
    ["Coach", player.coach],
    ["Plays", `${player.plays}, ${player.height}`],
  ];
  return el("li", { className: "player", id: `row-${player.id}` },
    el("div", { className: "player-id" },
      el("span", { className: "rank" }, String(player.rank)),
      el("div", {},
        el("h2", {}, el("a", { href: PROFILE_HASH + player.id }, player.name)),
        el("p", { className: "player-meta" }, `${player.country}, ${player.points.toLocaleString("en-AU")} points`))),
    el("div", { className: "player-about" },
      el("p", {}, player.style),
      el("dl", {}, ...facts.map(([term, detail]) => el("div", {}, el("dt", {}, term), el("dd", {}, detail))))),
    el("div", { className: "player-news" },
      el("h3", {}, "Latest news"),
      ...player.news.map(({ date, text, source }) => el("div", { className: "news-item" },
        el("p", {}, text), el("p", { className: "news-meta" }, sourceLink(source, date)))),
      el("div", { className: "actions" },
        el("a", { href: PROFILE_HASH + player.id, className: "secondary", ariaLabel: `Full profile of ${player.name}` }, "Full profile"),
        button("Quiz me on this player", "secondary", () => startSession(player.id)))));
}

const ENTRY_TYPES = [
  ["direct", "In the main draw"],
  ["wildcard", "Main draw wildcards"],
  ["qualifying", "In qualifying"],
  ["out", "Out or in doubt"],
];

function aussieRow({ name, rank, protectedRanking, warmUps, status }) {
  const events = Profile.upcoming({ schedule: warmUps }, melbourneToday()).map(({ event }) => event);
  const details = [
    status,
    protectedRanking && "Protected ranking",
    events.length && `Warming up at: ${events.join(", ")}`,
  ].filter(Boolean);
  return el("li", { className: "aussie" },
    el("span", { className: "rank" }, el("span", { className: "visually-hidden" }, "Ranked "), String(rank)),
    el("div", {},
      el("p", { className: "aussie-name" }, name),
      ...details.map((detail) => el("p", { className: "player-meta" }, detail))));
}

function aussieGroup([entry, title]) {
  const players = AUSSIES.players.filter((player) => player.entry === entry);
  if (!players.length) return null;
  const tourList = (tour, label) => {
    const tourPlayers = players.filter((player) => player.tour === tour);
    return tourPlayers.length
      ? el("div", {}, el("h3", {}, `${label} (${tourPlayers.length})`), el("ol", {}, ...tourPlayers.map(aussieRow)))
      : null;
  };
  return el("section", { className: "aussie-group" },
    el("h2", {}, title),
    el("div", { className: "aussie-tours" }, tourList("ATP", "Men"), tourList("WTA", "Women")));
}

function playersView() {
  const tourButton = (tour, label) => {
    const node = button(label, "tour", () => {
      state.tour = tour;
      render();
    });
    node.setAttribute("aria-pressed", state.tour === tour);
    return node;
  };
  const isAussies = state.tour === "AUS";
  return el("div", { className: "players" },
    el("div", { className: "players-top" },
      el("div", {},
        el("h1", {}, isAussies ? "Australians at the AO" : "The top 10"),
        isAussies
          ? el("p", {}, `Singles players, with entry list rankings from ${AUSSIES.rankingsDate}.`)
          : el("p", {}, `Rankings from ${DATA.rankingsDate}. `, sourceLink(DATA.rankingsSource))),
      el("div", { className: "tours", role: "group", ariaLabel: "Tour" }, tourButton("ATP", "Men (ATP)"), tourButton("WTA", "Women (WTA)"), tourButton("AUS", "Australians"))),
    ...(isAussies
      ? [...ENTRY_TYPES.map(aussieGroup), el("p", { className: "aussie-sources" }, ...AUSSIES.sources.flatMap(({ label, url }) => [sourceLink(url, label), " "]))]
      : [el("ol", {}, ...DATA.players.filter(({ tour }) => tour === state.tour).map(playerRow))]));
}

// Finals

function finalRow(names, side, sets, loserLabel = names.length > 1 ? "Runners-up" : "Runner-up") {
  const isWinner = side === 0;
  return el("tr", { className: isWinner ? "final-winner" : "" },
    el("th", { scope: "row" },
      ...names.map((name) => el("span", { className: "final-name" }, name)),
      el("span", { className: "final-outcome" }, isWinner ? "Won" : loserLabel)),
    ...sets.map(({ games, tiebreak }) => {
      const wonSet = games[side] > games[1 - side];
      return el("td", { className: wonSet ? "set-won" : "" }, String(games[side]),
        tiebreak !== null && !wonSet ? el("sup", {}, el("span", { className: "visually-hidden" }, " tiebreak "), String(tiebreak)) : null);
    }));
}

function scoreTable(caption, winners, losers, score, loserLabel) {
  const sets = score ? Finals.parseScore(score) : [];
  return el("table", {},
    el("caption", { className: "visually-hidden" }, caption),
    el("thead", { className: "visually-hidden" }, el("tr", {},
      el("th", { scope: "col" }, "Player"),
      ...sets.map(({ isMatchTiebreak }, index) => el("th", { scope: "col" }, isMatchTiebreak ? "Match tiebreak" : `Set ${index + 1}`)))),
    el("tbody", {}, finalRow(winners, 0, sets), finalRow(losers, 1, sets, loserLabel)));
}

const finalCard = ({ event, winners, runnersUp, score }) =>
  el("section", { className: "final" }, el("h2", {}, event), scoreTable(`${event} final`, winners, runnersUp, score));

function finalsView() {
  const heading = el("h1", { ariaLive: "polite" });
  const results = el("div", { className: "finals-list" });
  const source = el("p", { className: "news-meta" });
  const yearButtons = FINALS.map(({ year }) => button(String(year), "year", () => showYear(year)));
  const showYear = (year) => {
    const tournament = FINALS.find((entry) => entry.year === year);
    state.finalsYear = year;
    heading.textContent = `Australian Open ${year} finals`;
    results.replaceChildren(...tournament.finals.map(finalCard));
    source.replaceChildren("Small numbers are the points the set's loser won in a tiebreak. Mixed doubles plays a first-to-10 tiebreak instead of a third set. ", sourceLink(tournament.source));
    yearButtons.forEach((node) => node.setAttribute("aria-pressed", node.textContent === String(year)));
  };
  showYear(state.finalsYear);
  return el("div", { className: "finals" }, heading,
    el("div", { className: "years", role: "group", ariaLabel: "Year" }, ...yearButtons),
    results, source);
}

// Scores

const matchLabel = ({ event, round }) => [event, round].filter(Boolean).join(", ");
const sideNames = (names) => names.join(" and ");

function resultCard(match) {
  const [winners, losers] = match.sides;
  return el("section", { className: "final" },
    el("h3", {}, matchLabel(match)),
    scoreTable(`${sideNames(winners)} beat ${sideNames(losers)}`, winners, losers, match.score, match.ending ?? "Lost"));
}

function scheduledMatch(match) {
  const { sides: [first, second], time, court } = match;
  return el("li", {},
    el("span", { className: "event-date" }, time ?? "Time to come"),
    el("div", {},
      el("strong", {}, `${sideNames(first)} v ${sideNames(second)}`),
      el("p", {}, [matchLabel(match), court].filter(Boolean).join(". "))));
}

function matchDay({ date, title, summary, source, matches }) {
  const finished = matches.filter(Matches.isFinished);
  const toPlay = matches.filter((match) => !Matches.isFinished(match));
  const isPast = date < melbourneToday();
  return [
    el("div", {}, el("h2", {}, `${formatDate(date, { weekday: "long", day: "numeric", month: "long" })}: ${title}`), summary ? el("p", {}, summary) : null),
    toPlay.length ? el("section", { className: "schedule" },
      el("h3", {}, isPast ? "Result to come" : "To play"),
      el("ol", {}, ...toPlay.map(scheduledMatch))) : null,
    finished.length ? el("section", {}, el("h3", {}, "Results"), el("div", { className: "finals-list" }, ...finished.map(resultCard))) : null,
    el("p", { className: "news-meta" }, "A selection of the day's matches, in Melbourne time. ", sourceLink(source, "Full list")),
  ].filter(Boolean);
}

function scoresView() {
  const content = el("div", { className: "match-day", ariaLive: "polite" });
  const dayButtons = MATCH_DAYS.map((day) => {
    const node = button(formatDate(day.date, { weekday: "short", day: "numeric" }), "year", () => showDay(day));
    node.dataset.date = day.date;
    return node;
  });
  const showDay = (day) => {
    state.matchDate = day.date;
    content.replaceChildren(...matchDay(day));
    dayButtons.forEach((node) => node.setAttribute("aria-pressed", node.dataset.date === day.date));
  };
  showDay(MATCH_DAYS.find(({ date }) => date === state.matchDate) ?? Matches.currentDay(MATCH_DAYS, melbourneToday()));
  return el("div", { className: "scores" },
    el("div", {}, el("h1", {}, "Scores and schedule"), el("p", {}, `Updated once a day. Last updated ${DATA.lastUpdated}.`)),
    el("div", { className: "years", role: "group", ariaLabel: "Day" }, ...dayButtons),
    content);
}

// Saved questions

function savedItem(entry, onToggle) {
  return el("li", { className: "saved-item" },
    el("div", {},
      el("h2", {}, entry.text),
      el("p", { className: "saved-answer" }, entry.answer),
      el("p", {}, entry.why),
      el("p", { className: "news-meta" }, `Saved ${new Date(entry.savedAt).toLocaleDateString("en-AU", { day: "numeric", month: "long", year: "numeric" })}. `, sourceLink(entry.source))),
    saveButton(entry, onToggle));
}

function savedView() {
  const heading = el("h1", {}, "Saved questions");
  if (!state.saved.length) {
    return el("div", { className: "saved" }, heading,
      el("p", {}, "Nothing saved yet. After you answer a question, choose Save to keep it here with its answer."),
      button("Start a quiz", "primary", () => show("play")));
  }
  const status = el("p", { role: "status" });
  const list = el("ol", {});
  const updateStatus = (query) => {
    const count = state.saved.length;
    status.textContent = query.trim() ? `${Saved.search(state.saved, query).length} of ${count} match` : `${count} saved on this device`;
  };
  // An unsaved question stays listed until the next search or visit, so it can be saved again.
  const update = (query) => {
    updateStatus(query);
    list.replaceChildren(...Saved.search(state.saved, query).map((entry) => savedItem(entry, () => updateStatus(query))));
  };
  update("");
  return el("div", { className: "saved" }, heading,
    el("label", { className: "search" }, "Search",
      el("input", { type: "search", autocomplete: "off", oninput: ({ target }) => update(target.value) })),
    status, list);
}

// Player profile

const RESULT_NAMES = { W: "Won", F: "Final", SF: "Semi", QF: "Quarter", "-": "–" };

const definitionList = (rows) =>
  el("dl", {}, ...rows.filter(([, detail]) => detail).map(([term, detail]) => el("div", {}, el("dt", {}, term), el("dd", {}, detail))));

function formatRange(from, to) {
  const end = formatDate(to, { day: "numeric", month: "short" });
  if (from === to) return end;
  return `${formatDate(from, from.slice(0, 7) === to.slice(0, 7) ? { day: "numeric" } : { day: "numeric", month: "short" })}–${end}`;
}

function schedulePanel(player, profile) {
  const today = melbourneToday();
  const events = Profile.upcoming(profile, today).map(({ from, to, event, detail, source }) =>
    el("li", {},
      el("span", { className: "event-date" }, formatRange(from, to)),
      el("div", {}, el("strong", {}, event), el("p", {}, detail), sourceLink(source))));
  const drawDate = DATA.keyDates.find(({ text }) => text.startsWith("Main draw announced")).date;
  const openMatches = Matches.forPlayer(MATCH_DAYS, player.name).filter(({ date }) => date >= DATA.tournamentStart).map((match) => {
    const opponents = sideNames(match.sides.find((names) => !names.includes(player.name)));
    const result = match.sides[0].includes(player.name) ? "Beat" : "Lost to";
    return el("li", {},
      el("span", { className: "event-date" }, formatRange(match.date, match.date)),
      el("div", {},
        el("strong", {}, Matches.isFinished(match) ? `${result} ${opponents}` : `Plays ${opponents}`),
        el("p", {}, [matchLabel(match), match.score?.replaceAll("-", "–"), match.ending, match.time].filter(Boolean).join(". "))));
  });
  const start = el("li", { className: "event-main" },
    el("span", { className: "event-date" }, formatDate(DATA.tournamentStart, { day: "numeric", month: "short" })),
    el("div", {}, el("strong", {}, "Australian Open begins"),
      today <= drawDate ? el("p", {}, `Match times and opponents aren't known until the draw on ${formatDate(drawDate, { day: "numeric", month: "long" })}.`) : null));
  return el("section", { className: "schedule" },
    el("h2", {}, "The road to Melbourne"),
    profile.out ? el("p", {}, profile.out) : el("ol", {}, ...(openMatches.length ? openMatches : [...events, start])));
}

function slamTable(profile) {
  const rows = Profile.slamRows(profile).map(({ year, results }, index) =>
    el("tr", { hidden: index >= RECENT_YEARS },
      el("th", { scope: "row" }, String(year)),
      ...results.map((result) => el("td", { className: `result-${Profile.resultKind(result)}` }, RESULT_NAMES[result] ?? result))));
  const table = el("table", { className: "slams" },
    el("thead", {}, el("tr", {}, ...["Year", "Australian", "French", "Wimbledon", "US"].map((name) => el("th", { scope: "col" }, name)))),
    el("tbody", {}, ...rows));
  const showAll = button("Show earlier years", "quiet", () => {
    rows.forEach((row) => { row.hidden = false; });
    showAll.remove();
  });
  return el("section", { className: "slam-results" },
    el("h2", {}, "Grand Slam results"),
    table,
    el("p", { className: "news-meta" }, "1R to 4R is the round they lost in. Q means qualifying."),
    rows.length > RECENT_YEARS ? showAll : null);
}

function profileView() {
  const player = DATA.players.find(({ id }) => id === state.profileId);
  const profile = PROFILES[player.id];
  const neighbour = (step, label) => {
    const other = DATA.players.find(({ tour, rank }) => tour === player.tour && rank === player.rank + step);
    return other ? el("a", { href: PROFILE_HASH + other.id }, `${label}: ${other.name}`) : null;
  };
  const defending = Profile.pointsToDefend(player.tour, profile, DEFENDING_YEAR);
  return el("article", { className: "profile" },
    button("All players", "quiet", showPlayerList),
    el("header", { className: "profile-top" },
      el("span", { className: "rank" }, String(player.rank)),
      el("div", {},
        el("h1", { id: "profile-name", tabIndex: -1 }, player.name),
        el("p", {}, `${player.country}, ${player.points.toLocaleString("en-AU")} points`),
        el("p", { className: "profile-style" }, player.style),
        button("Quiz me on this player", "primary", () => startSession(player.id)))),
    el("div", { className: "profile-body" },
      el("div", { className: "profile-main" },
        el("section", {}, el("h2", {}, "At the Australian Open"), definitionList([
          ["Best result", `${player.ao.result} (${player.ao.years})`],
          ["Win–loss", profile.aoRecord],
          ["Points to defend", profile.out ? null : `${defending.toLocaleString("en-AU")} from ${DEFENDING_YEAR}`],
        ])),
        slamTable(profile),
        el("section", {}, el("h2", {}, "Worth knowing"), el("ul", {}, ...profile.facts.map((fact) => el("li", {}, fact)))),
        el("section", {}, el("h2", {}, "Latest news"),
          ...player.news.map(({ date, text, source }) => el("div", { className: "news-item" },
            el("p", {}, text), el("p", { className: "news-meta" }, sourceLink(source, date)))))),
      el("div", { className: "profile-side" },
        schedulePanel(player, profile),
        el("section", {}, el("h2", {}, "Career"), definitionList([
          ["Titles", `${player.titles}, including ${player.majors} major${player.majors === 1 ? "" : "s"}`],
          ["2026 win–loss", profile.season],
          ["2026 titles", profile.titles2026.join(", ")],
          ["Highest rank", `No. ${profile.highRank.rank}, first in ${profile.highRank.date}`],
          ["Turned pro", String(profile.turnedPro)],
          ["Coach", player.coach],
        ])),
        el("section", {}, el("h2", {}, "The basics"), definitionList([
          ["Age", String(Profile.age(profile.birthDate, new Date()))],
          ["Born", profile.birthplace],
          ["Lives in", profile.base],
          ["Height", player.height],
          ["Plays", player.plays],
        ]), sourceLink(player.source)))),
    el("nav", { className: "profile-nav", ariaLabel: "Other players" }, neighbour(-1, "Previous"), neighbour(1, "Next")));
}

function showPlayerList() {
  const { profileId } = state;
  show("players");
  document.getElementById(`row-${profileId}`).scrollIntoView({ block: "center" });
}

function openFromHash() {
  const id = window.location.hash.slice(PROFILE_HASH.length);
  const player = window.location.hash.startsWith(PROFILE_HASH) && DATA.players.find((candidate) => candidate.id === id);
  if (!player) return state.profileId ? showPlayerList() : undefined;
  state.view = "players";
  state.tour = player.tour;
  state.profileId = player.id;
  render();
  window.scrollTo(0, 0);
  document.getElementById("profile-name").focus({ preventScroll: true });
}

window.addEventListener("hashchange", openFromHash);

document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => show(link.dataset.view));
});

document.addEventListener("keydown", (event) => {
  const { session, view } = state;
  if (view !== "play" || !session || session.picked || session.match.winner !== null) return;
  if (event.metaKey || event.ctrlKey || event.altKey) return;
  const option = session.options[Number(event.key) - 1];
  if (option) answer(option);
});

// Phones keep an installed app open for days, so reload it for fresh news between matches.
document.addEventListener("visibilitychange", () => {
  const isOld = Date.now() - loadedAt > REFRESH_AFTER_MS;
  if (document.visibilityState === "visible" && isOld && !state.session && navigator.onLine) window.location.reload();
});

if ("serviceWorker" in navigator && window.location.protocol.startsWith("http")) {
  navigator.serviceWorker.register("sw.js");
}

document.getElementById("footer").textContent =
  `Facts and news last updated ${DATA.lastUpdated}. A fan project, not affiliated with Tennis Australia or the Australian Open.`;

render();
openFromHash();
