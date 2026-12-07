import { json, notConfigured } from '@/lib/server/http';
import { isNeynarConfigured, trustedProfiles } from '@/lib/server/neynar';
import { topAccuracy } from '@/lib/server/players';
import { getRedis } from '@/lib/server/redis';

const BOARD_SIZE = 10;
const MIN_PLAYS = 5;

/** Top opted-in players by accuracy (spotted/plays), requiring at least MIN_PLAYS plays. */
export async function GET() {
  const redis = getRedis();
  if (!redis || !isNeynarConfigured()) return notConfigured();

  const candidates = await topAccuracy(redis, MIN_PLAYS, BOARD_SIZE * 3);
  const profiles = await trustedProfiles(candidates.map((c) => c.fid));
  const entries = candidates
    .filter((c) => profiles.has(c.fid))
    .slice(0, BOARD_SIZE)
    .map((c) => ({ ...profiles.get(c.fid)!, accuracy: c.accuracy, spotted: c.spotted, plays: c.plays }));

  return json({ entries, minPlays: MIN_PLAYS }, 200, { 'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300' });
}
