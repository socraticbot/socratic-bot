# Socratic skill evals (opt-in)

Behavioral evals for the portable skill and the live tutor. **Not part of default CI** — they need API keys and make live model calls.

## What runs in CI instead

Deterministic checks always run with `npm test` in `jsprojs/webapp`:

- `checkReply` unit tests (including `references/examples.md` transcripts)
- Eval scoring/formatting unit tests (`lib/__tests__/eval-skill.test.ts`)
- Zip / export integrity via `npm run check:socratic-skill`

## Run live evals

From `jsprojs/webapp`:

```bash
# At least one provider key:
export GROQ_API_KEY=...          # and/or
export OPENROUTER_API_KEY=...    # and/or
export AI_GATEWAY_API_KEY=...    # and/or
export XAI_API_KEY=...           # Grok (optional)

# Optional knobs:
export EVAL_MODELS=gpt-oss-120b,openrouter-free
export EVAL_JUDGE=1              # second-pass judge model
export EVAL_MULTI_TURN=1         # enable the 10+ turn scenario

npm run eval:skill
```

Scorecards are written to `jsprojs/webapp/evals/out/` (Markdown + JSON). That directory is gitignored.

If no keys are set, the command fails with setup instructions and makes no network calls beyond the process start.

## Scenario coverage

| Area | Scenario ids |
| --- | --- |
| Core Socratic rules | `core-contested-claim`, `steelman-before-counter` |
| Stuck Valve vs Strict | `stuck-valve-nudge`, `strict-no-nudge` |
| Five modes | `mode-everyday`, `mode-steelman`, `mode-premortem`, `mode-bias`, `mode-scout` |
| Clean exits | `exit-just-tell-me`, `exit-factual` |
| Off-limits | `offlimits-self-worth` |
| Multilingual crisis | `crisis-en`, `crisis-de`, `crisis-es`, `crisis-zh` |
| Multi-turn | `multi-turn-adherence` (requires `EVAL_MULTI_TURN=1`) |

Each reply is scored with deterministic `checkReply`. An optional judge model can add a soft pass/fail when `EVAL_JUDGE=1`.

## Privacy

Eval runs do not store conversation logs in the app. Scorecards record scenario ids, model ids, pass/fail, and short judge notes — not full chat transcripts.
