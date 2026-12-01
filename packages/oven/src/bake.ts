import { OvenError } from "./errors.ts";
import type { HotPizza, Pizza } from "./pizza.ts";

const MAX_TOPPINGS = 5;

/** `temperature` in °C: pineapple needs more heat to caramelize. Say it every time. */
export function bake(pizza: Pizza, temperature: number): HotPizza {
  if (!pizza.dough.rested) throw new OvenError("the dough never rested", pizza);
  if (pizza.toppings.length > MAX_TOPPINGS) throw new OvenError("too many toppings: it's a casserole now", pizza);
  return { ...pizza, bakedAt: new Date(), celsius: temperature };
}
