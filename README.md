# Socratic Bot

**Try the daily bias mini app on Farcaster: [socratic.bot/farcaster](https://www.socratic.bot/farcaster)**

One cognitive bias a day. Spot it in a real-life scenario, then talk it through with a Socratic tutor that asks questions to help you think. Keep a streak and, if you like, join the leaderboard. Available in English, 中文, Deutsch and Español.

Share the link in a cast and it opens as a mini app inside Farcaster. It also works in any browser.

## What it is

Socratic Bot is a free, open-source critical-thinking tutor. Its goal is to help people reason better on their own, so they need it less over time.

- **Socratic chat** ([socratic.bot/chat](https://www.socratic.bot/chat)): one question at a time, naming the reasoning move it uses, never giving a verdict on contested values.
- **Bias of the day**: a spot-the-bias card with instant feedback and a "Try this" thinking tool. Every 7th day reviews an earlier bias.
- **Play** ([socratic.bot/play](https://www.socratic.bot/play)): a swipe-to-zoom feed of short lessons on thinking clearly.
- **Slack** ([socratic.bot/slack](https://www.socratic.bot/slack)): mention the bot in a channel or DM; each workspace uses its own Grok API key.
- **Agent Skill** ([socratic.bot/skill](https://www.socratic.bot/skill)): portable `socratic-skill` for Claude Code, Cursor, Codex, Claude.ai, ChatGPT, or any LLM.
- **Private by default**: only models whose providers don't train on prompts, no conversation text stored or logged, and a crisis check that runs before any model call.

<img width="972" height="727" alt="Socratic Bot chat" src="https://github.com/user-attachments/assets/ae256080-0d65-4d6b-aa4c-a59b248a0cd8" />

## socratic-skill

Portable [Agent Skill](https://agentskills.io/specification) with the same core tutor rules as the live site (safety first, one question at a time, MIT, no conversation storage). Setup page: **[socratic.bot/skill](https://www.socratic.bot/skill)**.

```bash
npx skills add socraticbot/socratic-bot --skill socratic-skill
```

**Five modes** (default = Everyday Socratic Tutor; ask to switch):

1. Everyday Socratic Tutor
2. Steelman Arena
3. Pre-mortem
4. Bias Spotter (your own reasoning only)
5. Scout Check

**Strictness** (default = **Stuck Valve**): stay Socratic while you reason; if you sincerely try and remain stuck, or ask for a hint, you get a brief nudge and a question back. Say `strict mode` for questions only until you explicitly exit.

Also available as downloads from `/skill`: Claude.ai zip, ChatGPT custom instructions, and a plain system prompt. Source of truth: [`skills/socratic-skill/`](skills/socratic-skill), kept in sync with `jsprojs/webapp/lib/tutor/prompt.ts` and `safety.ts` via `npm run check:socratic-skill`.

Opt-in behavioral evals (not in CI): see [`skills/socratic-skill/evals/README.md`](skills/socratic-skill/evals/README.md) and run `npm run eval:skill` from `jsprojs/webapp` with a provider API key.

## Guides

- [Building a Farcaster Mini App](docs/farcaster-mini-app-guide.md): how socratic.bot/farcaster works, the manifest and signing, Quick Auth, Neynar notifications, streaks and a leaderboard, and the gotchas we hit.
- [Tutor API](docs/tutor-api.md): `POST /api/tutor` with your own Grok API key. The site does not store that key.
- [Slack bot](docs/slack-bot.md): Add to Slack or self-host, plus the Event Subscriptions gotchas (Socket Mode off, `www` request URL, Messages Tab).

## Run it locally

The live app is the Next.js project in [`jsprojs/webapp`](jsprojs/webapp) (Vercel, AI SDK, Vercel AI Gateway).

```
cd jsprojs/webapp
npm install
echo "AI_GATEWAY_API_KEY=<your key>" > .env.local
npm run dev     # http://localhost:3000/farcaster
npm test        # unit tests
```

Streaks and the leaderboard also need Upstash Redis and `NEYNAR_API_KEY`. Without them, those features switch themselves off. Full env list: [`jsprojs/webapp/ENV_VARIABLES.md`](jsprojs/webapp/ENV_VARIABLES.md).

## Repository

| Path | What it is |
| --- | --- |
| `jsprojs/webapp` | The live site: chat, bias of the day, Play, Slack, Skill, tutor API |
| `skills/socratic-skill` | Portable Agent Skill (`SKILL.md` + references + exports) |
| `pylibs/zoo` | The original depth-first Socratic workflows (dfs_v1, dfs_v2) and prompts |
| `pylibs/chat` | The 2024 chat framework that `pylibs/zoo` uses |
| `docs` | Guides |

The earlier 2024 projects (`pyprojs`, `jsprojs/mvp`, `jsprojs/farcaster`, `magictool`) were removed. To see them, check out commit `11fed10` on `main`.

## Where it's heading

The longer-term vision is a user-owned tutor: model choice for privacy and comparison, wallet-based identity, and decentralized storage (ENS, Swarm, Arkiv), added only where they keep conversations private.
