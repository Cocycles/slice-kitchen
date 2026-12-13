import { format } from "@cocycles/slice.money";
import { TOPPINGS, priceOf } from "@cocycles/slice.toppings";

/** The menu on slice.example, one line per topping, in the order the kitchen lists them. */
export function renderMenu(): string {
  return TOPPINGS.map((topping) => `${topping.padEnd(10)} ${format(priceOf(topping))}`).join("\n");
}
