import { describe, expect, it } from 'vitest';
import { domainManifestSchema } from '@farcaster/miniapp-core';
import manifest from '../../public/.well-known/farcaster.json';
import { isChristmasSeason, logoSrc, splashPath } from '@/lib/seasonal';

const utc = (y: number, m: number, d: number, h = 12) => new Date(Date.UTC(y, m - 1, d, h));

describe('isChristmasSeason', () => {
  it('runs from 1 December to 6 January, UTC', () => {
    expect(isChristmasSeason(utc(2026, 11, 30, 23))).toBe(false);
    expect(isChristmasSeason(utc(2026, 12, 1, 0))).toBe(true);
    expect(isChristmasSeason(utc(2026, 12, 25))).toBe(true);
    expect(isChristmasSeason(utc(2027, 1, 6, 23))).toBe(true);
    expect(isChristmasSeason(utc(2027, 1, 7, 0))).toBe(false);
    expect(isChristmasSeason(utc(2027, 7, 1))).toBe(false);
  });

  it('picks the Santa art only in season', () => {
    expect(logoSrc(utc(2026, 12, 12))).toBe('/socraticlogo-santa.png');
    expect(logoSrc(utc(2027, 2, 1))).toBe('/socraticlogo.png');
    expect(splashPath(utc(2026, 12, 12))).toBe('/splash-200-santa.png');
    expect(splashPath(utc(2027, 2, 1))).toBe('/splash-200.png');
  });
});

describe('farcaster.json', () => {
  it('is a valid domain manifest', () => {
    expect(domainManifestSchema.safeParse(manifest).success).toBe(true);
  });

  it('serves icons from the exact registered host', () => {
    for (const url of [manifest.miniapp.iconUrl, manifest.miniapp.splashImageUrl]) {
      expect(new URL(url).host).toBe('www.socratic.bot');
    }
  });
});
