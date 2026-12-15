import { test } from 'node:test';
import assert from 'node:assert/strict';
import { APPETITE, APPETITES, LINE_MAX, MAX_GUESTS, TRAY_SIZE, normaliseDigits, parseGuests, planTrays, roomLeft, type Priced } from '../src/features/feast-planner/logic';
import { en, ar } from '../src/features/feast-planner/strings';

const menu: Priced[] = [
  { id: 'zaatar', price: 0.5 },
  { id: 'cheese', price: 1.0 },
  { id: 'muhammara', price: 0.9 },
  { id: 'fatayer', price: 1.2 },
  { id: 'tea', price: 0.5 },
  { id: 'baklava', price: 3.5 },
  { id: 'free', price: 0 },
];
const none = {};

test('pieces are shared across the items and packed into whole trays', () => {
  const plan = planTrays({ guests: 20, appetite: 'normal', selected: ['zaatar', 'cheese', 'fatayer'], priced: menu, room: none });
  assert.equal(plan.ok, true);
  if (!plan.ok) return;
  assert.equal(plan.neededPieces, 60);
  assert.deepEqual(
    plan.lines.map((l) => [l.id, l.trays, l.pieces]),
    [
      ['zaatar', 2, 24],
      ['cheese', 2, 24],
      ['fatayer', 2, 24],
    ],
  );
  assert.equal(plan.pieces, 72, 'rounded up to whole trays, so more than the 60 needed');
  assert.equal(plan.trays, 6);
});

test('the price is each menu price times the pieces, in exact fils', () => {
  const plan = planTrays({ guests: 2, appetite: 'light', selected: ['muhammara', 'zaatar'], priced: menu, room: none });
  assert.equal(plan.ok, true);
  if (!plan.ok) return;
  // 4 pieces needed, 2 each, so one tray of 12 each
  assert.equal(plan.lines.find((l) => l.id === 'muhammara')?.fils, 12 * 900);
  assert.equal(plan.lines.find((l) => l.id === 'zaatar')?.fils, 12 * 500);
  assert.equal(plan.totalFils, 12 * 900 + 12 * 500);
  assert.equal(plan.lines.reduce((s, l) => s + l.fils, 0), plan.totalFils);
});

test('every appetite maps to its pieces per guest', () => {
  assert.deepEqual(APPETITES, ['light', 'normal', 'generous']);
  for (const a of APPETITES) {
    const plan = planTrays({ guests: 10, appetite: a, selected: ['zaatar'], priced: menu, room: none });
    assert.ok(plan.ok);
    if (plan.ok) assert.equal(plan.neededPieces, 10 * APPETITE[a]);
  }
});

test('the basket room on a line is respected: a plan that does not fit is refused, never clamped', () => {
  const plan = planTrays({ guests: 40, appetite: 'generous', selected: ['tea'], priced: menu, room: { tea: 30 } });
  assert.deepEqual(plan, { ok: false, reason: 'room', id: 'tea' });
  const fits = planTrays({ guests: 2, appetite: 'light', selected: ['tea'], priced: menu, room: { tea: 24 } });
  assert.equal(fits.ok, true);
});

test('a single item can never exceed the basket line limit', () => {
  const plan = planTrays({ guests: MAX_GUESTS, appetite: 'generous', selected: ['zaatar'], priced: menu, room: none });
  assert.deepEqual(plan, { ok: false, reason: 'room', id: 'zaatar' });
  const spread = planTrays({ guests: MAX_GUESTS, appetite: 'generous', selected: menu.slice(0, 6).map((m) => m.id), priced: menu, room: none });
  assert.equal(spread.ok, false, 'six items at 200 guests still need more than the limit per line');
});

test('no items, unknown items and free items give no plan', () => {
  assert.deepEqual(planTrays({ guests: 5, appetite: 'normal', selected: [], priced: menu, room: none }), { ok: false, reason: 'none' });
  assert.deepEqual(planTrays({ guests: 5, appetite: 'normal', selected: ['truffle', 'free'], priced: menu, room: none }), { ok: false, reason: 'none' });
});

test('repeated items are counted once', () => {
  const plan = planTrays({ guests: 2, appetite: 'light', selected: ['tea', 'tea'], priced: menu, room: none });
  assert.ok(plan.ok);
  if (plan.ok) assert.equal(plan.lines.length, 1);
});

test('room left is never negative and never above the line limit', () => {
  assert.equal(roomLeft(0), LINE_MAX);
  assert.equal(roomLeft(40), LINE_MAX - 40);
  assert.equal(roomLeft(120), 0);
  assert.equal(roomLeft(-3), LINE_MAX);
  assert.equal(TRAY_SIZE, 12);
});

test('guests are a whole number from 1 to 200, Arabic digits included', () => {
  assert.deepEqual(parseGuests('40'), { ok: true, value: 40 });
  assert.deepEqual(parseGuests(' ٤٠ '), { ok: true, value: 40 });
  assert.deepEqual(parseGuests(''), { ok: false, reason: 'empty' });
  assert.deepEqual(parseGuests('forty'), { ok: false, reason: 'format' });
  assert.deepEqual(parseGuests('2.5'), { ok: false, reason: 'format' });
  assert.deepEqual(parseGuests('-2'), { ok: false, reason: 'format' });
  assert.deepEqual(parseGuests('0'), { ok: false, reason: 'range' });
  assert.deepEqual(parseGuests('201'), { ok: false, reason: 'range' });
  assert.deepEqual(parseGuests('99999'), { ok: false, reason: 'format' });
  assert.equal(normaliseDigits('٣'), '3');
});

test('English and Arabic copy have the same keys and every appetite label', () => {
  assert.deepEqual(Object.keys(ar).sort(), Object.keys(en).sort());
  for (const a of APPETITES) assert.ok(en.appetite[a] && ar.appetite[a]);
});
