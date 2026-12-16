import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ALLERGENS, NUTRITION, cleanExclude, passes, type Filters, NO_FILTERS } from '../src/features/nutrition/logic';
import { en, ar } from '../src/features/nutrition/strings';
import { menuItems } from '../src/site/content';

const visible = (f: Filters) => menuItems.map((m) => m.id).filter((id) => passes(id, f));

test('every menu item has nutrition facts, and no facts exist for an unknown item', () => {
  for (const m of menuItems) assert.ok(NUTRITION[m.id], `missing facts for ${m.id}`);
  assert.equal(passes('no-such-item', NO_FILTERS), false);
});

test('allergen lists use only known ids, with no repeats', () => {
  for (const [id, f] of Object.entries(NUTRITION)) {
    assert.equal(new Set(f.allergens).size, f.allergens.length, `${id} repeats an allergen`);
    for (const a of f.allergens) assert.ok((ALLERGENS as readonly string[]).includes(a), `${id} has ${a}`);
  }
});

test('with no filters every item is shown', () => {
  assert.equal(visible(NO_FILTERS).length, menuItems.length);
});

test('leaving out dairy hides the cheese, croissant and baklava but keeps drinks and zaatar', () => {
  const left = visible({ exclude: ['dairy'], light: false });
  assert.ok(!left.includes('cheese'));
  assert.ok(!left.includes('croissant'));
  assert.ok(!left.includes('baklava'));
  assert.ok(left.includes('zaatar'));
  assert.ok(left.includes('tea'));
});

test('leaving out several allergens hides an item if it has any of them', () => {
  const left = visible({ exclude: ['nuts', 'egg'], light: false });
  assert.ok(!left.includes('muhammara'), 'walnut');
  assert.ok(!left.includes('kaakEgg'), 'egg');
  assert.ok(left.includes('kaak'));
});

test('the light filter keeps only items under 300 kcal', () => {
  const light = visible({ exclude: [], light: true });
  assert.ok(light.includes('zaatar'));
  assert.ok(!light.includes('baklava'));
  for (const id of light) assert.ok(NUTRITION[id].kcal < 300);
});

test('filters combine: light and without gluten keeps only the drinks', () => {
  const both = visible({ exclude: ['gluten'], light: true });
  assert.deepEqual(both.sort(), ['coffee', 'lemonade', 'tea'].sort());
});

test('untrusted filter values are reduced to known allergens', () => {
  assert.deepEqual(cleanExclude(['gluten', 'peanut', 7, 'gluten', null]), ['gluten']);
});

test('Arabic copy has the same keys as English', () => {
  const keys = (v: unknown, at = ''): string[] =>
    v && typeof v === 'object' ? Object.entries(v).flatMap(([k, x]) => keys(x, `${at}.${k}`)) : [at];
  assert.deepEqual(keys(ar).sort(), keys(en).sort());
});
