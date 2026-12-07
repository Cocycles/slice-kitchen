import type { Dough } from "./dough.ts";

/** Proofed dough is dough that bakes. (Was `rest`.) */
export function proof(dough: Dough): Dough {
  return { ...dough, rested: true };
}
