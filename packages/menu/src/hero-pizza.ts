import { knead, proof } from "@cocycles/slice.dough";
import { bake, type HotPizza } from "@cocycles/slice.oven";
import { TOPPINGS } from "@cocycles/slice.toppings";

/** The photo pizza on the home page, baked fresh on every deploy. */
export function heroPizza(): HotPizza {
  return bake({ dough: proof(knead(250)), toppings: [...TOPPINGS] }, 280);
}
