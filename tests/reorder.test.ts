import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MAX_FAVS, MAX_HISTORY, cleanFavs, cleanHistory, pushBasket, summaryOf, toggleFav, type Line } from '../src/features/reorder/logic';
import { en, ar } from '../src/features/reorder/strings';

const known = ['zaatar', 'cheese', 'tea', 'kaak'];
const line = (id: string, qty = 1, extras: string[] = []): Line => ({ id, size: '', extras, qty });

test('a favourite toggles on and off, and unknown items are never added', () => {
  let favs = toggleFav([], 'tea', known);
  assert.deepEqual(favs, ['tea']);
  favs = toggleFav(favs, 'tea', known);
  assert.deepEqual(favs, []);
  assert.deepEqual(toggleFav([], 'truffle', known), [], 'not on the menu');
});

test('favourites stop at the limit', () => {
  const many = Array.from({ length: MAX_FAVS + 5 }, (_, i) => `item${i}`);
  let favs: string[] = [];
  for (const id of many) favs = toggleFav(favs, id, many);
  assert.equal(favs.length, MAX_FAVS);
});

test('stored favourites keep only known, unique ids', () => {
  assert.deepEqual(cleanFavs(['tea', 'tea', 'ghost', 4, 'zaatar'], known), ['tea', 'zaatar']);
  assert.deepEqual(cleanFavs({ tea: true }, known), []);
});

test('the newest basket comes first and only the last few are kept', () => {
  let history: ReturnType<typeof pushBasket> = [];
  for (let i = 0; i < MAX_HISTORY + 2; i++) history = pushBasket(history, [line('tea', i + 1)], 1000 + i);
  assert.equal(history.length, MAX_HISTORY);
  assert.equal(history[0].at, 1000 + MAX_HISTORY + 1);
  assert.equal(history[0].lines[0].qty, MAX_HISTORY + 2);
});

test('an empty basket is never stored', () => {
  assert.deepEqual(pushBasket([], [], 5), []);
});

test('a stored basket keeps its good lines and drops the rest', () => {
  const raw = [
    {
      at: 1700000000000,
      lines: [
        { id: 'zaatar', size: 'large', extras: ['cheese', 'bogus', 3], qty: 2 },
        { id: 'ghost', size: '', extras: [], qty: 1 },
        { id: 'tea', size: '', extras: [], qty: 0 },
        { id: 'kaak', size: '', extras: [], qty: 2.5 },
        null,
      ],
    },
    { at: 'yesterday', lines: [line('tea')] },
    { at: 1, lines: [{ id: 'ghost', qty: 1 }] },
  ];
  const out = cleanHistory(raw, known);
  assert.equal(out.length, 1, 'only the first entry survives');
  assert.deepEqual(out[0].lines, [{ id: 'zaatar', size: 'large', extras: ['cheese'], qty: 2 }]);
});

test('quantities in stored baskets are capped', () => {
  const out = cleanHistory([{ at: 1, lines: [{ id: 'tea', size: '', extras: [], qty: 5000 }] }], known);
  assert.equal(out[0].lines[0].qty, 99);
});

test('garbage in storage gives no history', () => {
  for (const raw of [null, 'x', {}, [null, 3, 'a']]) assert.deepEqual(cleanHistory(raw, known), []);
});

test('the summary names each line and its quantity', () => {
  const names = { zaatar: 'Zaatar', tea: 'Sage tea' };
  assert.equal(summaryOf([line('zaatar', 2), line('tea', 1)], names, ', '), '2 × Zaatar, 1 × Sage tea');
  assert.equal(summaryOf([line('mystery', 1)], names, ', '), '1 × mystery');
});

test('Arabic copy has the same keys as English', () => {
  const keys = (v: unknown, at = ''): string[] =>
    v && typeof v === 'object' ? Object.entries(v).flatMap(([k, x]) => keys(x, `${at}.${k}`)) : [at];
  assert.deepEqual(keys(ar).sort(), keys(en).sort());
});
