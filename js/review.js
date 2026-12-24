const Review = (() => {
  const DAY = 24 * 60 * 60 * 1000;
  const INTERVAL_DAYS = [0, 1, 3, 7, 14, 30];
  const LEARNED_BOX = 2;
  const REPEAT_GAP = 4;

  function record(progress, id, correct, now) {
    const lastBox = INTERVAL_DAYS.length - 1;
    const box = correct ? Math.min((progress[id]?.box ?? 0) + 1, lastBox) : 0;
    return { ...progress, [id]: { box, due: now + INTERVAL_DAYS[box] * DAY } };
  }

  const isDue = (progress, id, now) => id in progress && progress[id].due <= now;
  const isLearned = (progress, id) => (progress[id]?.box ?? 0) >= LEARNED_BOX;

  const randomItem = (items, random) => items[Math.floor(random() * items.length)];

  // Picks a category first so that large categories don't crowd out small ones.
  function randomQuestion(questions, random) {
    const category = randomItem([...new Set(questions.map((question) => question.category))], random);
    return randomItem(questions.filter((question) => question.category === category), random);
  }

  function matchDifficulty(questions, wantHard, asked, isWaiting) {
    const suitable = questions.filter((question) =>
      wantHard ? question.level === 3 && !asked.includes(question.id) : question.level < 3 || isWaiting(question));
    return suitable.length ? suitable : questions;
  }

  function next({ questions, progress, asked, wantHard, now, random = Math.random }) {
    const isWaiting = ({ id }) => isDue(progress, id, now);
    const recent = asked.slice(-REPEAT_GAP);
    const rested = questions.filter(({ id }) => !recent.includes(id));
    const candidates = matchDifficulty(rested, wantHard, asked, isWaiting);

    const due = candidates.filter(isWaiting);
    if (due.length) return randomQuestion(due, random);

    const unseen = candidates.filter(({ id }) => !(id in progress));
    if (unseen.length) return randomQuestion(unseen, random);

    const fresh = candidates.filter(({ id }) => !asked.includes(id));
    return (fresh.length ? fresh : candidates)
      .reduce((soonest, question) => (progress[question.id].due < progress[soonest.id].due ? question : soonest));
  }

  return { record, isDue, isLearned, next };
})();

if (typeof module !== "undefined") module.exports = Review;
