# Break Point

An Australian Open quiz scored like a tennis match. Plain HTML, CSS and JavaScript, with no build step.

Open `index.html` in a browser to play. Progress is saved in that browser.

## Updating the news and rankings

All content is in `data/data.js`:

- `lastUpdated` and `rankingsDate` are shown in the app.
- `stories` and `keyDates` fill the News tab. Mark Australian Open stories with `ao: true`.
- `players` drives the top 10 screen, and questions about rankings, titles, coaches and results are generated from it.
- `questions` holds the handwritten questions. Give each a unique `id`, and use a new `id` if the answer changes.

Then run the tests, which also check the data (Node 18 or later):

```bash
node --test tests/*.test.js
```

A fan project, not affiliated with Tennis Australia or the Australian Open.
