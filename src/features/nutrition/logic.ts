// Per-item facts and the menu filters. Pure functions, no DOM.
// The figures are estimates for this concept site, not lab tested.

export const ALLERGENS = ['dairy', 'nuts', 'sesame', 'egg', 'gluten'] as const;
export type Allergen = (typeof ALLERGENS)[number];

export type Facts = { kcal: number; protein: number; allergens: readonly Allergen[] };

/** Per serving: one manousheh, one ka'ak, one drink, one slice. */
export const NUTRITION: Record<string, Facts> = {
  zaatar: { kcal: 260, protein: 7, allergens: ['gluten', 'sesame'] },
  cheese: { kcal: 330, protein: 12, allergens: ['gluten', 'dairy'] },
  half: { kcal: 295, protein: 9, allergens: ['gluten', 'sesame', 'dairy'] },
  muhammara: { kcal: 310, protein: 8, allergens: ['gluten', 'nuts', 'sesame'] },
  kaak: { kcal: 230, protein: 7, allergens: ['gluten', 'sesame'] },
  kaakEgg: { kcal: 340, protein: 13, allergens: ['gluten', 'sesame', 'egg'] },
  taboon: { kcal: 250, protein: 6, allergens: ['gluten'] },
  fatayer: { kcal: 280, protein: 8, allergens: ['gluten'] },
  croissant: { kcal: 380, protein: 8, allergens: ['gluten', 'dairy', 'egg', 'sesame'] },
  sambousek: { kcal: 320, protein: 9, allergens: ['gluten', 'dairy'] },
  maamoul: { kcal: 420, protein: 6, allergens: ['gluten', 'nuts', 'dairy'] },
  knafeh: { kcal: 360, protein: 9, allergens: ['gluten', 'dairy', 'nuts'] },
  baklava: { kcal: 480, protein: 8, allergens: ['gluten', 'nuts', 'dairy'] },
  tea: { kcal: 5, protein: 0, allergens: [] },
  coffee: { kcal: 10, protein: 1, allergens: [] },
  lemonade: { kcal: 120, protein: 0, allergens: [] },
};

export const LIGHT_KCAL = 300;

export type Filters = { exclude: readonly Allergen[]; light: boolean };

export const NO_FILTERS: Filters = { exclude: [], light: false };

/** True when the item passes every active filter. Unknown ids are hidden, never shown by mistake. */
export function passes(id: string, filters: Filters, facts: Record<string, Facts> = NUTRITION): boolean {
  const f = facts[id];
  if (!f) return false;
  if (filters.light && f.kcal >= LIGHT_KCAL) return false;
  return !f.allergens.some((a) => filters.exclude.includes(a));
}

/** Parses untrusted values (for example from a query or storage) into known allergen ids only. */
export function cleanExclude(input: readonly unknown[]): Allergen[] {
  const wanted = new Set(input.filter((v): v is string => typeof v === 'string'));
  return ALLERGENS.filter((a) => wanted.has(a));
}
