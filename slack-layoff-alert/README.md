# Slack layoff alert

Posts a message to Slack when a company on your watchlist files an SEC 8-K under Item 2.05 (layoffs or restructuring).

1. Create a Slack [incoming webhook](https://api.slack.com/messaging/webhooks).
2. Get a RapidAPI key for the [EjectSeat API](https://rapidapi.com/adminacellc/api/ejectseat-layoff-risk-api?utm_source=github&utm_medium=examples&utm_campaign=slack) (free Basic plan).
3. Run daily:

```bash
RAPIDAPI_KEY=... SLACK_WEBHOOK_URL=... WATCHLIST=INTC,PLTK node alert.mjs
```

Leave `WATCHLIST` empty to get every filing. Store the key and webhook as secrets, not in code.
