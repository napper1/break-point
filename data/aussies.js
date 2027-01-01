const UNITED_CUP = { event: "United Cup", to: "2027-01-10" };
const BRISBANE = { event: "Brisbane International", to: "2027-01-10" };
const BRISBANE_QUALIFYING = { event: "Brisbane qualifying", to: "2027-01-10" };
const HONG_KONG_QUALIFYING = { event: "Hong Kong qualifying", to: "2027-01-10" };
const ADELAIDE = { event: "Adelaide International", to: "2027-01-16" };
const HOBART = { event: "Hobart International", to: "2027-01-16" };

const ENTRY_LISTS = "https://www.crushrushnews.com/2026/12/";

// Australians in the singles. Men first, then women, in ranking order within each entry type.
// Set entry to "direct", "wildcard", "qualifying" or "out". Use "out" for anyone withdrawn or in doubt, and explain in status.
// Add a status once they play, like "Through to the second round" or "Lost in the first round".
// Set protectedRanking to true if they entered on a protected (ATP) or special (WTA) ranking.
const AUSSIES = {
  rankingsDate: "November 2026",
  sources: [
    { label: "Men's main draw", url: ENTRY_LISTS + "08/australian-open-2027-mens-entry-list/" },
    { label: "Women's main draw", url: ENTRY_LISTS + "10/australian-open-2027-womens-singles-entry-list/" },
    { label: "Men's qualifying", url: ENTRY_LISTS + "23/2027-australian-open-mens-qualifying-entry-list/" },
    { label: "Women's qualifying", url: ENTRY_LISTS + "23/2027-australian-open-womens-qualifying-entry-list/" },
  ],
  players: [
    { name: "Alex de Minaur", tour: "ATP", rank: 11, entry: "direct", warmUps: [BRISBANE] },
    { name: "Rinky Hijikata", tour: "ATP", rank: 58, entry: "direct", warmUps: [UNITED_CUP, ADELAIDE] },
    { name: "James Duckworth", tour: "ATP", rank: 83, entry: "direct", warmUps: [BRISBANE] },
    { name: "Thanasi Kokkinakis", tour: "ATP", rank: 84, protectedRanking: true, entry: "direct", warmUps: [ADELAIDE] },
    { name: "Adam Walton", tour: "ATP", rank: 99, entry: "direct", warmUps: [BRISBANE] },
    { name: "Dane Sweeny", tour: "ATP", rank: 123, entry: "wildcard", warmUps: [BRISBANE_QUALIFYING] },
    { name: "Alexei Popyrin", tour: "ATP", rank: 129, entry: "wildcard", warmUps: [BRISBANE] },
    { name: "Tristan Schoolkate", tour: "ATP", rank: 143, entry: "wildcard", warmUps: [] },
    { name: "Matthew Dellavedova", tour: "ATP", rank: 224, entry: "wildcard", warmUps: [] },
    { name: "Cruz Hewitt", tour: "ATP", rank: 328, entry: "wildcard", warmUps: [ADELAIDE] },
    { name: "Christopher O'Connell", tour: "ATP", rank: 118, entry: "qualifying", warmUps: [HONG_KONG_QUALIFYING] },
    { name: "Bernard Tomic", tour: "ATP", rank: 176, entry: "qualifying", warmUps: [] },
    { name: "Alex Bolt", tour: "ATP", rank: 217, entry: "qualifying", warmUps: [UNITED_CUP] },
    { name: "Omar Jasika", tour: "ATP", rank: 250, entry: "qualifying", warmUps: [] },
    { name: "Philip Sekulic", tour: "ATP", rank: 301, entry: "qualifying", warmUps: [] },
    { name: "James McCabe", tour: "ATP", rank: 306, entry: "qualifying", warmUps: [] },
    { name: "Jake Delaney", tour: "ATP", rank: 353, entry: "qualifying", warmUps: [] },
    { name: "Edward Winter", tour: "ATP", rank: 392, entry: "qualifying", warmUps: [] },
    { name: "Enzo Aguiard", tour: "ATP", rank: 401, entry: "qualifying", warmUps: [] },
    { name: "Casey Hoole", tour: "ATP", rank: 595, entry: "qualifying", warmUps: [] },
    { name: "Max Purcell", tour: "ATP", rank: 614, entry: "qualifying", warmUps: [] },

    { name: "Talia Gibson", tour: "WTA", rank: 36, entry: "direct", warmUps: [UNITED_CUP] },
    { name: "Kimberly Birrell", tour: "WTA", rank: 47, entry: "direct", warmUps: [] },
    { name: "Daria Kasatkina", tour: "WTA", rank: 75, entry: "direct", warmUps: [] },
    { name: "Maya Joint", tour: "WTA", rank: 92, entry: "direct", warmUps: [BRISBANE, HOBART] },
    { name: "Taylah Preston", tour: "WTA", rank: 95, entry: "direct", warmUps: [BRISBANE, HOBART] },
    { name: "Emerson Jones", tour: "WTA", rank: 133, entry: "wildcard", warmUps: [BRISBANE, HOBART] },
    { name: "Maddison Inglis", tour: "WTA", rank: 138, entry: "wildcard", warmUps: [] },
    { name: "Storm Hunter", tour: "WTA", rank: 164, entry: "wildcard", warmUps: [ADELAIDE] },
    { name: "Elena Micic", tour: "WTA", rank: 288, entry: "wildcard", warmUps: [] },
    { name: "Ajla Tomljanovic", tour: "WTA", rank: 147, entry: "qualifying", warmUps: [] },
    { name: "Daria Saville", tour: "WTA", rank: 157, protectedRanking: true, entry: "qualifying", warmUps: [UNITED_CUP] },
    { name: "Astra Sharma", tour: "WTA", rank: 177, protectedRanking: true, entry: "qualifying", warmUps: [] },
    { name: "Olivia Gadecki", tour: "WTA", rank: 223, protectedRanking: true, entry: "qualifying", warmUps: [] },
    { name: "Lizette Cabrera", tour: "WTA", rank: 300, entry: "qualifying", warmUps: [] },
    { name: "Tahlia Kokkinis", tour: "WTA", rank: 474, entry: "qualifying", warmUps: [] },
    { name: "Alana Subasic", tour: "WTA", rank: 491, entry: "qualifying", warmUps: [] },
    { name: "Mia Wan", tour: "WTA", rank: 637, entry: "qualifying", warmUps: [] },
    { name: "Melisa Ercan", tour: "WTA", rank: 644, entry: "qualifying", warmUps: [] },
    { name: "Belle Thompson", tour: "WTA", rank: 668, entry: "qualifying", warmUps: [] },
    { name: "Tina Nadine Smith", tour: "WTA", rank: 848, entry: "qualifying", warmUps: [] },
    { name: "Renee Alame", tour: "WTA", rank: 1115, entry: "qualifying", warmUps: [] },
  ],
};

if (typeof module !== "undefined") module.exports = AUSSIES;
