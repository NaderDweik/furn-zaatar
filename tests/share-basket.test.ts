import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MAX_LINES, MAX_TOKEN, basketTotal, cleanLines, decodeBasket, encodeBasket, fromToken, toToken, unitPrice, type Catalog, type Line } from '../src/features/share-basket/logic';
import { en, ar } from '../src/features/share-basket/strings';

const catalog: Catalog = {
  zaatar: { price: 0.5, sizes: [], extras: [] },
  cheese: {
    price: 1,
    sizes: [{ id: 'regular', delta: 0 }, { id: 'large', delta: 0.3 }],
    extras: [{ id: 'oil', delta: 0.1 }, { id: 'cheese', delta: 0.5 }],
  },
  tea: { price: 0.5, sizes: [{ id: 'small', delta: 0 }, { id: 'large', delta: 0.25 }], extras: [] },
};
const line = (id: string, qty = 1, size = '', extras: string[] = []): Line => ({ id, size, extras, qty });

test('a basket round-trips through the link unchanged, extras sorted', () => {
  const lines = [line('cheese', 2, 'large', ['oil', 'cheese']), line('zaatar', 5)];
  const token = encodeBasket(lines);
  assert.ok(token);
  assert.match(token, /^[A-Za-z0-9_-]+$/, 'base64url only: no + / = in the link');
  assert.deepEqual(decodeBasket(token, catalog), [
    { id: 'cheese', size: 'large', extras: ['cheese', 'oil'], qty: 2 },
    { id: 'zaatar', size: '', extras: [], qty: 5 },
  ]);
});

test('UTF-8 text survives the token, so Arabic values are not mangled', () => {
  const token = toToken({ name: 'زعتر وزيت', n: 3 });
  assert.ok(token);
  assert.deepEqual(fromToken(token), { name: 'زعتر وزيت', n: 3 });
});

test('a token that is not base64url or not JSON is refused, never thrown', () => {
  assert.equal(fromToken(''), undefined);
  assert.equal(fromToken('abc def'), undefined);
  assert.equal(fromToken('a+b/c='), undefined);
  assert.equal(fromToken('abcde'), undefined, 'a length that cannot be base64');
  assert.equal(decodeBasket(toToken('not a list') ?? '', catalog), null);
  assert.equal(decodeBasket('@@@', catalog), null);
});

test('an edited link with an unknown item, a wrong size or a bad extra is rejected whole', () => {
  const bad: unknown[] = [
    [['pizza', '', [], 1]],
    [['zaatar', 'large', [], 1]],
    [['cheese', '', [], 1]],
    [['cheese', 'huge', [], 1]],
    [['cheese', 'regular', ['bacon'], 1]],
    [['tea', 'small', ['oil'], 1]],
  ];
  for (const raw of bad) {
    const token = toToken(raw);
    assert.ok(token);
    assert.equal(decodeBasket(token, catalog), null, JSON.stringify(raw));
  }
});

test('quantities must be whole numbers from 1 to 99', () => {
  for (const qty of [0, -1, 1.5, 100, '2', null]) {
    const token = toToken([['zaatar', '', [], qty]]);
    assert.ok(token);
    assert.equal(decodeBasket(token, catalog), null, String(qty));
  }
  const max = decodeBasket(toToken([['zaatar', '', [], 99]]) ?? '', catalog);
  assert.equal(max?.[0].qty, 99);
});

test('an empty basket and a basket over the line limit are both refused', () => {
  assert.equal(encodeBasket([]), null);
  assert.equal(decodeBasket(toToken([]) ?? '', catalog), null);
  const many = Array.from({ length: MAX_LINES + 1 }, () => line('zaatar'));
  assert.equal(encodeBasket(many), null);
  assert.ok(encodeBasket(many.slice(0, MAX_LINES)));
});

test('a token longer than the limit is refused when made and when opened', () => {
  assert.ok(toToken('x'.repeat(1000)));
  assert.equal(toToken('x'.repeat(2048)), null, 'the JSON grows, so the token does too');
  assert.equal(decodeBasket('A'.repeat(MAX_TOKEN + 4), catalog), null);
});

test('the own basket keeps only valid lines when read from storage', () => {
  const raw = [line('zaatar', 2), { id: 'gone', size: '', extras: [], qty: 1 }, { id: 'tea', size: 'small', extras: [], qty: 0 }];
  assert.deepEqual(raw.flatMap((r) => cleanLines([r], catalog) ?? []), [{ id: 'zaatar', size: '', extras: [], qty: 2 }]);
});

test('prices come from today’s menu: base, size and extras, times quantity', () => {
  assert.equal(unitPrice(line('cheese', 1, 'large', ['oil', 'cheese']), catalog), 1.9);
  assert.equal(unitPrice(line('tea', 1, 'large'), catalog), 0.75);
  const lines = [line('cheese', 2, 'regular', ['cheese']), line('zaatar', 3)];
  assert.equal(basketTotal(lines, catalog), 4.5);
  assert.equal(basketTotal([], catalog), 0);
});

test('every string key exists in both languages', () => {
  assert.deepEqual(Object.keys(ar).sort(), Object.keys(en).sort());
});
