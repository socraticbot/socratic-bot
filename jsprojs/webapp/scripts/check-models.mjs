// Checks that every AI Gateway model in lib/models.ts exists in the gateway
// catalog and has no_training: "all". Groq and OpenRouter models are not
// checked here (see the comment at the top of lib/models.ts). Run with `npm run check:models`.
import { readFileSync } from 'node:fs';

const source = readFileSync(new URL('../lib/models.ts', import.meta.url), 'utf8');
const ids = [...source.matchAll(/route: 'gateway',\s*upstreamId: '([^']+)'/g)].map((m) => m[1]);

const res = await fetch('https://ai-gateway.vercel.sh/v1/models');
const catalog = new Map((await res.json()).data.map((m) => [m.id, m]));

let failed = false;
for (const id of ids) {
  const model = catalog.get(id);
  const ok = model && model.no_training === 'all';
  if (!ok) failed = true;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${id} ${model ? `no_training=${model.no_training}` : 'missing from catalog'}`);
}
process.exit(failed ? 1 : 0);
