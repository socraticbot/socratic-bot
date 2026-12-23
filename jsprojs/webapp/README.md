# webapp

Next.js app for [socratic.bot](https://www.socratic.bot): Socratic chat, bias of the day, Farcaster mini app, Play, Slack bot, and `POST /api/tutor`.

## Develop

```bash
npm install
cp .env.local.example .env.local   # set at least one model API key
npm run dev                        # http://localhost:3000
npm test
npx tsc --noEmit -p .
npm run lint
```

Environment variables: [ENV_VARIABLES.md](./ENV_VARIABLES.md).

Product and setup guides live in the repo root:

- [README](../../README.md)
- [Farcaster mini app](../../docs/farcaster-mini-app-guide.md)
- [Tutor API](../../docs/tutor-api.md)
- [Slack bot](../../docs/slack-bot.md)

## Deploy

Root directory on Vercel is `jsprojs/webapp`. Production deploys from `main`. Set the same env vars in the Vercel project (see ENV_VARIABLES.md).
