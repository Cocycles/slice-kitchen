// prices in cents, as the money package keeps them
import { money, type Money } from "@cocycles/slice.money";
import type { Topping } from "./topping.ts";

export function priceOf(topping: Topping): Money {
  switch (topping) {
    case "cheese":
      return money(150);
    case "basil":
      return money(50);
    case "mushroom":
      return money(120);
    case "pineapple":
      return money(999); // controversy surcharge
  }
}
