# Contributing

Thanks for helping build open source critical thinking tools.

## Start

1. Pick an issue labeled `good first issue`, or open a Discussion with an idea.
2. Comment on the issue so others know you are on it.
3. Open a small PR. One change per PR.

## Run it locally

```
cd jsprojs/webapp
npm install
echo "GROQ_API_KEY=<your free Groq key>" > .env.local
npm run dev
```

Before you open a PR:

```
npm test
npm run lint
npx tsc --noEmit -p .
npm run build
```

Optional live skill evals (needs API keys; not part of CI): `npm run eval:skill`. Details in `skills/socratic-skill/evals/README.md`.

## Rules

- The tutor asks, it does not tell. Keep it Socratic.
- Privacy first. Never log or store conversation text.
- Use only models whose providers do not train on prompts.
- Keep UI text short and plain.

## Questions

Ask in GitHub Discussions.
