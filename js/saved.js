const Saved = (() => {
  const has = (saved, id) => saved.some((entry) => entry.id === id);

  // Keeps a full copy, so an entry survives the question later changing or being removed.
  const add = (saved, { id, category, text, answer, why, source }, now) =>
    has(saved, id) ? saved : [{ id, category, text, answer, why, source, savedAt: now }, ...saved];

  const remove = (saved, id) => saved.filter((entry) => entry.id !== id);

  // Ignores case and accents, so "Swiatek" finds "Świątek".
  const simplify = (text) => text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

  function search(saved, query) {
    const words = simplify(query).split(/\s+/).filter(Boolean);
    return saved.filter(({ text, answer, why }) => {
      const content = simplify(`${text} ${answer} ${why}`);
      return words.every((word) => content.includes(word));
    });
  }

  return { has, add, remove, search };
})();

if (typeof module !== "undefined") module.exports = Saved;
