# Break Point

An Australian Open quiz scored like a tennis match. Plain HTML, CSS and JavaScript, with no build step.

Play at https://napper1.github.io/break-point/, or open `index.html` in a browser. Progress and saved questions stay in that browser.

## Installing on a phone

- **iPhone:** open the link in Safari, tap Share, then Add to Home Screen.
- **Android:** open the link in Chrome, then choose Install app from the menu.

It works offline after the first visit and picks up new content when it's opened online. Merging to `main` publishes the site.

If you add a file that the app loads, add it to `ASSETS` in `sw.js` too. The tests check this.

## Updating the news and rankings

Most content is in `data/data.js`:

- `UPDATES` fills "What's changed" on the News tab. Add an entry at the top for each refresh, with a dot point for each change readers would care about. Its date becomes the "last updated" date.
- `rankingsDate` is shown in the app.
- `stories` and `keyDates` fill the News tab. Mark Australian Open stories with `ao: true`.
- `players` drives the top 10 screen, and questions about rankings, titles, coaches and results are generated from it.
- `questions` holds the handwritten questions. Give each a unique `id`, and use a new `id` if the answer changes.

Player profiles are in `data/profiles.js`: Grand Slam results, 2026 titles, facts and each player's `schedule` before the Australian Open. Past events are hidden automatically.

The Australians list on the Players tab is in `data/aussies.js`. The comment at the top explains the format.

Australian Open finals are in `data/finals.js`. Add each new year at the top.

The Scores tab is filled from `data/matches.js`, with one entry per day. [DAILY_UPDATE.md](DAILY_UPDATE.md) has the steps for refreshing the app each day of the tournament.

Then run the tests, which also check the data (Node 18 or later):

```bash
node --test tests/*.test.js
```

The same tests run on every pull request, and must pass before it can be merged into `main`.

A fan project, not affiliated with Tennis Australia or the Australian Open.
