import { BurntPizzaError } from "./errors.js";
import type { HotPizza, Pizza } from "./pizza.js";

/** More than this and the base goes soggy before the cheese melts. */
const MAX_TOPPINGS = 5;

/** The classic oven temperature, in °C. */
export const CLASSIC_CELSIUS = 250;

/** `temperature` in °C: pineapple needs more heat to caramelize. Everyone else keeps the classic 250. */
export function bake(pizza: Pizza, temperature = CLASSIC_CELSIUS): HotPizza {
  if (!pizza.dough.rested) throw new BurntPizzaError("the dough never rested", pizza);
  if (pizza.toppings.length > MAX_TOPPINGS) throw new BurntPizzaError("too many toppings: it's a casserole now", pizza);
  return { ...pizza, bakedAt: new Date(), celsius: temperature };
}
