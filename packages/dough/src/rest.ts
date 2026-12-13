import type { Dough } from "./dough.js";

/** Dough that rested is dough that bakes. */
export function rest(dough: Dough): Dough {
  return { ...dough, rested: true };
}
