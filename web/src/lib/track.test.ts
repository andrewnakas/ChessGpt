import { afterEach, describe, expect, it, vi } from 'vitest';
import { track } from './track';

const g = globalThis as { gtag?: unknown };

describe('track', () => {
  afterEach(() => {
    delete g.gtag;
  });

  it('does nothing without Google Analytics', () => {
    expect(() => track('play_start', { side: 'white' })).not.toThrow();
  });

  it('sends a GA event', () => {
    const gtag = vi.fn();
    g.gtag = gtag;
    track('play_end', { outcome: 'win', bot_elo: 1200 });
    expect(gtag).toHaveBeenCalledWith('event', 'play_end', { outcome: 'win', bot_elo: 1200 });
  });

  it('never throws when gtag does', () => {
    g.gtag = () => {
      throw new Error('blocked');
    };
    expect(() => track('coach_explain')).not.toThrow();
  });
});
