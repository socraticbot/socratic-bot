import { NextResponse } from 'next/server';
import { slackAuthorizeUrl } from '@/lib/server/slack-install';

/** Start Slack OAuth so another workspace can add the bot. */
export async function GET() {
  const url = slackAuthorizeUrl();
  if (!url) return NextResponse.json({ error: 'Slack install is not configured' }, { status: 503 });
  return NextResponse.redirect(url);
}
