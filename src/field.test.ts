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
