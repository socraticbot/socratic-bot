# Environment Variables

This document lists all environment variables required for the Socratic Bot webapp.

## Required Environment Variables

### Model APIs (set at least one)
```bash
GROQ_API_KEY=your_groq_api_key
OPENROUTER_API_KEY=your_openrouter_api_key
OPENROUTER_MODEL=openai/gpt-oss-120b:free   # optional
AI_GATEWAY_API_KEY=your_vercel_ai_gateway_api_key
```
The tutor tries the chosen model first, then the others in the order of `lib/models.ts`. It skips a model whose API key is not set.

- `GROQ_API_KEY`: Groq free plan. Serves the default model, `openai/gpt-oss-120b`. Get a key at console.groq.com.
- `OPENROUTER_API_KEY`: OpenRouter `:free` models, the first fallback. Each request sets `data_collection: "deny"`, so OpenRouter uses only providers that do not store or train on prompts. `OPENROUTER_MODEL` picks the model.
- `AI_GATEWAY_API_KEY`: Vercel AI Gateway, the last fallback. Must start with `vck_`. The free tier is $5 of credit every 30 days, so it runs out quickly on its own.

### Slack bot (optional)
```bash
# Hosted "Add to Slack". Each workspace then pastes its own Grok API key.
SLACK_CLIENT_ID=your_slack_client_id
SLACK_CLIENT_SECRET=your_slack_client_secret
SLACK_SIGNING_SECRET=your_signing_secret
SLACK_KEY_SECRET=a_long_random_string
NEXT_PUBLIC_APP_URL=https://www.socratic.bot

# Or run one workspace yourself:
# SLACK_BOT_TOKEN=xoxb-your-bot-token
# SLACK_SIGNING_SECRET=your_signing_secret
# XAI_API_KEY=your_grok_api_key
# SLACK_ALLOWED_USER_IDS=U111,U222
# SLACK_ALLOWED_CHANNEL_IDS=C111
# SLACK_GROK_MODEL=grok-4.7
# XAI_BASE_URL=https://api.grok.com/v1
```
Slack replies use the workspace's own API key. The public chat and Farcaster mini app do not. Setup steps are in [`docs/slack-bot.md`](../../docs/slack-bot.md).

### Chat Password Protection
```bash
CHAT_PASSWORD=your_secure_password_here
```
Password required to access the `/chat` page. This prevents unauthorized usage and protects against unexpected costs.
**IMPORTANT**: Set a strong password before deployment. If not set, chat access will be denied.

### Daily reminders (optional)
```bash
CRON_SECRET=a_long_random_string
```
Protects `/api/cron/reminders`, which Vercel Cron calls daily (see `vercel.json`). Vercel sends it automatically as a bearer token. Reminders also need Upstash Redis and `NEYNAR_API_KEY`; without any of them the cron route returns 503 and nothing is sent.

### Mistral Model
```bash
MISTRAL_MODEL=mistral/mistral-large-latest
```
Mistral model identifier to use via Vercel AI Gateway. Defaults to `mistral/mistral-large-latest`.

### Swarm
```bash
SWARM_GATEWAY_URL=https://gateway.ethswarm.org
```
Swarm gateway URL. Defaults to public gateway if not set.

### Wallet Authentication
```bash
WALLETCONNECT_PROJECT_ID=your_walletconnect_project_id
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_walletconnect_project_id
```
WalletConnect project ID for wallet connections. Get this from [WalletConnect Cloud](https://cloud.walletconnect.com/).

### Encryption
```bash
ENCRYPTION_SECRET=your_encryption_secret
```
Secret key for encrypting user data before storing in Swarm. Should be a strong random string.

### Environment
```bash
NODE_ENV=development
```
Node environment. Set to `production` for production builds.

### Next.js
```bash
NEXT_PUBLIC_APP_URL=http://localhost:3000
```
Public URL of the application. Used for redirects and API calls.

## Setup Instructions

1. Copy this file to `.env.local` in the webapp directory
2. Fill in all required values
3. For production, set these in Vercel dashboard under Project Settings → Environment Variables

## Security Notes

- Never commit `.env.local` or `.env` files
- Use Vercel's environment variables for production secrets
- Rotate secrets regularly
- Use different secrets for development and production
