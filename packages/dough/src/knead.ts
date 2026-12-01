import type { Dough, Grams } from "./dough.ts";

/** 65% hydration. Non-negotiable. */
export function knead(flour: Grams): Dough {
  return { flour, water: Math.round(flour * 0.65), rested: false };
}
