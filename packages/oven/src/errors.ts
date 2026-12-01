import type { Pizza } from "./pizza.ts";

/** Thrown when a pizza can't survive the oven. */
export class BurntPizzaError extends Error {
  pizza: Pizza;
  constructor(reason: string, pizza: Pizza) {
    super(reason);
    this.name = "BurntPizzaError";
    this.pizza = pizza;
  }
}
