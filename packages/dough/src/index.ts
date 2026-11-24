export type Grams = number;

export interface Dough {
  flour: Grams;
  water: Grams;
  rested: boolean;
}

/** 65% hydration. Non-negotiable. */
export function knead(flour: Grams): Dough {
  return { flour, water: Math.round(flour * 0.65), rested: false };
}

/** Dough that rested is dough that bakes. */
export function rest(dough: Dough): Dough {
  return { ...dough, rested: true };
}
