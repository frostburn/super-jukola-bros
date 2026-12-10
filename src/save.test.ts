import { expect, it } from 'vitest';
import { bookmark, recover } from './save';
it('migrates a draft scene bookmark and round-trips the completed encounter', () => {
  expect(recover('{"v":1,"chapter":"01","scene":"savu","ended":false}')).toEqual(bookmark(0, 0));
  const s = bookmark(0, 0, false, 'Kaikki löytyivät.');
  expect(recover(JSON.stringify(s))).toEqual(s);
});
it('recovers gracefully from corrupted, stale and impossible ending saves', () => {
  expect(recover('oops')).toBeUndefined();
  expect(recover('{"v":1,"chapter":"01","scene":"other","ended":true}')).toBeUndefined();
  expect(recover(JSON.stringify(bookmark(0, 0, true)))?.ended).toBe(false);
});
