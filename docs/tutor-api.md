# Tutor API

`POST /api/tutor` returns one Socratic reply. The caller sends their own Grok API key. The site does not need that key stored in its deployment settings.

The public chat and the Farcaster mini app stay on the free open models. This endpoint is separate.

The key is used for that request only. It is not stored or logged. Conversation text is not stored or logged. Crisis language gets the helpline reply and is not sent to the model.

## Call it

```
curl https://www.socratic.bot/api/tutor \
  -H "Authorization: Bearer $XAI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"messages":[{"role":"user","content":"Three five-star reviews, so it is the best restaurant in town."}]}'
```

A successful reply looks like `{ "reply": "...", "model": "grok-4.7" }`.

Send the recent conversation as `messages`, with `user` and `assistant` turns. The last message must be from the user. Optional fields: `biasSlug`, `locale`.

`GET /api/tutor` describes the endpoint. It never returns a key.

## Slack

A Slack app can call this endpoint with the workspace's own key. The Slack bot token stays in that Slack app. The Grok key stays with the person or workspace that owns it.

For the hosted bot on this site (Add to Slack, mentions, and DMs), see [slack-bot.md](slack-bot.md).
