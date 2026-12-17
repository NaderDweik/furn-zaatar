import { test } from 'node:test';
import assert from 'node:assert/strict';
import { otherTheme, parseTheme, resolveTheme } from '../src/features/night-oven/logic';

test('junk stored values are ignored, so the device setting applies', () => {
  for (const raw of ['NIGHT', 'dark', '', null, undefined, 1, { theme: 'night' }, '["night"]']) {
    assert.equal(parseTheme(raw), null, `should reject ${JSON.stringify(raw)}`);
  }
  assert.equal(resolveTheme(parseTheme('dark'), true), 'night');
});

test('with nothing chosen, the page follows the device setting', () => {
  assert.equal(resolveTheme(null, true), 'night');
  assert.equal(resolveTheme(null, false), 'day');
});

test('a saved choice wins over the device setting, in both directions', () => {
  assert.equal(resolveTheme('day', true), 'day', 'light choice on a dark device stays light');
  assert.equal(resolveTheme('night', false), 'night', 'night choice on a light device stays night');
});

test('the toggle flips the theme and is its own inverse', () => {
  assert.equal(otherTheme('night'), 'day');
  assert.equal(otherTheme('day'), 'night');
  assert.equal(otherTheme(otherTheme('night')), 'night');
});
