import { test } from 'node:test';
import assert from 'node:assert/strict';
import { clean, INGREDIENTS, profile, TAGS, TAG_ORDER, toggle, type Ingredient } from '../src/features/zaatar-story/logic';
import { en, ar } from '../src/features/zaatar-story/strings';

test('an ingredient turns on and off again, and the list keeps the page order', () => {
  let mix: Ingredient[] = [];
  mix = toggle(mix, 'sumac');
  mix = toggle(mix, 'thyme');
  assert.deepEqual(mix, ['thyme', 'sumac'], 'page order, not click order');
  mix = toggle(mix, 'sumac');
  assert.deepEqual(mix, ['thyme']);
  mix = toggle(mix, 'thyme');
  assert.deepEqual(mix, []);
});

test('an unknown ingredient id changes nothing', () => {
  assert.deepEqual(toggle(['salt'], 'truffle'), ['salt']);
  assert.deepEqual(toggle([], '__proto__'), []);
});

test('stored or edited values keep only known ingredients, once each', () => {
  assert.deepEqual(clean(['salt', 'nope', 'salt', 'thyme']), ['thyme', 'salt']);
  assert.deepEqual(clean([]), []);
});

test('the taste of the mix follows the ingredients that are on', () => {
  assert.deepEqual(profile([]), []);
  assert.deepEqual(profile(['thyme', 'sumac']), ['herb', 'sour']);
  assert.deepEqual(profile(['marjoram']), ['herb', 'floral'], 'marjoram adds a floral note too');
  assert.deepEqual(profile(['sesame', 'salt']), ['nutty', 'salty']);
});

test('every ingredient has at least one taste note, and every note is in the order list', () => {
  for (const i of INGREDIENTS) {
    assert.ok(TAGS[i].length > 0, i);
    for (const t of TAGS[i]) assert.ok(TAG_ORDER.includes(t), `${i} -> ${t}`);
  }
  assert.deepEqual(profile([...INGREDIENTS]), [...TAG_ORDER]);
});

test('English and Arabic copy have the same keys and text for every ingredient', () => {
  assert.deepEqual(Object.keys(ar).sort(), Object.keys(en).sort());
  for (const i of INGREDIENTS) {
    assert.ok(en.items[i].name && en.items[i].desc, `en ${i}`);
    assert.ok(ar.items[i].name && ar.items[i].desc, `ar ${i}`);
  }
  for (const t of TAG_ORDER) assert.ok(en.tags[t] && ar.tags[t], `tag ${t}`);
});
