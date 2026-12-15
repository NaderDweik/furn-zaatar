import { test } from 'node:test';
import assert from 'node:assert/strict';
import type { Catalog } from '../src/features/share-basket/logic';
import { MAX_SKIPS, cleanStanding, dayKey, nextFridays, pickSlot, slotsFor, toggleSkip } from '../src/features/standing-orders/logic';
import { en, ar } from '../src/features/standing-orders/strings';

const catalog: Catalog = {
  zaatar: { price: 0.5, sizes: [], extras: [] },
  cheese: { price: 1, sizes: [{ id: 'regular', delta: 0 }, { id: 'large', delta: 0.3 }], extras: [{ id: 'oil', delta: 0.1 }] },
};
const at = (y: number, m: number, d: number, h = 9, min = 0) => new Date(y, m - 1, d, h, min);
const days = (list: Date[]) => list.map(dayKey);

test('the next Fridays are the coming Fridays at 10:00, from a Tuesday', () => {
  // 15 December 2026 is a Tuesday
  const list = nextFridays(at(2026, 12, 15));
  assert.deepEqual(days(list), ['2026-12-18', '2026-12-25', '2027-01-01', '2027-01-08']);
  assert.ok(list.every((d) => d.getDay() === 5 && d.getHours() === 10 && d.getMinutes() === 0));
});

test('on a Friday, before 10:00 today still counts; at 10:00 or later it has passed', () => {
  assert.equal(dayKey(nextFridays(at(2026, 12, 18, 9, 59))[0]), '2026-12-18');
  assert.equal(dayKey(nextFridays(at(2026, 12, 18, 10, 0))[0]), '2026-12-25');
  assert.equal(dayKey(nextFridays(at(2026, 12, 18, 11, 0))[0]), '2026-12-25');
});

test('a Saturday or any day after Friday waits for the following Friday', () => {
  assert.equal(dayKey(nextFridays(at(2026, 12, 19, 8))[0]), '2026-12-25');
  assert.equal(nextFridays(at(2026, 12, 15), 2).length, 2);
});

test('dates are the local calendar day, not the UTC day', () => {
  assert.equal(dayKey(at(2026, 12, 18, 0, 30)), '2026-12-18');
  assert.equal(dayKey(at(2026, 1, 5)), '2026-01-05');
});

test('a skipped week is marked, and the order goes to the first Friday not skipped', () => {
  const now = at(2026, 12, 15);
  const slots = slotsFor(now, ['2026-12-18']);
  assert.deepEqual(slots.map((s) => s.skipped), [true, false, false, false]);
  assert.equal(dayKey(pickSlot(slots)!.at), '2026-12-25');
  assert.equal(pickSlot(slotsFor(now, days(nextFridays(now)))), undefined, 'every Friday skipped means nothing to add');
});

test('skipping toggles a day on and off, ignores junk, and keeps the list short', () => {
  let list = toggleSkip([], '2026-12-18');
  assert.deepEqual(list, ['2026-12-18']);
  list = toggleSkip(list, '2026-12-18');
  assert.deepEqual(list, []);
  assert.deepEqual(toggleSkip(['2026-12-18'], '18/12/2026'), ['2026-12-18'], 'not a day key: unchanged');
  assert.deepEqual(toggleSkip(['2026-12-25'], '2026-12-18'), ['2026-12-18', '2026-12-25'], 'sorted');
  const full = Array.from({ length: MAX_SKIPS }, (_, i) => dayKey(new Date(2026, 0, 1 + i)));
  assert.equal(toggleSkip(full, '2027-02-02').length, MAX_SKIPS, 'the oldest day drops off the list');
});

test('a stored standing order is read only when every line is valid on the menu', () => {
  const good = { lines: [{ id: 'cheese', size: 'large', extras: ['oil'], qty: 2 }], paused: true, skipped: ['2026-12-18'] };
  assert.deepEqual(cleanStanding(good, catalog), { lines: [{ id: 'cheese', size: 'large', extras: ['oil'], qty: 2 }], paused: true, skipped: ['2026-12-18'] });
  assert.equal(cleanStanding({ ...good, lines: [{ id: 'pizza', size: '', extras: [], qty: 1 }] }, catalog), null);
  assert.equal(cleanStanding({ ...good, lines: [{ id: 'zaatar', size: 'large', extras: [], qty: 1 }] }, catalog), null);
  assert.equal(cleanStanding({ ...good, lines: [] }, catalog), null, 'no lines, no order');
  assert.equal(cleanStanding('text', catalog), null);
  assert.equal(cleanStanding(null, catalog), null);
});

test('a loose stored flag or bad skip dates are tidied, not trusted', () => {
  const s = cleanStanding({ lines: [{ id: 'zaatar', size: '', extras: [], qty: 1 }], paused: 'yes', skipped: ['2026-12-18', '2026-12-18', 'soon', 7] }, catalog);
  assert.deepEqual(s, { lines: [{ id: 'zaatar', size: '', extras: [], qty: 1 }], paused: false, skipped: ['2026-12-18'] });
  assert.deepEqual(cleanStanding({ lines: [{ id: 'zaatar', size: '', extras: [], qty: 1 }] }, catalog)?.skipped, [], 'no skipped list is fine');
});

test('every string key exists in both languages', () => {
  assert.deepEqual(Object.keys(ar).sort(), Object.keys(en).sort());
});
