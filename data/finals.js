// Newest first. Scores are from the winner's side, with match tiebreaks in square brackets.
const FINALS = [
  {
    year: 2026,
    source: "https://en.wikipedia.org/wiki/2026_Australian_Open",
    finals: [
      { event: "Men's singles", winners: ["Carlos Alcaraz"], runnersUp: ["Novak Djokovic"], score: "2-6 6-2 6-3 7-5" },
      { event: "Women's singles", winners: ["Elena Rybakina"], runnersUp: ["Aryna Sabalenka"], score: "6-4 4-6 6-4" },
      { event: "Men's doubles", winners: ["Christian Harrison", "Neal Skupski"], runnersUp: ["Jason Kubler", "Marc Polmans"], score: "7-6(7-4) 6-4" },
      { event: "Women's doubles", winners: ["Elise Mertens", "Zhang Shuai"], runnersUp: ["Anna Danilina", "Aleksandra Krunić"], score: "7-6(7-4) 6-4" },
      { event: "Mixed doubles", winners: ["Olivia Gadecki", "John Peers"], runnersUp: ["Kristina Mladenovic", "Manuel Guinard"], score: "4-6 6-3 [10-8]" },
    ],
  },
  {
    year: 2025,
    source: "https://en.wikipedia.org/wiki/2025_Australian_Open",
    finals: [
      { event: "Men's singles", winners: ["Jannik Sinner"], runnersUp: ["Alexander Zverev"], score: "6-3 7-6(7-4) 6-3" },
      { event: "Women's singles", winners: ["Madison Keys"], runnersUp: ["Aryna Sabalenka"], score: "6-3 2-6 7-5" },
      { event: "Men's doubles", winners: ["Harri Heliövaara", "Henry Patten"], runnersUp: ["Simone Bolelli", "Andrea Vavassori"], score: "6-7(16-18) 7-6(7-5) 6-3" },
      { event: "Women's doubles", winners: ["Kateřina Siniaková", "Taylor Townsend"], runnersUp: ["Hsieh Su-wei", "Jeļena Ostapenko"], score: "6-2 6-7(4-7) 6-3" },
      { event: "Mixed doubles", winners: ["Olivia Gadecki", "John Peers"], runnersUp: ["Kimberly Birrell", "John-Patrick Smith"], score: "3-6 6-4 [10-6]" },
    ],
  },
  {
    year: 2024,
    source: "https://en.wikipedia.org/wiki/2024_Australian_Open",
    finals: [
      { event: "Men's singles", winners: ["Jannik Sinner"], runnersUp: ["Daniil Medvedev"], score: "3-6 3-6 6-4 6-4 6-3" },
      { event: "Women's singles", winners: ["Aryna Sabalenka"], runnersUp: ["Zheng Qinwen"], score: "6-3 6-2" },
      { event: "Men's doubles", winners: ["Rohan Bopanna", "Matthew Ebden"], runnersUp: ["Simone Bolelli", "Andrea Vavassori"], score: "7-6(7-0) 7-5" },
      { event: "Women's doubles", winners: ["Hsieh Su-wei", "Elise Mertens"], runnersUp: ["Lyudmyla Kichenok", "Jeļena Ostapenko"], score: "6-1 7-5" },
      { event: "Mixed doubles", winners: ["Hsieh Su-wei", "Jan Zieliński"], runnersUp: ["Desirae Krawczyk", "Neal Skupski"], score: "6-7(5-7) 6-4 [11-9]" },
    ],
  },
  {
    year: 2023,
    source: "https://en.wikipedia.org/wiki/2023_Australian_Open",
    finals: [
      { event: "Men's singles", winners: ["Novak Djokovic"], runnersUp: ["Stefanos Tsitsipas"], score: "6-3 7-6(7-4) 7-6(7-5)" },
      { event: "Women's singles", winners: ["Aryna Sabalenka"], runnersUp: ["Elena Rybakina"], score: "4-6 6-3 6-4" },
      { event: "Men's doubles", winners: ["Rinky Hijikata", "Jason Kubler"], runnersUp: ["Hugo Nys", "Jan Zieliński"], score: "6-4 7-6(7-4)" },
      { event: "Women's doubles", winners: ["Barbora Krejčíková", "Kateřina Siniaková"], runnersUp: ["Shuko Aoyama", "Ena Shibahara"], score: "6-4 6-3" },
      { event: "Mixed doubles", winners: ["Luisa Stefani", "Rafael Matos"], runnersUp: ["Sania Mirza", "Rohan Bopanna"], score: "7-6(7-2) 6-2" },
    ],
  },
  {
    year: 2022,
    source: "https://en.wikipedia.org/wiki/2022_Australian_Open",
    finals: [
      { event: "Men's singles", winners: ["Rafael Nadal"], runnersUp: ["Daniil Medvedev"], score: "2-6 6-7(5-7) 6-4 6-4 7-5" },
      { event: "Women's singles", winners: ["Ashleigh Barty"], runnersUp: ["Danielle Collins"], score: "6-3 7-6(7-2)" },
      { event: "Men's doubles", winners: ["Nick Kyrgios", "Thanasi Kokkinakis"], runnersUp: ["Matthew Ebden", "Max Purcell"], score: "7-5 6-4" },
      { event: "Women's doubles", winners: ["Barbora Krejčíková", "Kateřina Siniaková"], runnersUp: ["Anna Danilina", "Beatriz Haddad Maia"], score: "6-7(3-7) 6-4 6-4" },
      { event: "Mixed doubles", winners: ["Kristina Mladenovic", "Ivan Dodig"], runnersUp: ["Jaimee Fourlis", "Jason Kubler"], score: "6-3 6-4" },
    ],
  },
  {
    year: 2021,
    source: "https://en.wikipedia.org/wiki/2021_Australian_Open",
    finals: [
      { event: "Men's singles", winners: ["Novak Djokovic"], runnersUp: ["Daniil Medvedev"], score: "7-5 6-2 6-2" },
      { event: "Women's singles", winners: ["Naomi Osaka"], runnersUp: ["Jennifer Brady"], score: "6-4 6-3" },
      { event: "Men's doubles", winners: ["Filip Polášek", "Ivan Dodig"], runnersUp: ["Rajeev Ram", "Joe Salisbury"], score: "6-3 6-4" },
      { event: "Women's doubles", winners: ["Elise Mertens", "Aryna Sabalenka"], runnersUp: ["Barbora Krejčíková", "Kateřina Siniaková"], score: "6-2 6-3" },
      { event: "Mixed doubles", winners: ["Barbora Krejčíková", "Rajeev Ram"], runnersUp: ["Samantha Stosur", "Matthew Ebden"], score: "6-2 6-1" },
    ],
  },
  {
    year: 2020,
    source: "https://en.wikipedia.org/wiki/2020_Australian_Open",
    finals: [
      { event: "Men's singles", winners: ["Novak Djokovic"], runnersUp: ["Dominic Thiem"], score: "6-4 4-6 2-6 6-3 6-4" },
      { event: "Women's singles", winners: ["Sofia Kenin"], runnersUp: ["Garbiñe Muguruza"], score: "4-6 6-2 6-2" },
      { event: "Men's doubles", winners: ["Rajeev Ram", "Joe Salisbury"], runnersUp: ["Max Purcell", "Luke Saville"], score: "6-4 6-2" },
      { event: "Women's doubles", winners: ["Tímea Babos", "Kristina Mladenovic"], runnersUp: ["Hsieh Su-wei", "Barbora Strýcová"], score: "6-2 6-1" },
      { event: "Mixed doubles", winners: ["Barbora Krejčíková", "Nikola Mektić"], runnersUp: ["Bethanie Mattek-Sands", "Jamie Murray"], score: "5-7 6-4 [10-1]" },
    ],
  },
  {
    year: 2019,
    source: "https://en.wikipedia.org/wiki/2019_Australian_Open",
    finals: [
      { event: "Men's singles", winners: ["Novak Djokovic"], runnersUp: ["Rafael Nadal"], score: "6-3 6-2 6-3" },
      { event: "Women's singles", winners: ["Naomi Osaka"], runnersUp: ["Petra Kvitová"], score: "7-6(7-2) 5-7 6-4" },
      { event: "Men's doubles", winners: ["Pierre-Hugues Herbert", "Nicolas Mahut"], runnersUp: ["Henri Kontinen", "John Peers"], score: "6-4 7-6(7-1)" },
      { event: "Women's doubles", winners: ["Samantha Stosur", "Zhang Shuai"], runnersUp: ["Tímea Babos", "Kristina Mladenovic"], score: "6-3 6-4" },
      { event: "Mixed doubles", winners: ["Barbora Krejčíková", "Rajeev Ram"], runnersUp: ["Astra Sharma", "John-Patrick Smith"], score: "7-6(7-3) 6-1" },
    ],
  },
  {
    year: 2018,
    source: "https://en.wikipedia.org/wiki/2018_Australian_Open",
    finals: [
      { event: "Men's singles", winners: ["Roger Federer"], runnersUp: ["Marin Čilić"], score: "6-2 6-7(5-7) 6-3 3-6 6-1" },
      { event: "Women's singles", winners: ["Caroline Wozniacki"], runnersUp: ["Simona Halep"], score: "7-6(7-2) 3-6 6-4" },
      { event: "Men's doubles", winners: ["Oliver Marach", "Mate Pavić"], runnersUp: ["Juan Sebastián Cabal", "Robert Farah"], score: "6-4 6-4" },
      { event: "Women's doubles", winners: ["Tímea Babos", "Kristina Mladenovic"], runnersUp: ["Ekaterina Makarova", "Elena Vesnina"], score: "6-4 6-3" },
      { event: "Mixed doubles", winners: ["Gabriela Dabrowski", "Mate Pavić"], runnersUp: ["Tímea Babos", "Rohan Bopanna"], score: "2-6 6-4 [11-9]" },
    ],
  },
  {
    year: 2017,
    source: "https://en.wikipedia.org/wiki/2017_Australian_Open",
    finals: [
      { event: "Men's singles", winners: ["Roger Federer"], runnersUp: ["Rafael Nadal"], score: "6-4 3-6 6-1 3-6 6-3" },
      { event: "Women's singles", winners: ["Serena Williams"], runnersUp: ["Venus Williams"], score: "6-4 6-4" },
      { event: "Men's doubles", winners: ["Henri Kontinen", "John Peers"], runnersUp: ["Bob Bryan", "Mike Bryan"], score: "7-5 7-5" },
      { event: "Women's doubles", winners: ["Bethanie Mattek-Sands", "Lucie Šafářová"], runnersUp: ["Andrea Hlaváčková", "Peng Shuai"], score: "6-7(4-7) 6-3 6-3" },
      { event: "Mixed doubles", winners: ["Abigail Spears", "Juan Sebastián Cabal"], runnersUp: ["Sania Mirza", "Ivan Dodig"], score: "6-2 6-4" },
    ],
  },
];

if (typeof module !== "undefined") module.exports = FINALS;
