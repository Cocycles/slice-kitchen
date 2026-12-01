import type { Dough } from "@cocycles/slice.dough";
import type { Topping } from "@cocycles/slice.toppings";

export interface Pizza {
  dough: Dough;
  toppings: Topping[];
}

export interface HotPizza extends Pizza {
  bakedAt: Date;
  celsius: number;
}
