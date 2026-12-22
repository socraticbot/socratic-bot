import { NextRequest, NextResponse } from 'next/server';
import {
  exchangeSlackCode,
  hostedSlackConfigured,
  newSetupToken,
  saveInstall,
  SETUP_TTL_SECONDS,
} from '@/lib/server/slack-install';

/** Finish Slack OAuth, then send the installer to the API key form. */
export async function GET(request: NextRequest) {
  const origin = request.nextUrl.origin;
  if (!hostedSlackConfigured()) {
    return NextResponse.redirect(new URL('/slack?error=not-configured', origin));
  }
  const code = request.nextUrl.searchParams.get('code');
  if (!code) return NextResponse.redirect(new URL('/slack?error=missing-code', origin));

  try {
    const install = await exchangeSlackCode(code);
    const setupToken = newSetupToken();
    await saveInstall(install, setupToken, process.env.SLACK_KEY_SECRET!.trim());
    const response = NextResponse.redirect(new URL('/slack/setup', origin));
    response.cookies.set('slack_setup', `${install.teamId}.${setupToken}`, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: SETUP_TTL_SECONDS,
      path: '/',
    });
    return response;
  } catch (error) {
    const codeName = error instanceof Error ? error.message : 'oauth_failed';
    console.error('[slack] oauth failed', { code: codeName });
    return NextResponse.redirect(new URL('/slack?error=oauth', origin));
  }
}
