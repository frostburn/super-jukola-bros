import { expect, it } from 'vitest';
import { begin, walk } from './field';
import type { Field } from './story';
const f: Field = {
  kind: 'field',
  rows: ['@...~1..~'],
  clues: [{ label: 'Pää', found: 'Perillä' }],
  rule: 'danger',
};
it('requires reaching the clue and rejects a move across the map edge', () => {
  const s = begin(f);
  expect(walk(f, s, 'left', false).at).toBe(0);
  expect(walk(f, s, 'use', false).done).toBe(false);
  expect(walk(f, { ...s, at: 5 }, 'use', false).done).toBe(true);
});
it('hazard freezes a failed run and story assistance lets the same move pass', () => {
  const s = { ...begin(f), at: 3, turn: 1 };
  const lost = walk(f, s, 'right', false);
  expect(lost.lost).toBe(true);
  expect(walk(f, lost, 'left', false)).toBe(lost);
  expect(walk(f, s, 'right', true).lost).toBe(false);
  expect(begin(f).at).toBe(0);
});
it('changes riders before the cold limit and keeps a blocked cargo push in place', () => {
  const relay: Field = { ...f, rule: 'relay', rows: ['@.......1'] };
  const cold = { ...begin(relay), at: 1, cold: 5 };
  expect(walk(relay, cold, 'right', false).lost).toBe(true);
  const rotated = walk(relay, cold, 'use', false);
  expect(walk(relay, rotated, 'right', false).lost).toBe(false);
  const cart: Field = { ...f, rule: 'haul', rows: ['@$#1.....'] };
  expect(walk(cart, begin(cart), 'right', false)).toMatchObject({ at: 0, box: 1 });
});
