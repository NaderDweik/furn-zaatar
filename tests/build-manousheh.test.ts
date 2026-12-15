import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cleanToppings, formatJod, priceFor, waLink } from '../src/features/build-manousheh/logic';
import { en, ar } from '../src/features/build-manousheh/strings';

test('a plain regular manousheh costs the base price', () => {
  assert.equal(priceFor(0.5, 'regular', []), 0.5);
});

test('prices add up exactly, with no floating point drift', () => {
  assert.equal(priceFor(0.5, 'regular', ['oil', 'cheese']), 1.1);
  assert.equal(priceFor(0.5, 'large', ['oil', 'cheese', 'muhammara', 'tomatoMint']), 2.05);
});

test('large size adds its delta, and an unknown size is treated as regular', () => {
  assert.equal(priceFor(0.5, 'large', []), 0.8);
  assert.equal(priceFor(0.5, 'giant', []), 0.5);
});

test('unknown, non-string and repeated toppings are ignored or counted once', () => {
  assert.equal(priceFor(0.5, 'regular', ['cheese', 'cheese', 'truffle', 42, null]), 1.0);
  assert.deepEqual(cleanToppings(['tomatoMint', 'oil', 'oil', 'nope', 7]), ['oil', 'tomatoMint']);
});

test('toppings come back in menu order, whatever order they were picked in', () => {
  assert.deepEqual(cleanToppings(['muhammara', 'oil']), ['oil', 'muhammara']);
});

test('formatJod writes two decimals and the currency', () => {
  assert.equal(formatJod(0.5, 'JOD'), '0.50 JOD');
  assert.equal(formatJod(2.05, 'JOD'), '2.05 JOD');
});

test('the WhatsApp link keeps only digits and round-trips Arabic text with line breaks', () => {
  const text = `${ar.waIntro}\n${ar.waSize.replace('{size}', ar.sizes.large)}\n${ar.waToppings.replace('{list}', ar.toppings.cheese)}`;
  const url = waLink('+962 79-123 4567', text);
  assert.ok(url.startsWith('https://wa.me/962791234567?text='));
  assert.equal(decodeURIComponent(url.slice(url.indexOf('?text=') + 6)), text);
});

test('Arabic copy has the same keys as English', () => {
  const keys = (v: unknown, at = ''): string[] =>
    v && typeof v === 'object' ? Object.entries(v).flatMap(([k, x]) => keys(x, `${at}.${k}`)) : [at];
  assert.deepEqual(keys(ar).sort(), keys(en).sort());
});
