const WIKI = "https://en.wikipedia.org/wiki/";
const AO = WIKI + "Australian_Open";
const AO_NEWS = "https://ausopen.com/articles/news/";
const UP_TO_DATE = "https://tennisuptodate.com/";
const AO_2027 = WIKI + "2027_Australian_Open";
const ATP_2026 = WIKI + "2026_ATP_Tour";
const WTA_2026 = WIKI + "2026_WTA_Tour";
const AO_2026_MEN = WIKI + "2026_Australian_Open_%E2%80%93_Men%27s_singles";
const AO_2026_WOMEN = WIKI + "2026_Australian_Open_%E2%80%93_Women%27s_singles";
const SCORING = WIKI + "Tennis_scoring_system";
const COURT = WIKI + "Tennis_court";
const GLOSSARY = WIKI + "Glossary_of_tennis_terms";
const WTA_AWARDS = "https://www.wtatennis.com/news/4623261/wta-tour-2026-player-awards-rybakina-siniakova-townsend-kostyuk-zheng-chwalinska";
const WTA_YEAR_END = "https://www.wtatennis.com/news/4610892/the-2026-year-end-rankings-wrap-milestones-movers-records-and-more";
const BRISBANE_FIELD = "https://www.tennis.com.au/brisbane-international/news/2026/12/brisbane-international-2027-full-field-announced";
const WTA_JANUARY = "https://www.yardbarker.com/tennis/articles/where_will_rybakina_sabalenka_swiatek_and_gauff_begin_2027_full_wta_schedule_before_australian_open/s1_17460_44705642";
const WILDCARDS_NOV = "https://ausopen.com/articles/news/six-wildcards-confirmed-australian-open-2027";
const WILDCARDS_DEC = "https://ausopen.com/articles/news/ao-2027-wildcards-hewitt-popyrin-hunter";
const AO_WITHDRAWALS = "https://www.tennis365.com/tennis-news/2027-australian-open-withdrawals-5-stars-out-jannik-sinner-joined-big-names";
const FILS_JODAR = "https://www.atptour.com/en/news/best-of-2026-rivalries-fils-jodar";
const FERRERO = "https://www.tennis365.com/tennis-news/ben-shelton-juan-carlos-ferrero-coaching-partnership";
const ALCARAZ_SCHEDULE = "https://www.tennis365.com/tennis-news/carlos-alcaraz-update-schedule-before-2027-australian-open";
const SABALENKA_BRISBANE = "https://www.thestar.com.my/sport/tennis/2026/12/09/tennis-sabalenka-will-chase-brisbane-hat-trick-to-begin-2027-season";
const PEGULA_COUNCIL = "https://en.tennistemple.com/actu/wta-announces-new-calendar-reform-counci/lJS7";
const DRAPER = "https://www.atptour.com/en/news/draper-december-2026-schedule-update";
const THE_SIX_RESULTS = UP_TO_DATE + "wta/the-six-exhibition-results-schedule-field-prize-money-and-format";
const SIX_KINGS = UP_TO_DATE + "atp/six-kings-slam-2026-results-schedule-field-prize-money-history-and-format";
const COBOLLI_COACH = UP_TO_DATE + "atp/seven-defeats-in-a-row-flavio-cobolli-turns-to-matteo-berrettinis-former-coach-after-dramatic-slump";
const BAGELS = UP_TO_DATE + "wta/the-bakery-has-a-new-owner-mirra-andreeva-ends-iga-swiateks-four-year-reign-as-wta-bagel-queen";
const ALCARAZ_KNEE = UP_TO_DATE + "atp/i-wont-hesitate-to-take-a-break-carlos-alcaraz-raises-knee-concerns-ahead-of-australian-open";
const LYS = UP_TO_DATE + "wta/it-breaks-my-heart-eva-lys-forced-to-miss-australian-open-after-18-consecutive-grand-slams";
const SINNER_COMEBACK = UP_TO_DATE + "atp/jannik-sinners-comeback-could-still-be-months-away-as-italian-prepares-for-lengthy-stay-in-qatar";
const THE_SIX_FINAL = "https://www.koreaherald.com/article/10980996";
const WITHDRAWAL_TRACKER = "https://www.crushrushnews.com/2026/12/20/australian-open-2027-withdrawal-tracker/";
const SWIATEK_SEASON = UP_TO_DATE + "wta/a-season-to-forget-or-a-blessing-in-disguise-iga-swiatek-explains-why-her-struggles-could-benefit-her";

// Shown under "What's changed" on the News tab, newest first. The top date is the app's "last updated" date.
const UPDATES = [
  {
    date: "2027-01-01",
    changes: [
      "The Top 10 tab is now Players, with a new list of every Australian in the singles and qualifying.",
    ],
  },
  {
    date: "2026-12-31",
    changes: [
      "Maya Joint, Taylah Preston and Emerson Jones have Brisbane International wildcards.",
      "Alcaraz has had treatment on his right knee, but there's no sign he'll miss the Australian Open.",
      "Eva Lys and Kamil Majchrzak are out of the Australian Open.",
      "Sinner may not hit a ball again until late February or March.",
      "Musetti beat Djokovic to win the Six Kings Slam in Riyadh.",
      "Andreeva beat Sabalenka to win The Six in Korea.",
      "Two new quiz questions.",
      "Rankings: no change in either top 10.",
    ],
  },
  {
    date: "2026-12-26",
    changes: [
      "Jack Draper is out of the Australian Open.",
      "Sabalenka and Świątek won their opening matches at The Six in Korea.",
      "The Six Kings Slam starts in Riyadh on 27 December, with Alcaraz, Zverev, Medvedev and Djokovic.",
      "Cobolli is reported to be adding a coach.",
      "Andreeva won the most 6–0 sets on the women's tour in 2026.",
      "New Finals tab, with every Australian Open final since 2017.",
      "Two new quiz questions.",
      "On phones, the menu is now at the bottom of the screen.",
      "Rankings: no change in either top 10.",
    ],
  },
  {
    date: "2026-12-24",
    changes: [
      "Every top 10 player now has a profile page.",
      "You can save quiz questions and search them later.",
    ],
  },
];

const DATA = {
  updates: UPDATES,
  lastUpdated: new Date(UPDATES[0].date).toLocaleDateString("en-AU", { timeZone: "UTC", day: "numeric", month: "long", year: "numeric" }),
  rankingsDate: "7 December 2026",
  rankingsSource: WIKI + "Current_tennis_rankings",

  tournamentStart: "2027-01-17",

  keyDates: [
    { date: "2027-01-10", text: "Opening Week starts with Kids Tennis Day" },
    { date: "2027-01-11", text: "Qualifying begins" },
    { date: "2027-01-13", text: "1 Point Slam, with A$1 million for the winner" },
    { date: "2027-01-14", text: "Main draw announced" },
    { date: "2027-01-16", text: "Opening Ceremony at Rod Laver Arena" },
    { date: "2027-01-17", text: "Main draw play begins" },
    { date: "2027-01-30", text: "Women's singles final" },
    { date: "2027-01-31", text: "Men's singles final" },
  ],

  // Shown newest first. Set ao to true for Australian Open stories.
  stories: [
    { date: "2026-12-30", ao: false, title: "Three Australians get Brisbane wildcards", text: "Maya Joint, Taylah Preston and Emerson Jones have singles wildcards for the Brisbane International, which runs from 3 to 10 January. The women's singles draw is due on Friday morning, 1 January.", source: "https://www.wtatennis.com/news/4624459/brisbane-international-2027-preview-everything-you-need-to-know-dates-draws-prize-money" },
    { date: "2026-12-30", ao: true, title: "Lys out of the Australian Open", text: "Germany's Eva Lys says her health isn't ready for competition and will miss the whole Australian swing. She has spondyloarthritis, a rheumatic condition. It ends a run of 18 straight Grand Slams, counting qualifying.", source: LYS },
    { date: "2026-12-30", ao: true, title: "Sinner's comeback could be months away", text: "Jannik Sinner, already out of the Australian Open, is expected to spend about a month in rehab in Doha from early January. Italian reports say he could start hitting again in late February or early March. He had surgery on his right knee on 24 November and has no confirmed return date.", source: SINNER_COMEBACK },
    { date: "2026-12-29", ao: true, title: "Alcaraz has treatment on his knee before his title defence", text: "The champion wore a support strap on his right knee in Riyadh and says he had treatment in the off-season. He didn't blame it for his loss to Musetti, but says he may skip some events in 2027 if he needs rest. There is no sign he will miss Melbourne.", source: ALCARAZ_KNEE },
    { date: "2026-12-29", ao: true, title: "Majchrzak withdraws, and Shevchenko gets his place", text: "Poland's Kamil Majchrzak is still recovering from knee surgery. Aleksandr Shevchenko of Kazakhstan moves into the main draw. American Martin Damm is next in line if another man pulls out.", source: WITHDRAWAL_TRACKER },
    { date: "2026-12-30", ao: false, title: "Musetti stuns Djokovic to win US$6 million in Riyadh", text: "Lorenzo Musetti won the Six Kings Slam exhibition 6–2, 5–7, 7–6, after coming in as a replacement for Alex de Minaur. He also beat Medvedev and Alcaraz. Alcaraz took third place with a 6–3, 6–1 win over Zverev.", source: SIX_KINGS },
    { date: "2026-12-27", ao: false, title: "Andreeva beats Sabalenka to win The Six", text: "Mirra Andreeva won the final of the Korean exhibition 6–3, 6–1 and took home US$500,000. She had beaten Świątek 6–4, 6–3 in the semifinals, while Sabalenka came from a set down to beat Rybakina.", source: THE_SIX_FINAL },
    { date: "2026-12-24", ao: true, title: "Draper to miss the Australian Open", text: "Jack Draper will skip Australia and start his season in Europe in January. The former world No. 4 last played in Cincinnati in August and has dropped to No. 159, so he had been entered in qualifying. He says his pre-season is going well and he feels stronger every day.", source: DRAPER },
    { date: "2026-12-26", ao: false, title: "Cobolli reported to be adding a coach after seven straight losses", text: "Italian media say Marco Gulisano, who used to work with Matteo Berrettini, is joining Flavio Cobolli's team. His father, Stefano, is expected to stay on as head coach. Cobolli lost his last seven singles matches of 2026 but still finished at No. 7.", source: COBOLLI_COACH },
    { date: "2026-12-26", ao: false, title: "Andreeva takes over as queen of the 6–0 set", text: "Mirra Andreeva won 15 sets 6–0 in 2026. Iga Świątek, who had led the women's tour in each of the previous four years, won seven. One of Andreeva's came against Sabalenka at the WTA Finals, where she took 11 games in a row from 1–4 down.", source: BAGELS },
    { date: "2026-12-24", ao: true, title: "Qualifying wildcards settled, with 16 going to Australians", text: "Max Purcell, James McCabe and 18-year-old Tahlia Kokkinis are among the locals who will play for a main draw place. For Purcell it's a first major since the 2024 US Open. Reigning junior champions Ziga Sesko and Ksenia Efremova also get in. Qualifying starts on 11 January.", source: AO_NEWS + "fifteen-aussies-among-ao-2027-qualifying-wildcards" },
    { date: "2026-12-23", ao: true, title: "Fonseca pulls out of Brisbane and is in doubt for Melbourne", text: "João Fonseca has a left knee problem that dates from the start of pre-season. The Brazilian says he is skipping Brisbane to give himself the best chance of playing the Australian Open. He also missed Brisbane last year, and has slipped from a high of No. 24 to No. 46.", source: UP_TO_DATE + "atp/history-repeats-itself-for-joao-fonseca-as-another-injury-setback-casts-doubt-over-australian-open" },
    { date: "2026-12-23", ao: true, title: "Cruz Hewitt gets an Adelaide wildcard before his Melbourne debut", text: "The 18-year-old will warm up for his first Grand Slam main draw at the tournament that made his father's name. Lleyton won Adelaide in 1998 as a wildcard ranked No. 550. Thanasi Kokkinakis, Rinky Hijikata and Storm Hunter have Adelaide wildcards too.", source: UP_TO_DATE + "atp/history-repeating-itself-cruz-hewitt-handed-adelaide-wildcard-29-years-after-fathers-famous-triumph" },
    { date: "2026-12-19", ao: true, title: "Alcaraz to defend his title without a warm-up tournament", text: "The champion's schedule has only exhibitions before Melbourne: the Six Kings Slam in Riyadh, then Casper Ruud on 12 January and Alex de Minaur on 14 January at Melbourne Park. He is also down to play the 1 Point Slam in between.", source: ALCARAZ_SCHEDULE },
    { date: "2026-12-18", ao: true, title: "Berrettini out of the Australian Open", text: "Matteo Berrettini says his elbow is still not fully healed and needs more rest. The former world No. 6 finished the season 22–18. He joins fellow Italian Jannik Sinner, who is recovering from knee surgery, on the sidelines.", source: "https://www.atptour.com/en/news/berrettini-australian-open-2027-withdrawal" },
    { date: "2026-12-18", ao: true, title: "No singles wildcard for Kyrgios, who didn't apply", text: "Tennis Australia's Paul Kilderry says Nick Kyrgios did not ask for a singles wildcard. The last two men's places went to Matthew Dellavedova and Tristan Schoolkate.", source: "https://ianslive.in/no-kyrgios-in-australian-open-wildcard-entries-as-he-didnt-apply-for-it--20261218115907" },
    { date: "2026-12-18", ao: true, title: "One women's wildcard left, and the talk is of Serena Williams", text: "Fifteen of the 16 main draw wildcards are taken, with Maddison Inglis and Elena Micic the latest women to receive one. The last is widely believed to be held for Williams, 45, if she decides to play. Nothing has been confirmed. She won the title seven times.", source: "https://au.news.yahoo.com/australian-open-wildcards-players-secured-033825539.html" },
    { date: "2026-12-15", ao: true, title: "Djokovic picks Adelaide to prepare for another shot at No. 25", text: "Novak Djokovic, 39, will play Adelaide from 11 January for the first time since 2023, the last year he won the Australian Open. He went into the 2026 Open without a warm-up event and lost the final to Alcaraz.", source: "https://www.thestar.com.my/sport/tennis/2026/12/15/tennis-djokovic-to-kick-off-2027-season-in-adelaide" },
    { date: "2026-12-11", ao: true, title: "Barty to headline the Opening Ceremony", text: "Ash Barty returns to Rod Laver Arena on 16 January for a tribute to Australian tennis, joined by Pat Rafter, Lleyton Hewitt and Sam Stosur. Delta Goodrem will perform. Tickets start at $79.", source: AO_NEWS + "ash-barty-lead-celebration-aussie-tennis-ao-2027-opening-ceremony" },
    { date: "2026-12-24", ao: false, title: "Świątek's coach on rebuilding her serve", text: "Francisco Roig says Świątek told him early in their partnership that she no longer knew how to serve. She won about 74% of her service games in 2026, down from 83% in 2024. They have been changing her motion and ball toss, starting with the second serve.", source: UP_TO_DATE + "wta/i-dont-know-how-to-serve-anymore-iga-swiateks-coach-reveals-the-extent-of-her-struggles" },
  ],

  categories: [
    { id: "news", name: "Latest news" },
    { id: "players", name: "Top 10 players" },
    { id: "history", name: "AO history and records" },
    { id: "aussies", name: "Aussies to watch" },
    { id: "rules", name: "Rules and terms" },
  ],

  players: [
    {
      id: "zverev", tour: "ATP", rank: 1, points: 10350, name: "Alexander Zverev", country: "Germany",
      born: 1997, height: "1.98 m", plays: "Right-handed", titles: 26, majors: 2, coach: "Alexander Zverev Sr.",
      style: "Huge first serve and one of the best two-handed backhands in the game.",
      ao: { result: "Runner-up", years: "2025" }, source: WIKI + "Alexander_Zverev",
      news: [
        { date: "30 December 2026", text: "Lost to Djokovic in the semifinals of the Six Kings Slam exhibition in Riyadh, then to Alcaraz in the match for third place.", source: SIX_KINGS },
        { date: "December 2026", text: "Heads the Brisbane International field as his Australian Open warm-up, after ruling out the United Cup.", source: BRISBANE_FIELD },
        { date: "26 November 2026", text: "Reached 70 tour-level wins for the season, finishing 70–19 as year-end No. 1 for the first time.", source: "https://atptour.com/en/news/zverev-70-wins-record-2026" },
      ],
    },
    {
      id: "sinner", tour: "ATP", rank: 2, points: 7950, name: "Jannik Sinner", country: "Italy",
      born: 2001, height: "1.91 m", plays: "Right-handed", titles: 30, majors: 5, coach: "Simone Vagnozzi",
      style: "Aggressive baseliner who takes time away with flat, precise power off both wings.",
      ao: { result: "Champion", years: "2024, 2025" }, source: WIKI + "Jannik_Sinner",
      news: [
        { date: "30 December 2026", text: "Expected to spend about a month in rehab in Doha from early January. He could start hitting again in late February or early March.", source: SINNER_COMEBACK },
        { date: "26 November 2026", text: "Out of the 2027 Australian Open after surgery on his right knee. Early estimates put recovery at about three months.", source: "https://www.aljazeera.com/sports/2026/11/26/jannik-sinner-australian-open-2027-knee-injury-surgery-tennis" },
      ],
    },
    {
      id: "alcaraz", tour: "ATP", rank: 3, points: 7600, name: "Carlos Alcaraz", country: "Spain",
      born: 2003, height: "1.83 m", plays: "Right-handed", titles: 30, majors: 7, coach: "Samuel López",
      style: "All-court attacker with explosive movement, a heavy forehand and a disguised drop shot.",
      ao: { result: "Champion", years: "2026" }, source: WIKI + "Carlos_Alcaraz",
      news: [
        { date: "29 December 2026", text: "Says he had treatment on his right knee in the off-season, and wore a strap on it in Riyadh. There is no sign he will miss the Australian Open.", source: ALCARAZ_KNEE },
        { date: "19 December 2026", text: "Will defend his Australian Open title without a warm-up tournament. He is set for exhibitions against Casper Ruud and Alex de Minaur instead.", source: ALCARAZ_SCHEDULE },
        { date: "November 2026", text: "Won the ATP Finals, beating Zverev 6–2, 7–6 in the final.", source: ATP_2026 },
      ],
    },
    {
      id: "shelton", tour: "ATP", rank: 4, points: 5570, name: "Ben Shelton", country: "United States",
      born: 2002, height: "1.93 m", plays: "Left-handed", titles: 7, majors: 0, coach: "Bryan Shelton",
      style: "Lefty with a massive serve who loves to finish at the net.",
      ao: { result: "Semifinal", years: "2025" }, source: WIKI + "Ben_Shelton",
      news: [
        { date: "1 November 2026", text: "Added Juan Carlos Ferrero, formerly Alcaraz's coach, to his team for 2027 alongside his father, Bryan.", source: FERRERO },
      ],
    },
    {
      id: "medvedev", tour: "ATP", rank: 5, points: 4220, name: "Daniil Medvedev", country: "Russia",
      born: 1996, height: "1.98 m", plays: "Right-handed", titles: 25, majors: 1, coach: "Andrey Golubev",
      style: "Deep-lying counterpuncher with a big serve who wears opponents down, best on hard courts.",
      ao: { result: "Runner-up", years: "2021, 2022, 2024" }, source: WIKI + "Daniil_Medvedev",
      news: [
        { date: "27 December 2026", text: "Lost 7–5, 6–3 to Lorenzo Musetti in his opening match at the Six Kings Slam exhibition.", source: SIX_KINGS },
        { date: "December 2026", text: "Returns to Brisbane as defending champion. The tournament runs from 3 to 10 January.", source: BRISBANE_FIELD },
      ],
    },
    {
      id: "fils", tour: "ATP", rank: 6, points: 3825, name: "Arthur Fils", country: "France",
      born: 2004, height: "1.85 m", plays: "Right-handed", titles: 5, majors: 0, coach: "Goran Ivanišević",
      style: "Explosive serve-and-forehand game built to end points quickly.",
      ao: { result: "Third round", years: "2025" }, source: WIKI + "Arthur_Fils",
      news: [
        { date: "21 December 2026", text: "His 2–2 season series with Rafael Jódar made the ATP's list of the best rivalries of 2026.", source: FILS_JODAR },
      ],
    },
    {
      id: "cobolli", tour: "ATP", rank: 7, points: 3680, name: "Flavio Cobolli", country: "Italy",
      born: 2002, height: "1.83 m", plays: "Right-handed", titles: 3, majors: 0, coach: "Stefano Cobolli",
      style: "Quick, combative baseliner who likes to dictate with his forehand.",
      ao: { result: "Third round", years: "2024" }, source: WIKI + "Flavio_Cobolli",
      news: [
        { date: "26 December 2026", text: "Reported to be adding Marco Gulisano, formerly with Matteo Berrettini, to his coaching team after losing his last seven matches of the season.", source: COBOLLI_COACH },
        { date: "12 November 2026", text: "Named to lead Italy at the United Cup in January, after a season that took him to the French Open final.", source: "https://www.crushrushnews.com/2026/11/12/2027-united-cup-entry-list/" },
      ],
    },
    {
      id: "tiafoe", tour: "ATP", rank: 8, points: 3590, name: "Frances Tiafoe", country: "United States",
      born: 1998, height: "1.88 m", plays: "Right-handed", titles: 4, majors: 0, coach: "Mark Kovacs",
      style: "Showman with a big serve, a whippy forehand and quick hands at the net.",
      ao: { result: "Quarterfinal", years: "2019" }, source: WIKI + "Frances_Tiafoe",
      news: [
        { date: "1 December 2026", text: "Will play Arthur Fils in a charity match at Melbourne Park on 15 January, two days before the Open starts.", source: AO_NEWS + "ao-opening-week-alcaraz-rybakina-headline-blockbuster-charity-matches" },
        { date: "November 2026", text: "Beat Cobolli on his ATP Finals debut but went out in the group stage. He had reached the US Open semifinals in September.", source: WIKI + "Frances_Tiafoe" },
      ],
    },
    {
      id: "fritz", tour: "ATP", rank: 9, points: 3300, name: "Taylor Fritz", country: "United States",
      born: 1997, height: "1.96 m", plays: "Right-handed", titles: 12, majors: 0, coach: "Michael Russell",
      style: "Big server and clean, flat ball-striker who controls play from the baseline.",
      ao: { result: "Quarterfinal", years: "2024" }, source: WIKI + "Taylor_Fritz",
      news: [
        { date: "21 December 2026", text: "Pulled out of the Six Kings Slam exhibition in Riyadh after an injury in practice. He is still listed for Brisbane.", source: "https://www.tennismajors.com/atp/fritz-pulls-out-of-the-six-kings-slam-with-a-practice-injury-868449.html" },
        { date: "December 2026", text: "One of three top 10 men entered in Brisbane, alongside Zverev and Medvedev.", source: BRISBANE_FIELD },
      ],
    },
    {
      id: "jodar", tour: "ATP", rank: 10, points: 3234, name: "Rafael Jódar", country: "Spain",
      born: 2006, height: "1.91 m", plays: "Right-handed", titles: 1, majors: 0, coach: "Rafael Jódar Sr.",
      style: "Tall, aggressive baseliner with easy power, still new to the top level.",
      ao: { result: "Second round", years: "2026" }, source: WIKI + "Rafael_J%C3%B3dar",
      news: [
        { date: "17 December 2026", text: "Named the ATP's Breakthrough of the Year, after the fastest climb on record from tour debut to the top 10.", source: WIKI + "Rafael_J%C3%B3dar" },
      ],
    },
    {
      id: "rybakina", tour: "WTA", rank: 1, points: 8099, name: "Elena Rybakina", country: "Kazakhstan",
      born: 1999, height: "1.84 m", plays: "Right-handed", titles: 15, majors: 3, coach: "Stefano Vukov",
      style: "Dominant serve and heavy, flat groundstrokes, delivered with famous calm.",
      ao: { result: "Champion", years: "2026" }, source: WIKI + "Elena_Rybakina",
      news: [
        { date: "26 December 2026", text: "Lost 5–7, 6–3, 6–4 to Sabalenka in the semifinals of The Six exhibition in Korea.", source: THE_SIX_RESULTS },
        { date: "14 December 2026", text: "Voted WTA Player of the Year for the first time, after winning the Australian Open and US Open.", source: WTA_AWARDS },
      ],
    },
    {
      id: "andreeva", tour: "WTA", rank: 2, points: 7806, name: "Mirra Andreeva", country: "Russia",
      born: 2007, height: "1.75 m", plays: "Right-handed", titles: 7, majors: 1, coach: "Conchita Martínez",
      style: "Smart counterpuncher with great court sense, variety and touch.",
      ao: { result: "Fourth round", years: "2024, 2025, 2026" }, source: WIKI + "Mirra_Andreeva",
      news: [
        { date: "27 December 2026", text: "Won The Six exhibition in Korea, beating Świątek and then Sabalenka 6–3, 6–1 in the final.", source: THE_SIX_FINAL },
        { date: "26 December 2026", text: "Won 15 sets 6–0 in 2026, ending Świątek's four-year run as the tour leader.", source: BAGELS },
        { date: "December 2026", text: "Will defend her Adelaide title the week before the Australian Open. She starts 2027 only 293 points behind Rybakina.", source: "https://www.tennis365.com/tennis-features/wta-adelaide-2027-entry-list-mirra-andreeva-headlines-10-top-20-players" },
      ],
    },
    {
      id: "sabalenka", tour: "WTA", rank: 3, points: 6685, name: "Aryna Sabalenka", country: "Belarus",
      born: 1998, height: "1.82 m", plays: "Right-handed", titles: 24, majors: 4, coach: "Anton Dubrov",
      style: "The biggest hitter on tour, attacking from the first ball.",
      ao: { result: "Champion", years: "2023, 2024" }, source: WIKI + "Aryna_Sabalenka",
      news: [
        { date: "27 December 2026", text: "Runner-up at The Six exhibition in Korea. She beat Osaka and Rybakina before losing the final to Andreeva.", source: THE_SIX_FINAL },
        { date: "9 December 2026", text: "Opens her season in Brisbane, chasing a third straight title there.", source: SABALENKA_BRISBANE },
      ],
    },
    {
      id: "gauff", tour: "WTA", rank: 4, points: 6163, name: "Coco Gauff", country: "United States",
      born: 2004, height: "1.75 m", plays: "Right-handed", titles: 12, majors: 2, coach: "Jean-Christophe Faurel",
      style: "Perhaps the best athlete on tour, with a rock-solid backhand and a fast serve.",
      ao: { result: "Semifinal", years: "2024" }, source: WIKI + "Coco_Gauff",
      news: [
        { date: "Late 2026", text: "Leads the United States with Ben Shelton at the United Cup, which starts on 1 January.", source: "https://www.tenniswatcher.com/en/news/coco-gauff-and-ben-shelton-lead-usa-as-first-ten-teams-confirmed-for-2027-united-cup-in-australia" },
      ],
    },
    {
      id: "pegula", tour: "WTA", rank: 5, points: 6160, name: "Jessica Pegula", country: "United States",
      born: 1994, height: "1.70 m", plays: "Right-handed", titles: 11, majors: 0, coach: "Mark Knowles",
      style: "Takes the ball early and flat, and redirects pace with very few errors.",
      ao: { result: "Semifinal", years: "2026" }, source: WIKI + "Jessica_Pegula",
      news: [
        { date: "December 2026", text: "Says winning a first Grand Slam title is her main goal for 2027.", source: "https://en.tennistemple.com/actu/pegula-sets-2027-goals-id-really-love-to-win-a/lqAJf" },
        { date: "Late 2026", text: "Chosen to chair a new WTA council working on calendar reform.", source: PEGULA_COUNCIL },
      ],
    },
    {
      id: "svitolina", tour: "WTA", rank: 6, points: 5921, name: "Elina Svitolina", country: "Ukraine",
      born: 1994, height: "1.74 m", plays: "Right-handed", titles: 20, majors: 0, coach: "Andrew Bettles",
      style: "Tireless baseliner who turns defence into attack with consistent depth.",
      ao: { result: "Semifinal", years: "2026" }, source: WIKI + "Elina_Svitolina",
      news: [
        { date: "December 2026", text: "Scheduled to start 2027 in Auckland, where she won the title last January.", source: WTA_JANUARY },
      ],
    },
    {
      id: "noskova", tour: "WTA", rank: 7, points: 4743, name: "Linda Nosková", country: "Czechia",
      born: 2004, height: "1.79 m", plays: "Right-handed", titles: 3, majors: 1, coach: "Tomáš Krupa",
      style: "First-strike hitter with a strong serve and flat power off both sides.",
      ao: { result: "Quarterfinal", years: "2024" }, source: WIKI + "Linda_Noskov%C3%A1",
      news: [
        { date: "December 2026", text: "The Wimbledon champion is scheduled to begin 2027 at the United Cup.", source: WTA_JANUARY },
      ],
    },
    {
      id: "muchova", tour: "WTA", rank: 8, points: 4665, name: "Karolína Muchová", country: "Czechia",
      born: 1996, height: "1.80 m", plays: "Right-handed", titles: 3, majors: 0, coach: "Sven Groeneveld",
      style: "All-court stylist who mixes slices, drop shots and net play.",
      ao: { result: "Semifinal", years: "2021" }, source: WIKI + "Karol%C3%ADna_Muchov%C3%A1",
      news: [
        { date: "15 December 2026", text: "Entered in Adelaide, the last big warm-up before Melbourne, where she is the third-highest name on the list.", source: "https://www.crushrushnews.com/2026/12/15/2027-adelaide-international-womens-entry-list/" },
      ],
    },
    {
      id: "swiatek", tour: "WTA", rank: 9, points: 4188, name: "Iga Świątek", country: "Poland",
      born: 2001, height: "1.76 m", plays: "Right-handed", titles: 26, majors: 6, coach: "Francisco Roig",
      style: "Heavy topspin and superb movement, at her most dangerous on clay.",
      ao: { result: "Semifinal", years: "2022, 2025" }, source: WIKI + "Iga_%C5%9Awi%C4%85tek",
      news: [
        { date: "26 December 2026", text: "Lost 6–4, 6–3 to Andreeva in the semifinals of The Six exhibition in Korea.", source: THE_SIX_RESULTS },
        { date: "25 December 2026", text: "Says she learned a lot from 2026, her first year without a major title since 2021, and will start 2027 more mature.", source: SWIATEK_SEASON },
        { date: "December 2026", text: "In a Brisbane field with seven of the top 10 women. Poland plays the United Cup without her.", source: "https://tennisuptodate.com/wta/no-gentle-start-to-2027-sabalenka-swiatek-and-rybakina-headline-formidable-brisbane-field-with-seven-top-10-players" },
      ],
    },
    {
      id: "kostyuk", tour: "WTA", rank: 10, points: 3910, name: "Marta Kostyuk", country: "Ukraine",
      born: 2002, height: "1.75 m", plays: "Right-handed", titles: 3, majors: 0, coach: "Sandra Zaniewska",
      style: "Athletic, aggressive baseliner who goes after her returns.",
      ao: { result: "Quarterfinal", years: "2024" }, source: WIKI + "Marta_Kostyuk",
      news: [
        { date: "14 December 2026", text: "Won the WTA's Most Improved Player award after rising 16 places to finish the year in the top 10.", source: WTA_AWARDS },
      ],
    },
  ],

  // Question fields: id, category, level (1 easy to 3 hard), text, answer, wrong, why, source, and optional player ids.
  questions: [
    // Latest news
    { id: "n-sinner-out", category: "news", level: 1, players: ["sinner"], text: "Why is Jannik Sinner missing the 2027 Australian Open?", answer: "Knee surgery", wrong: ["A wrist injury", "A back injury", "Illness"], why: "He had surgery on his right knee in late November, so the 2024 and 2025 champion won't be in the draw.", source: AO_WITHDRAWALS },
    { id: "n-shelton-coach", category: "news", level: 1, players: ["shelton"], text: "Which former world No. 1 joined Ben Shelton's coaching team for 2027?", answer: "Juan Carlos Ferrero", wrong: ["Andy Roddick", "Marat Safin", "Lleyton Hewitt"], why: "Ferrero coached Carlos Alcaraz until 2025. He joins Shelton's father, Bryan, on the team.", source: FERRERO },
    { id: "n-alcaraz-exhibition", category: "news", level: 2, players: ["alcaraz"], text: "Which Australian is due to play Carlos Alcaraz in an exhibition on 14 January 2027?", answer: "Alex de Minaur", wrong: ["Nick Kyrgios", "Alexei Popyrin", "Cruz Hewitt"], why: "Alcaraz has no tournament before the Open. He is due to face Casper Ruud on 12 January and de Minaur two days later.", source: ALCARAZ_SCHEDULE },
    { id: "n-start-date", category: "news", level: 1, text: "On what date does main draw play start at the 2027 Australian Open?", answer: "17 January", wrong: ["10 January", "24 January", "31 January"], why: "The main draw starts on Sunday 17 January and finishes with the men's final on 31 January.", source: AO_2027 },
    { id: "n-prize-money", category: "news", level: 3, text: "What is the total prize money for the 2027 Australian Open?", answer: "A$111.5 million", wrong: ["A$76.5 million", "A$96.5 million", "A$150 million"], why: "The A$111.5 million pool is a record for the tournament.", source: AO_2027 },
    { id: "n-atp-year-end", category: "news", level: 1, players: ["zverev"], text: "Who finished 2026 as the men's world No. 1?", answer: "Alexander Zverev", wrong: ["Carlos Alcaraz", "Jannik Sinner", "Ben Shelton"], why: "It was his first year-end No. 1 finish. He won the French Open and US Open.", source: WIKI + "Alexander_Zverev" },
    { id: "n-zverev-wins", category: "news", level: 3, players: ["zverev"], text: "How many tour-level matches did Alexander Zverev win in 2026?", answer: "70", wrong: ["49", "58", "81"], why: "He finished 70–19, and is only the 12th man this century to win 70 in a season.", source: "https://atptour.com/en/news/zverev-70-wins-record-2026" },
    { id: "n-wta-player", category: "news", level: 1, players: ["rybakina"], text: "Who was named WTA Player of the Year for 2026?", answer: "Elena Rybakina", wrong: ["Mirra Andreeva", "Aryna Sabalenka", "Linda Nosková"], why: "Rybakina won two majors, the Australian Open and US Open, and finished the year at No. 1.", source: WTA_AWARDS },
    { id: "n-wta-newcomer", category: "news", level: 3, text: "Who won the WTA Newcomer of the Year award for 2026?", answer: "Maja Chwalińska", wrong: ["Iva Jovic", "Emerson Jones", "Alexandra Eala"], why: "The Polish player reached the French Open final in a breakthrough season.", source: WTA_AWARDS },
    { id: "n-wta-comeback", category: "news", level: 2, text: "Who was the WTA's Comeback Player of the Year for 2026?", answer: "Zheng Qinwen", wrong: ["Karolína Plíšková", "Bianca Andreescu", "Storm Hunter"], why: "Zheng, the 2024 Australian Open runner-up, also beat Andreeva in the China Open final.", source: WTA_AWARDS },
    { id: "n-wta-improved", category: "news", level: 2, players: ["kostyuk"], text: "Who won the WTA's Most Improved Player award for 2026?", answer: "Marta Kostyuk", wrong: ["Linda Nosková", "Elina Svitolina", "Maya Joint"], why: "Kostyuk won Madrid and climbed from No. 26 to No. 10.", source: WTA_AWARDS },
    { id: "n-wta-finals", category: "news", level: 2, players: ["andreeva", "svitolina"], text: "Who won the 2026 WTA Finals?", answer: "Mirra Andreeva", wrong: ["Elina Svitolina", "Elena Rybakina", "Jessica Pegula"], why: "Andreeva beat Svitolina 7–5, 6–3 in the final at Indian Wells.", source: WTA_2026 },
    { id: "n-atp-finals", category: "news", level: 1, players: ["alcaraz", "zverev"], text: "Who won the 2026 ATP Finals in Turin?", answer: "Carlos Alcaraz", wrong: ["Alexander Zverev", "Ben Shelton", "Daniil Medvedev"], why: "Alcaraz beat Zverev 6–2, 7–6 in the final.", source: ATP_2026 },
    { id: "n-davis-cup", category: "news", level: 2, players: ["cobolli"], text: "Which country won the 2026 Davis Cup?", answer: "Italy", wrong: ["Spain", "Germany", "Australia"], why: "Italy beat Spain 2–1 in the final in Bologna.", source: ATP_2026 },
    { id: "n-bjk-cup", category: "news", level: 2, players: ["noskova", "muchova"], text: "Which country won the 2026 Billie Jean King Cup?", answer: "Czechia", wrong: ["Ukraine", "Italy", "Great Britain"], why: "Wimbledon finalists Nosková and Muchová both won their singles in the 2–0 win over Ukraine.", source: "https://www.nbcsports.com/tennis/news/wimbledon-finalists-noskova-and-muchova-secure-the-billie-jean-king-cup-title-for-czechia" },
    { id: "n-cilic", category: "news", level: 3, text: "Who came into the 2027 Australian Open main draw when Jannik Sinner withdrew?", answer: "Marin Čilić", wrong: ["Stan Wawrinka", "Kei Nishikori", "Jenson Brooksby"], why: "Čilić, the 2018 runner-up, was next on the entry list at No. 101.", source: AO_WITHDRAWALS },
    { id: "n-kouame", category: "news", level: 3, text: "Which young Frenchman received a wildcard into the 2027 Australian Open?", answer: "Moïse Kouamé", wrong: ["Giovanni Mpetshi Perricard", "Luca Van Assche", "Arthur Cazaux"], why: "Tennis Australia and the French federation swap wildcards. Clara Burel received the women's one.", source: WILDCARDS_DEC },
    { id: "n-brisbane", category: "news", level: 2, players: ["sabalenka"], text: "Which January tournament is Aryna Sabalenka trying to win for a third year in a row?", answer: "Brisbane International", wrong: ["Adelaide International", "United Cup", "Auckland Classic"], why: "She won Brisbane in 2025 and 2026 and is starting 2027 there.", source: SABALENKA_BRISBANE },
    { id: "n-council", category: "news", level: 3, players: ["pegula"], text: "Which player chairs the new WTA council on calendar reform?", answer: "Jessica Pegula", wrong: ["Iga Świątek", "Madison Keys", "Coco Gauff"], why: "The council aims to start changing the tour calendar from the 2027 season.", source: PEGULA_COUNCIL },
    { id: "n-french-men", category: "news", level: 2, players: ["zverev", "cobolli"], text: "Who did Alexander Zverev beat in the 2026 French Open final?", answer: "Flavio Cobolli", wrong: ["Jannik Sinner", "Casper Ruud", "Carlos Alcaraz"], why: "Zverev won in five sets to claim his first major title.", source: ATP_2026 },
    { id: "n-wimbledon-women", category: "news", level: 1, players: ["noskova", "muchova"], text: "Who won the 2026 Wimbledon women's title?", answer: "Linda Nosková", wrong: ["Karolína Muchová", "Coco Gauff", "Marta Kostyuk"], why: "She beat fellow Czech Karolína Muchová 6–2, 5–7, 6–3 for her first major.", source: WTA_2026 },
    { id: "n-us-women", category: "news", level: 2, players: ["rybakina", "sabalenka"], text: "Who did Elena Rybakina beat in both the Australian Open and US Open finals in 2026?", answer: "Aryna Sabalenka", wrong: ["Jessica Pegula", "Coco Gauff", "Iga Świątek"], why: "Both finals went to three sets. The US Open win also took Rybakina to No. 1.", source: WTA_2026 },
    { id: "n-us-men", category: "news", level: 2, players: ["shelton", "zverev"], text: "Who lost the 2026 US Open men's final to Alexander Zverev?", answer: "Ben Shelton", wrong: ["Frances Tiafoe", "Taylor Fritz", "Carlos Alcaraz"], why: "It was Shelton's first major final. Zverev won 6–3, 7–6, 5–7, 6–2.", source: ATP_2026 },
    { id: "n-siniakova", category: "news", level: 3, text: "Who broke Martina Navratilova's record by finishing as year-end doubles No. 1 for a sixth time?", answer: "Kateřina Siniaková", wrong: ["Taylor Townsend", "Gabriela Dabrowski", "Sara Errani"], why: "She won eight doubles titles in 2026. Navratilova finished on top five times.", source: WTA_YEAR_END },
    { id: "n-eala", category: "news", level: 2, text: "Who became the first Filipina to reach the WTA top 20 in 2026?", answer: "Alexandra Eala", wrong: ["Janice Tjen", "Mananchaya Sawangkaew", "Leylah Fernandez"], why: "Eala broke into the top 20 on 3 August.", source: WTA_YEAR_END },
    { id: "n-fils-jodar", category: "news", level: 3, players: ["fils", "jodar"], text: "What was the head-to-head between Arthur Fils and Rafael Jódar in 2026?", answer: "2–2", wrong: ["4–0 to Fils", "3–1 to Jódar", "3–1 to Fils"], why: "Fils won in Barcelona and at the ATP Finals. Jódar won in Washington and Montreal.", source: FILS_JODAR },
    { id: "n-draper", category: "news", level: 2, text: "Which former world No. 4 pulled out of 2027 Australian Open qualifying on Christmas Eve?", answer: "Jack Draper", wrong: ["Cameron Norrie", "Hubert Hurkacz", "Sebastian Korda"], why: "He hadn't played since August and chose to start his season in Europe instead.", source: DRAPER },
    { id: "n-bagels", category: "news", level: 3, players: ["andreeva", "swiatek"], text: "Who won the most 6–0 sets on the women's tour in 2026?", answer: "Mirra Andreeva", wrong: ["Iga Świątek", "Aryna Sabalenka", "Elena Rybakina"], why: "She won 15. Świątek had led the tour in each of the four years before.", source: BAGELS },
    { id: "n-six-kings", category: "news", level: 2, players: ["alcaraz", "medvedev"], text: "Who beat Novak Djokovic to win the 2026 Six Kings Slam in Riyadh?", answer: "Lorenzo Musetti", wrong: ["Carlos Alcaraz", "Alexander Zverev", "Casper Ruud"], why: "Musetti only came in as a replacement for Alex de Minaur. He beat Medvedev, Alcaraz and Djokovic to win US$6 million.", source: SIX_KINGS },
    { id: "n-the-six", category: "news", level: 2, players: ["andreeva", "sabalenka"], text: "Who won The Six, the women's exhibition held in Korea in December 2026?", answer: "Mirra Andreeva", wrong: ["Aryna Sabalenka", "Elena Rybakina", "Iga Świątek"], why: "She beat Sabalenka 6–3, 6–1 in the final.", source: THE_SIX_FINAL },

    // AO history and records
    { id: "h-first-year", category: "history", level: 2, text: "In what year was the tournament that became the Australian Open first held?", answer: "1905", wrong: ["1877", "1924", "1969"], why: "It began as the Australasian Championships, played on grass at a Melbourne cricket ground.", source: AO },
    { id: "h-melbourne-park", category: "history", level: 1, text: "In what year did the Australian Open move to Melbourne Park?", answer: "1988", wrong: ["1972", "1995", "2000"], why: "It moved from Kooyong to what was then Flinders Park, switching from grass to hard court.", source: AO },
    { id: "h-kooyong", category: "history", level: 2, text: "Which club hosted the Australian Open from 1972 to 1987?", answer: "Kooyong", wrong: ["White City", "Milton", "Memorial Drive"], why: "Kooyong's grass courts were the last used at the tournament.", source: AO },
    { id: "h-djokovic", category: "history", level: 1, text: "How many Australian Open singles titles has Novak Djokovic won?", answer: "10", wrong: ["7", "8", "12"], why: "His ten titles, from 2008 to 2023, are the men's record.", source: AO },
    { id: "h-court", category: "history", level: 2, text: "Who holds the all-time record of 11 Australian singles titles?", answer: "Margaret Court", wrong: ["Serena Williams", "Evonne Goolagong Cawley", "Steffi Graf"], why: "Court won them between 1960 and 1973, spanning the amateur and Open eras.", source: AO },
    { id: "h-serena", category: "history", level: 1, text: "Which woman has won the most Australian Open singles titles in the Open Era?", answer: "Serena Williams", wrong: ["Steffi Graf", "Monica Seles", "Martina Hingis"], why: "She won seven, from 2003 to 2017.", source: AO },
    { id: "h-hingis", category: "history", level: 2, text: "Who is the youngest Australian Open women's singles champion?", answer: "Martina Hingis", wrong: ["Monica Seles", "Maria Sharapova", "Steffi Graf"], why: "Hingis was 16 when she won in 1997. She went on to win three in a row.", source: AO },
    { id: "h-rosewall", category: "history", level: 3, text: "Who is both the youngest and the oldest man to win the Australian singles title?", answer: "Ken Rosewall", wrong: ["Rod Laver", "Roy Emerson", "John Newcombe"], why: "Rosewall won at 18 in 1953 and again at 37 in 1972.", source: AO },
    { id: "h-brookes", category: "history", level: 2, text: "What is the men's singles trophy at the Australian Open called?", answer: "Norman Brookes Challenge Cup", wrong: ["Rod Laver Cup", "Coupe des Mousquetaires", "Emerson Trophy"], why: "Norman Brookes was the first Australian man to win Wimbledon, in 1907.", source: AO },
    { id: "h-akhurst", category: "history", level: 3, text: "Who is the Australian Open women's singles trophy named after?", answer: "Daphne Akhurst", wrong: ["Margaret Court", "Nancye Wynne Bolton", "Thelma Coyne Long"], why: "The Daphne Akhurst Memorial Cup was first awarded in 1934.", source: AO },
    { id: "h-greenset", category: "history", level: 2, text: "Which hard court surface has the Australian Open used since 2020?", answer: "GreenSet", wrong: ["Rebound Ace", "Plexicushion", "Laykold"], why: "Rebound Ace came first in 1988, then Plexicushion from 2008.", source: AO },
    { id: "h-nz", category: "history", level: 3, text: "Which country besides Australia has hosted the tournament?", answer: "New Zealand", wrong: ["Fiji", "Singapore", "South Africa"], why: "Christchurch hosted in 1906 and Hastings in 1912, when it was the Australasian Championships.", source: AO },
    { id: "h-2026-men", category: "history", level: 1, players: ["alcaraz"], text: "Who did Carlos Alcaraz beat in the 2026 Australian Open final?", answer: "Novak Djokovic", wrong: ["Jannik Sinner", "Alexander Zverev", "Daniil Medvedev"], why: "Alcaraz won 2–6, 6–2, 6–3, 7–5. It was Djokovic's first loss in an Australian Open final.", source: AO_2026_MEN },
    { id: "h-2026-women", category: "history", level: 1, players: ["rybakina", "sabalenka"], text: "Who won the 2026 Australian Open women's singles title?", answer: "Elena Rybakina", wrong: ["Aryna Sabalenka", "Madison Keys", "Jessica Pegula"], why: "She beat Sabalenka 6–4, 4–6, 6–4, reversing the result of their 2023 final.", source: AO_2026_WOMEN },
    { id: "h-career-slam", category: "history", level: 2, players: ["alcaraz"], text: "What did Carlos Alcaraz become the youngest man to do by winning the 2026 Australian Open?", answer: "Complete the career Grand Slam", wrong: ["Reach world No. 1", "Win five majors", "Win a major without losing a set"], why: "At 22, he had won all four majors in singles.", source: AO_2026_MEN },
    { id: "h-sabalenka-finals", category: "history", level: 3, players: ["sabalenka"], text: "How many Australian Open finals in a row had Aryna Sabalenka reached by 2026?", answer: "4", wrong: ["2", "3", "5"], why: "She won in 2023 and 2024, then lost in 2025 and 2026. The last woman to reach four straight was Hingis.", source: AO_2026_WOMEN },
    { id: "h-longest-semi", category: "history", level: 3, players: ["alcaraz", "zverev"], text: "Who played the longest semifinal in Australian Open history, in 2026?", answer: "Alcaraz and Zverev", wrong: ["Djokovic and Sinner", "Nadal and Verdasco", "Medvedev and Tsitsipas"], why: "Alcaraz won after 5 hours and 27 minutes.", source: AO_2026_MEN },
    { id: "h-line-calling", category: "history", level: 2, text: "What did the 2021 Australian Open become the first Grand Slam to use on every court?", answer: "Electronic line calling only", wrong: ["Retractable roofs", "A serve clock", "Player challenges"], why: "It replaced line judges on all courts, partly to reduce staff on site during COVID-19.", source: AO },
    { id: "h-roofs", category: "history", level: 1, text: "How many main courts at Melbourne Park have a retractable roof?", answer: "3", wrong: ["1", "2", "5"], why: "They are Rod Laver Arena, John Cain Arena and Margaret Court Arena.", source: AO },
    { id: "h-serena-unseeded", category: "history", level: 3, text: "Who won the 2007 Australian Open women's title while unseeded?", answer: "Serena Williams", wrong: ["Kim Clijsters", "Maria Sharapova", "Justine Henin"], why: "Chris O'Neil, in 1978, is the only other unseeded women's champion.", source: AO },

    // Aussies to watch
    { id: "a-barty", category: "aussies", level: 1, text: "Who was the last Australian to win a singles title at the Australian Open?", answer: "Ash Barty", wrong: ["Lleyton Hewitt", "Sam Stosur", "Alex de Minaur"], why: "Barty beat Danielle Collins in the 2022 final, then retired two months later.", source: WIKI + "Ashleigh_Barty" },
    { id: "a-edmondson", category: "aussies", level: 3, text: "Who was the last Australian man to win the Australian Open singles title?", answer: "Mark Edmondson", wrong: ["John Newcombe", "Pat Cash", "Lleyton Hewitt"], why: "He won in 1976 as an unseeded player ranked No. 212.", source: WIKI + "Mark_Edmondson" },
    { id: "a-oneil", category: "aussies", level: 3, text: "Before Ash Barty in 2022, who was the last Australian woman to win the title?", answer: "Chris O'Neil", wrong: ["Evonne Goolagong Cawley", "Wendy Turnbull", "Margaret Court"], why: "O'Neil won in 1978 while unseeded, so the wait lasted 44 years.", source: AO },
    { id: "a-hewitt-final", category: "aussies", level: 2, text: "Who beat Lleyton Hewitt in the 2005 Australian Open final?", answer: "Marat Safin", wrong: ["Roger Federer", "Andre Agassi", "Andy Roddick"], why: "Safin won in four sets. No Australian man has reached the final since.", source: WIKI + "Lleyton_Hewitt" },
    { id: "a-deminaur-best", category: "aussies", level: 2, text: "What is Alex de Minaur's best singles result at the Australian Open?", answer: "Quarterfinal", wrong: ["Third round", "Fourth round", "Semifinal"], why: "He reached the last eight in both 2025 and 2026.", source: WIKI + "Alex_de_Minaur" },
    { id: "a-deminaur-high", category: "aussies", level: 3, text: "What career-high ranking did Alex de Minaur reach in July 2026?", answer: "No. 5", wrong: ["No. 3", "No. 6", "No. 8"], why: "He ended the season at No. 11.", source: WIKI + "Alex_de_Minaur" },
    { id: "a-cruz", category: "aussies", level: 1, text: "Which 18-year-old son of a former world No. 1 has a wildcard for Australian Open 2027?", answer: "Cruz Hewitt", wrong: ["Emerson Jones", "Dane Sweeny", "Tristan Schoolkate"], why: "Lleyton's son will make his Grand Slam main draw debut as a professional.", source: WILDCARDS_DEC },
    { id: "a-cruz-junior", category: "aussies", level: 3, text: "At which junior Grand Slam did Cruz Hewitt reach the singles final in 2026?", answer: "Wimbledon", wrong: ["Australian Open", "French Open", "US Open"], why: "He also climbed from No. 789 in March to a peak of No. 314 in October.", source: WILDCARDS_DEC },
    { id: "a-popyrin", category: "aussies", level: 2, text: "Which former world No. 19 needed a wildcard for Australian Open 2027 after his ranking fell to No. 128?", answer: "Alexei Popyrin", wrong: ["Thanasi Kokkinakis", "Jordan Thompson", "Nick Kyrgios"], why: "He hasn't played since the US Open. His best Australian Open result is the third round.", source: WILDCARDS_DEC },
    { id: "a-hunter", category: "aussies", level: 3, text: "Which injury kept Storm Hunter out for much of 2025?", answer: "A ruptured Achilles", wrong: ["A torn ACL", "A broken wrist", "A shoulder tear"], why: "She began 2026 at No. 428 and was back inside the top 150 by October.", source: WILDCARDS_DEC },
    { id: "a-joint", category: "aussies", level: 2, text: "Which Australian, born in Michigan, reached a career-high No. 28 in February 2026?", answer: "Maya Joint", wrong: ["Kimberly Birrell", "Daria Kasatkina", "Ajla Tomljanović"], why: "Joint switched to Australia in 2023 and won her first two WTA titles in 2025.", source: WIKI + "Maya_Joint" },
    { id: "a-sweeny", category: "aussies", level: 3, text: "Which Australian earned a 2027 main draw wildcard by topping the men's Australian Pro Tour standings?", answer: "Dane Sweeny", wrong: ["Tristan Schoolkate", "Cruz Hewitt", "Max Purcell"], why: "He sealed it by beating Tristan Schoolkate in the City of Playford final.", source: WILDCARDS_NOV },
    { id: "a-jones", category: "aussies", level: 2, text: "Which Australian earned the women's Australian Pro Tour wildcard for 2027?", answer: "Emerson Jones", wrong: ["Storm Hunter", "Maddison Inglis", "Maya Joint"], why: "She was among the first six players to receive a 2027 main draw wildcard.", source: WILDCARDS_NOV },
    { id: "a-mixed", category: "aussies", level: 2, text: "Which Australian pair won the 2026 Australian Open mixed doubles?", answer: "Olivia Gadecki and John Peers", wrong: ["Storm Hunter and Matt Ebden", "Maya Joint and Alex de Minaur", "Ellen Perez and Marc Polmans"], why: "They were defending the title they won together in 2025.", source: AO },
    { id: "a-special-ks", category: "aussies", level: 1, text: "Who won the 2022 Australian Open men's doubles with Nick Kyrgios?", answer: "Thanasi Kokkinakis", wrong: ["Matt Ebden", "Max Purcell", "Jordan Thompson"], why: "The 'Special Ks' beat fellow Australians Ebden and Purcell in the final.", source: WIKI + "Nick_Kyrgios" },
    { id: "a-emerson", category: "aussies", level: 2, text: "Which Australian won the men's title six times in the 1960s?", answer: "Roy Emerson", wrong: ["Rod Laver", "Ken Rosewall", "John Newcombe"], why: "He won in 1961 and then five in a row from 1963 to 1967.", source: AO },
    { id: "a-alcott", category: "aussies", level: 2, text: "Which Australian won seven straight quad wheelchair singles titles at the Australian Open?", answer: "Dylan Alcott", wrong: ["Heath Davidson", "David Hall", "Ben Weekes"], why: "He won every year from 2015 to 2021, and completed a Golden Slam in 2021.", source: WIKI + "Dylan_Alcott" },

    // Rules and terms
    { id: "r-final-set", category: "rules", level: 2, text: "What happens at 6–6 in the final set of a singles match at the Australian Open?", answer: "A tiebreak to 10 points", wrong: ["A tiebreak to 7 points", "Play on until someone leads by two games", "One sudden-death point"], why: "The winner still needs to lead by two points. All four majors now use this format.", source: AO },
    { id: "r-deuce", category: "rules", level: 1, text: "What is a score of 40–40 called?", answer: "Deuce", wrong: ["Advantage", "Let", "Love"], why: "From deuce, a player must win two points in a row to take the game.", source: SCORING },
    { id: "r-love", category: "rules", level: 1, text: "What does 'love' mean in a tennis score?", answer: "Zero", wrong: ["One", "A tie", "A replayed point"], why: "A 'love game' is one where the loser doesn't win a point.", source: SCORING },
    { id: "r-break-point", category: "rules", level: 1, text: "Who is one point from winning the game on a break point?", answer: "The returner", wrong: ["The server", "Either player", "The set leader"], why: "Winning the opponent's service game is a 'break of serve'.", source: GLOSSARY },
    { id: "r-bagel", category: "rules", level: 1, text: "What is a 'bagel'?", answer: "A set won 6–0", wrong: ["A set won 6–1", "A double fault", "A shot between the legs"], why: "The zero looks like a bagel. A 6–1 set is a 'breadstick'.", source: GLOSSARY },
    { id: "r-let", category: "rules", level: 1, text: "What is called when a serve clips the net and lands in the correct service box?", answer: "Let", wrong: ["Fault", "Ace", "Net point"], why: "The serve is replayed. There is no limit on lets in a row.", source: GLOSSARY },
    { id: "r-net-height", category: "rules", level: 3, text: "How high is the net at the centre of the court?", answer: "0.914 m", wrong: ["0.850 m", "1.000 m", "1.070 m"], why: "It is 3 feet at the centre strap and 1.07 m at the posts.", source: COURT },
    { id: "r-court-length", category: "rules", level: 3, text: "How long is a tennis court, baseline to baseline?", answer: "23.77 m", wrong: ["20.12 m", "25.60 m", "28.65 m"], why: "That is 78 feet. The length is the same for singles and doubles.", source: COURT },
    { id: "r-alley", category: "rules", level: 2, text: "Which part of the court is in play for doubles but not singles?", answer: "The tramlines", wrong: ["The service boxes", "No man's land", "The area behind the baseline"], why: "Also called alleys, they widen the court from 8.23 m to 10.97 m.", source: COURT },
    { id: "r-tiebreak-ends", category: "rules", level: 3, text: "How often do players change ends during a tiebreak?", answer: "Every 6 points", wrong: ["Every 2 points", "Every 4 points", "Only at the end"], why: "Otherwise, players change ends after every odd-numbered game.", source: SCORING },
    { id: "r-tiebreak-serve", category: "rules", level: 2, text: "How many points does the first server serve before the serve changes in a tiebreak?", answer: "1", wrong: ["2", "3", "4"], why: "After that first point, players take turns serving two points each.", source: SCORING },
    { id: "r-lucky-loser", category: "rules", level: 2, text: "What is a 'lucky loser'?", answer: "A player who lost in qualifying but gets a main draw place", wrong: ["A player who wins after saving match point", "A seed who loses in round one", "A player who advances by walkover"], why: "They take the place of someone who withdraws after qualifying has finished.", source: GLOSSARY },
    { id: "r-golden-slam", category: "rules", level: 2, text: "What must a player win, along with all four majors, for a Golden Slam?", answer: "Olympic gold", wrong: ["The Davis Cup", "The season-ending finals", "Every Masters event"], why: "Steffi Graf did it in singles within one year, 1988.", source: GLOSSARY },
    { id: "r-moonball", category: "rules", level: 2, text: "What is a 'moonball'?", answer: "A high, looping groundstroke", wrong: ["A serve at night", "A ball hit out of the stadium", "A very low slice"], why: "It buys time to recover and can disrupt an opponent's rhythm.", source: GLOSSARY },
    { id: "r-foot-fault", category: "rules", level: 1, text: "What is called if a server steps on the baseline before hitting the ball?", answer: "Foot fault", wrong: ["Let", "Hindrance", "Time violation"], why: "It counts as a fault, so on a second serve it costs the point.", source: GLOSSARY },
    { id: "r-tweener", category: "rules", level: 1, text: "What is a 'tweener'?", answer: "A shot hit between the legs", wrong: ["A shot down the middle", "A junior player", "A serve between two speeds"], why: "It's usually played when chasing down a lob with your back to the net.", source: GLOSSARY },
  ],
};

if (typeof module !== "undefined") module.exports = DATA;
