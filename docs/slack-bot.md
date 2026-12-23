# Slack bot

The smallest setup is the [tutor API](tutor-api.md). A Slack app, or any other client, can call it with its own Grok API key. That path needs no extra deployment secrets.

Anyone can also add Socratic Bot to a Slack workspace. Mention `@Socratic Bot` and it answers in the thread with one Socratic question. Direct messages work too.

Each workspace uses its own Grok API key. The public web chat and the Farcaster mini app stay on the free open models in `lib/models.ts`.

The app does not log or store conversation text. Slack keeps the thread, and the bot reads that thread when someone mentions it again. Grok requests set `store: false`.

## Add it to a workspace

When the hosted Slack app is configured, open `/slack` on the site and choose **Add to Slack**. After Slack asks for approval, paste that workspace's own Grok API key. Then invite `@Socratic Bot` to a channel.

The hosted install needs these deployment variables:

| Variable | What it is |
| --- | --- |
| `SLACK_CLIENT_ID` | Slack app client id |
| `SLACK_CLIENT_SECRET` | Slack app client secret |
| `SLACK_SIGNING_SECRET` | Slack app signing secret |
| `SLACK_KEY_SECRET` | Secret used to encrypt stored bot tokens and API keys |
| `NEXT_PUBLIC_APP_URL` | Public site URL, used for the OAuth redirect |

Hosted installs also need Upstash Redis, so each workspace's encrypted key survives across requests.

## Run it yourself

1. Open [Slack API apps](https://api.slack.com/apps) and create an app from [`slack-app-manifest.json`](slack-app-manifest.json). Change the request URL and redirect URL if you are not using socratic.bot.
2. Install the app to your workspace.
3. Set `SLACK_BOT_TOKEN`, `SLACK_SIGNING_SECRET`, and `XAI_API_KEY` on your deployment. The API key is yours.
4. Optional: `SLACK_ALLOWED_USER_IDS` and `SLACK_ALLOWED_CHANNEL_IDS` limit who can call the bot, and where. Leave them empty to answer anyone in the workspace.
5. Invite `@Socratic Bot` to a channel and mention it.

`GET /api/slack/events` reports whether Slack is configured. It never returns a secret.

## Local check

```
cd jsprojs/webapp
npm run dev
```

Slack needs a public HTTPS URL. Point the Slack event URL at a tunnel while you test, then switch it back.
