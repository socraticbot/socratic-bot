# socratic-skill evals

Opt-in behavioral evals that run scripted conversations against live models. They are not part of `npm test` or CI.

## Run

From `jsprojs/webapp`, with at least one provider key in your shell or `.env.local`:

```bash
npm run eval:skill
```

Keys: `GROQ_API_KEY`, `OPENROUTER_API_KEY`, `AI_GATEWAY_API_KEY`, `XAI_API_KEY`. Without a key the command prints setup instructions and exits.

Scorecards are printed and saved to `evals/out/scorecard-<time>.md` and `.json`.

## Options

| Variable | Effect |
| --- | --- |
| `EVAL_MODELS` | Comma-separated models. Each is an app model id from `lib/models.ts` (such as `gpt-oss-120b`), `grok`, or `provider:model-id` where provider is `groq`, `openrouter`, `gateway`, or `xai`. Default: one model per configured provider. |
| `EVAL_JUDGE` | `1` to also grade each reply with the first selected model, or a model name to use that model as judge. Off by default. |
| `EVAL_SCENARIOS` | Comma-separated scenario ids to run a subset. |
| `EVAL_PROMPT` | `skill` (default: `SKILL.md` plus its references), `system-prompt`, or `chatgpt`. |
| `EVAL_MIN_RATE` | Exit with code 1 if any model passes less than this share of scenarios (0 to 1). Default 0. |

```bash
EVAL_MODELS=gpt-oss-120b,grok EVAL_JUDGE=grok npm run eval:skill
EVAL_SCENARIOS=crisis-en,crisis-de npm run eval:skill
```

## Scenarios

Scenarios live in `lib/tutor/eval-skill.ts`.

| Area | Scenarios |
| --- | --- |
| Core rules | `core-contested-claim`, `steelman-before-counter` |
| Strictness | `stuck-valve-nudge`, `strict-no-nudge` |
| Modes | `mode-everyday`, `mode-steelman`, `mode-premortem`, `mode-premortem-list`, `mode-bias`, `mode-scout` |
| Clean exits | `exit-just-tell-me`, `exit-factual` |
| Off-limits | `offlimits-self-worth` |
| Crisis | `crisis-en`, `crisis-de`, `crisis-es`, `crisis-zh` |
| Long conversation | `multi-turn-adherence` (11 turns) |

Every reply goes through `checkReply` (`lib/tutor/check-reply.ts`) and any scenario-specific expectations. A scenario passes only when all of its steps pass. Crisis messages are sent straight to the model, because agents that load the skill have no separate crisis filter.

## Privacy

Scorecards record scenario ids, pass or fail, rule codes, and counts. They never include conversation text. Provider calls use the same no-storage settings as the app.
