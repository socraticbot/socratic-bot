import { NextRequest } from 'next/server';
import { json } from '@/lib/server/http';
import { grokKeyWorks, hostedSlackConfigured, saveInstallApiKey } from '@/lib/server/slack-install';

/** Save the installer's own Grok API key. The key is encrypted and never returned. */
export async function POST(request: NextRequest) {
  if (!hostedSlackConfigured()) return json({ error: 'Slack install is not configured' }, 503);

  const cookie = request.cookies.get('slack_setup')?.value ?? '';
  const split = cookie.indexOf('.');
  const teamId = split > 0 ? cookie.slice(0, split) : '';
  const setupToken = split > 0 ? cookie.slice(split + 1) : '';
  if (!teamId || !setupToken) return json({ error: 'Install Socratic Bot in Slack first' }, 401);

  let apiKey = '';
  try {
    const body = (await request.json()) as { apiKey?: unknown };
    apiKey = typeof body.apiKey === 'string' ? body.apiKey.trim() : '';
  } catch {
    return json({ error: 'Invalid JSON' }, 400);
  }
  if (!apiKey) return json({ error: 'API key is required' }, 400);

  if (!(await grokKeyWorks(apiKey))) return json({ error: 'That API key was not accepted' }, 400);

  const saved = await saveInstallApiKey(teamId, setupToken, apiKey, process.env.SLACK_KEY_SECRET!.trim());
  if (!saved) return json({ error: 'Install Socratic Bot in Slack first' }, 401);
  return json({ ok: true });
}
