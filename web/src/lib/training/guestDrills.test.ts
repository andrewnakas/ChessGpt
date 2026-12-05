import { describe, expect, it } from 'vitest';
import type { DailyStatus } from '$lib/api/types';
import { overview } from './guestDrills';

const daily: DailyStatus = {
  date: '2026-12-05',
  technique: 'fork',
  label: 'Fork',
  set_id: null,
  done: false,
  streak: 0
};

describe('guest drill focus', () => {
  it('offers the basics, not "your mistakes", before any game is analysed', () => {
    const o = overview([], daily);
    expect(o.focus).toEqual(['hanging_piece', 'fork']);
    expect(o.focus_from_games).toBe(0);
  });

  it('counts only drillable, distinct mistake tags as the player\'s own', () => {
    const o = overview(['pin', 'pin', 'not_a_technique'], daily);
    expect(o.focus).toEqual(['pin', 'hanging_piece', 'fork']);
    expect(o.focus_from_games).toBe(1);
  });

  it('puts the player\'s own weaknesses first', () => {
    const o = overview(['fork', 'pin', 'skewer', 'back_rank'], daily);
    expect(o.focus.slice(0, 2)).toEqual(['fork', 'pin']);
    expect(o.focus_from_games).toBe(3);
  });
});
