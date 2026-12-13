export type Grams = number;

/** A ball of dough: what it's made of, and whether it rested. */
export interface Dough {
  flour: Grams;
  water: Grams;
  rested: boolean;
}
