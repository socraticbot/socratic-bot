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

## Slack app settings (gotchas)

These matter whether you use the hosted app or run your own. Miss one and events or DMs look broken even when the deployment is fine.

1. **Socket Mode must be OFF.**  
   If Socket Mode is on, Slack will not deliver HTTP Event Subscriptions to your Request URL.

2. **Event Subscriptions Request URL must use `www`.**  
   Use `https://www.socratic.bot/api/slack/events`. The apex host (`https://socratic.bot/...`) responds with a `307` redirect, and Slack does not follow that for Event Subscriptions.

3. **App Home → Messages Tab must be enabled**, with users allowed to send messages.  
   Without that, opening a DM with the bot can show a blank screen even when `message.im` is subscribed. After you change scopes, events, or App Home settings, **reinstall the app** to the workspace so the install picks them up.

The checked-in manifest ([`slack-app-manifest.json`](slack-app-manifest.json)) already sets Socket Mode off and the `www` request URL. The Messages Tab is an App Home setting in the Slack UI; turn it on there after you create or update the app.

## Run it yourself

1. Open [Slack API apps](https://api.slack.com/apps) and create an app from [`slack-app-manifest.json`](slack-app-manifest.json). If you are not using socratic.bot, change the request URL and OAuth redirect URL — still use a host that does not redirect.
2. Confirm the three settings above (Socket Mode off, non-redirecting Request URL, Messages Tab on). Reinstall after any scope or event change.
3. Install the app to your workspace.
4. Set `SLACK_BOT_TOKEN`, `SLACK_SIGNING_SECRET`, and `XAI_API_KEY` on your deployment. The API key is yours.
5. Optional: `SLACK_ALLOWED_USER_IDS` and `SLACK_ALLOWED_CHANNEL_IDS` limit who can call the bot, and where. Leave them empty to answer anyone in the workspace.
6. Invite `@Socratic Bot` to a channel and mention it.

`GET /api/slack/events` reports whether Slack is configured. It never returns a secret.

## Local check

```
cd jsprojs/webapp
npm run dev
```

Slack needs a public HTTPS URL. Point the Slack event URL at a tunnel while you test, then switch it back to the `www` production URL.
