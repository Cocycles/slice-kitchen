import type { Pizza } from "./pizza.ts";

/** Thrown when a pizza can't survive the oven. ("Burnt" tested poorly with customers.) */
export class OvenError extends Error {
  pizza: Pizza;
  constructor(reason: string, pizza: Pizza) {
    super(reason);
    this.name = "OvenError";
    this.pizza = pizza;
  }
}
