/**
 * Seasonal art. From 1 December to 6 January (UTC), Socratic Bot wears a Santa hat.
 * The Farcaster app icon in public/.well-known/farcaster.json is static: switch it back by hand.
 */
export function isChristmasSeason(date: Date = new Date()): boolean {
  const month = date.getUTCMonth();
  return month === 11 || (month === 0 && date.getUTCDate() <= 6);
}

/** The small logo used in the navbar and on pages. */
export function logoSrc(date?: Date): string {
  return isChristmasSeason(date) ? '/socraticlogo-santa.png' : '/socraticlogo.png';
}

/** The 200x200 splash shown while the Mini App loads. */
export function splashPath(date?: Date): string {
  return isChristmasSeason(date) ? '/splash-200-santa.png' : '/splash-200.png';
}
