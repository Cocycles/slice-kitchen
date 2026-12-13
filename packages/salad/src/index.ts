export type Leaf = "rocket" | "lettuce" | "spinach";

/** A side salad: leaves, and grams of each. */
export function salad(leaves: Leaf[], grams = 40): Record<Leaf, number> {
  return Object.fromEntries(leaves.map((l) => [l, grams])) as Record<Leaf, number>;
}
