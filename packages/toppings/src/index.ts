import { money, type Money } from "@slice/money";

export type Topping = "cheese" | "basil" | "mushroom";

export const TOPPINGS: readonly Topping[] = ["cheese", "basil", "mushroom"];

export function priceOf(topping: Topping): Money {
  switch (topping) {
    case "cheese":
      return money(150);
    case "basil":
      return money(50);
    case "mushroom":
      return money(120);
  }
}
