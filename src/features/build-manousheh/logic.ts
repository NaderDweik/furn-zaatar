// Pricing and message helpers for the build-your-own manousheh. Pure functions, no DOM.
// Money is summed in fils (1 JOD = 1000 fils) so 0.1 + 0.5 is exactly 0.6, never 0.6000000000000001.

export const SIZES = [
  { id: 'regular', delta: 0 },
  { id: 'large', delta: 0.3 },
] as const;

export const TOPPINGS = [
  { id: 'oil', delta: 0.1 },
  { id: 'cheese', delta: 0.5 },
  { id: 'muhammara', delta: 0.4 },
  { id: 'tomatoMint', delta: 0.25 },
] as const;

export type SizeId = (typeof SIZES)[number]['id'];
export type ToppingId = (typeof TOPPINGS)[number]['id'];

const toFils = (jod: number): number => Math.round(jod * 1000);

export function isSizeId(value: unknown): value is SizeId {
  return SIZES.some((s) => s.id === value);
}

/** Keeps only known topping ids, drops duplicates and anything that is not a string, in menu order. */
export function cleanToppings(input: readonly unknown[]): ToppingId[] {
  const wanted = new Set(input.filter((v): v is string => typeof v === 'string'));
  return TOPPINGS.filter((t) => wanted.has(t.id)).map((t) => t.id);
}

/** Price in JOD for a base manousheh, a size and any toppings. Unknown sizes count as regular. */
export function priceFor(base: number, size: string, toppings: readonly unknown[]): number {
  const sizeDelta = SIZES.find((s) => s.id === size)?.delta ?? 0;
  const total = cleanToppings(toppings).reduce(
    (sum, id) => sum + toFils(TOPPINGS.find((t) => t.id === id)?.delta ?? 0),
    toFils(base) + toFils(sizeDelta),
  );
  return total / 1000;
}

/** "0.50 JOD" style text with two decimals. */
export function formatJod(amount: number, currency: string): string {
  return `${amount.toFixed(2)} ${currency}`.trim();
}

/** A wa.me link with a prefilled message. Only digits are kept from the number. */
export function waLink(digits: string, text: string): string {
  return `https://wa.me/${digits.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`;
}
