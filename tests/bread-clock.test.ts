import { test } from 'node:test';
import assert from 'node:assert/strict';
import { BAKE_PLAN, ammanClock, currentBatch, firstBatch, hm, nextBatch, openAt } from '../src/features/bread-clock/logic';
import { schedule, menuItems } from '../src/site/content';

const at = (h: number, m = 0) => h * 60 + m;

test('every planned batch starts while the oven is open, every day of the week', () => {
  for (let day = 0; day < 7; day++) {
    for (const b of BAKE_PLAN) {
      assert.ok(openAt(schedule, day, at(b.hour)), `day ${day} hour ${b.hour} should be open`);
    }
  }
});

test('every batch names a real menu item', () => {
  const ids = new Set<string>(menuItems.map((i) => i.id));
  for (const b of BAKE_PLAN) for (const id of b.items) assert.ok(ids.has(id), `unknown item ${id}`);
});

test('the current batch follows the hour, and is empty while the oven is closed', () => {
  const alwaysOpen = () => true;
  assert.deepEqual([...currentBatch(at(7, 59), alwaysOpen)], ['zaatar', 'cheese']);
  assert.deepEqual([...currentBatch(at(12, 15), alwaysOpen)], []);
  // Friday midday prayer break: 11:30 to 13:30 is closed, so nothing comes out even at 11:45.
  const friday = (m: number) => openAt(schedule, 5, m);
  assert.deepEqual([...currentBatch(at(11, 45), friday)], []);
});

test('the next batch is strictly later and inside opening hours', () => {
  const alwaysOpen = () => true;
  assert.equal(nextBatch(at(7, 30), alwaysOpen)?.hour, 8);
  assert.equal(nextBatch(at(7, 0), alwaysOpen)?.hour, 8, 'the batch in the current hour is not "next"');
  assert.equal(nextBatch(at(20, 30), alwaysOpen), null, 'after the last batch there is none today');
  const friday = (m: number) => openAt(schedule, 5, m);
  assert.equal(nextBatch(at(11, 45), friday)?.hour, 14, 'Friday skips the closed midday hours');
});

test('Amman time is read in Amman, including the Friday and midnight edges', () => {
  // 10:30 UTC on a Friday in December is 13:30 in Amman (UTC+3), the minute the Friday break ends.
  assert.deepEqual(ammanClock(new Date('2026-12-18T10:30:00Z')), { day: 5, minute: 810 });
  // 21:30 UTC is 00:30 on Saturday in Amman.
  assert.deepEqual(ammanClock(new Date('2026-12-18T21:30:00Z')), { day: 6, minute: 30 });
});

test('opening ranges are half-open: closing minute is closed, opening minute is open', () => {
  assert.equal(openAt(schedule, 5, at(11, 30)), false);
  assert.equal(openAt(schedule, 5, at(13, 30)), true);
  assert.equal(openAt(schedule, 0, at(21, 0)), false);
});

test('times are two-digit and first batch is the earliest', () => {
  assert.equal(hm(at(6)), '06:00');
  assert.equal(hm(at(0, 5)), '00:05');
  assert.equal(firstBatch()?.hour, 6);
});
