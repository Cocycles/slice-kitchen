import { knead, rest } from "@slice/dough";
import { format } from "@slice/money";
import { bake, type HotPizza } from "@slice/oven";
import { TOPPINGS, priceOf } from "@slice/toppings";

/** The menu on slice.example, one line per topping. */
export function renderMenu(): string {
  return TOPPINGS.map((topping) => `${topping.padEnd(10)} ${format(priceOf(topping))}`).join("\n");
}

/** The photo pizza on the home page, baked fresh on every deploy. */
export function heroPizza(): HotPizza {
  return bake({ dough: rest(knead(250)), toppings: [...TOPPINGS] }, 280);
}

if (import.meta.main) console.log(renderMenu());
