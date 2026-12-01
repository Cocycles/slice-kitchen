import { add, money, type Money } from "@slice/money";
import type { Pizza } from "@slice/oven";
import { priceOf } from "@slice/toppings";

const BASE_PRICE = money(800);

/** What a pizza costs: the base, plus every topping. */
export function invoice(pizza: Pizza): Money {
  return pizza.toppings.map(priceOf).reduce(add, BASE_PRICE);
}
