/**
 * Feature events for Google Analytics, which only loads on chessgpt.com
 * (see app.html); elsewhere this does nothing. Send event names and coarse
 * values only: never usernames, games, positions or anything the user typed.
 */
type Params = Record<string, string | number | boolean>;

export function track(event: string, params: Params = {}): void {
  try {
    const gtag = (globalThis as { gtag?: (...args: unknown[]) => void }).gtag;
    gtag?.('event', event, params);
  } catch {
    // Analytics must never break the app.
  }
}
