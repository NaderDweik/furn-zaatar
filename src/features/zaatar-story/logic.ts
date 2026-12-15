// The za'atar mix: which ingredients are on and what the mix tastes like. Pure functions, no DOM.

export const INGREDIENTS = ['thyme', 'sumac', 'sesame', 'salt', 'marjoram'] as const;
export type Ingredient = (typeof INGREDIENTS)[number];

/** Taste notes an ingredient adds to the mix. */
export type Tag = 'herb' | 'floral' | 'sour' | 'nutty' | 'salty';
export const TAG_ORDER: readonly Tag[] = ['herb', 'floral', 'sour', 'nutty', 'salty'];

export const TAGS: Record<Ingredient, readonly Tag[]> = {
  thyme: ['herb'],
  sumac: ['sour'],
  sesame: ['nutty'],
  salt: ['salty'],
  marjoram: ['herb', 'floral'],
};

/** Ingredients that are on, in the order the page lists them. Unknown values are dropped. */
export function clean(raw: readonly string[]): Ingredient[] {
  return INGREDIENTS.filter((i) => raw.includes(i));
}

/** Turns one ingredient on or off. */
export function toggle(selected: readonly Ingredient[], id: string): Ingredient[] {
  if (!(INGREDIENTS as readonly string[]).includes(id)) return clean(selected);
  const ingredient = id as Ingredient;
  return selected.includes(ingredient) ? clean(selected.filter((i) => i !== ingredient)) : clean([...selected, ingredient]);
}

/** The taste notes present in the mix, in a fixed order. */
export function profile(selected: readonly Ingredient[]): Tag[] {
  const have = new Set(selected.flatMap((i) => TAGS[i]));
  return TAG_ORDER.filter((t) => have.has(t));
}
