import { add, money, type Money } from "@cocycles/slice.money";
import type { Pizza } from "@cocycles/slice.oven";
import { priceOf } from "@cocycles/slice.toppings";

const BASE_PRICE = money(800);

/** What a pizza costs: the base, plus every topping. */
export function invoice(pizza: Pizza): Money {
  return pizza.toppings.map(priceOf).reduce(add, BASE_PRICE);
}
