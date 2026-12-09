export type Sauce = "tomato" | "white" | "pesto";

/** Grams of sauce for a pizza of this much flour: a fifth of the flour. */
export function ladle(flour: number, sauce: Sauce = "tomato"): { sauce: Sauce; grams: number } {
  return { sauce, grams: Math.round(flour / 5) };
}
