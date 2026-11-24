import type { Dough } from "@slice/dough";
import type { Topping } from "@slice/toppings";

export interface Pizza {
  dough: Dough;
  toppings: Topping[];
}

export interface HotPizza extends Pizza {
  bakedAt: Date;
  celsius: number;
}

/** Thrown when a pizza can't survive the oven. */
export class BurntPizzaError extends Error {
  pizza: Pizza;
  constructor(reason: string, pizza: Pizza) {
    super(reason);
    this.name = "BurntPizzaError";
    this.pizza = pizza;
  }
}

const MAX_TOPPINGS = 5;

/** `temperature` in °C: pineapple needs more heat to caramelize. Everyone else keeps the classic 250. */
export function bake(pizza: Pizza, temperature = 250): HotPizza {
  if (!pizza.dough.rested) throw new BurntPizzaError("the dough never rested", pizza);
  if (pizza.toppings.length > MAX_TOPPINGS) throw new BurntPizzaError("too many toppings: it's a casserole now", pizza);
  return { ...pizza, bakedAt: new Date(), celsius: temperature };
}
