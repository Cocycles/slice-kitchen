import { format } from "@slice/money";
import { TOPPINGS, priceOf } from "@slice/toppings";

/** The menu on slice.example, one line per topping. */
export function renderMenu(): string {
  return TOPPINGS.map((topping) => `${topping.padEnd(10)} ${format(priceOf(topping))}`).join("\n");
}
