const OPENING_WEEK = "https://ausopen.com/articles/news/ao-opening-week-alcaraz-rybakina-headline-blockbuster-charity-matches";

// One entry per day, oldest first. Times are Melbourne time, like "7:00 pm" or "Not before 7:00 pm".
// A match without a score is still to play. Once it has one, list the winning side first and write the score from its side.
// Set ending to "Retired" if the match stopped early, or "Walkover" if it was never played (then leave out the score).
const MATCH_DAYS = [
  {
    date: "2027-01-12", title: "Opening Week", source: OPENING_WEEK,
    summary: "Elina Svitolina also plays a charity match, with her opponent to come.",
    matches: [
      { event: "Charity match", sides: [["Carlos Alcaraz"], ["Casper Ruud"]] },
      { event: "Charity match", sides: [["Alexander Zverev"], ["Ben Shelton"]] },
    ],
  },
  {
    date: "2027-01-13", title: "Opening Week", source: OPENING_WEEK,
    summary: "It's also the day of the 1 Point Slam, with Alcaraz, Gauff and Osaka taking part.",
    matches: [
      { event: "Charity match", sides: [["Elena Rybakina"], ["Alexandra Eala"]] },
    ],
  },
  {
    date: "2027-01-14", title: "Opening Week", source: OPENING_WEEK,
    summary: "The main draw is announced today.",
    matches: [
      { event: "Charity match", sides: [["Stefanos Tsitsipas"], ["Flavio Cobolli"]] },
      { event: "Charity match", sides: [["Carlos Alcaraz"], ["Alex de Minaur"]] },
    ],
  },
  {
    date: "2027-01-15", title: "Opening Week", source: OPENING_WEEK,
    summary: "Rafael Jódar and Alexandra Eala also feature in the Future Stars Showdown.",
    matches: [
      { event: "Charity match", sides: [["Frances Tiafoe"], ["Arthur Fils"]] },
    ],
  },
];

if (typeof module !== "undefined") module.exports = MATCH_DAYS;
