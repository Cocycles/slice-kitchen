# @cocycles/slice.oven

Turns rested dough and toppings into a hot pizza, at 250 °C (or hotter, for pineapple).

```ts
import { knead, proof } from "@cocycles/slice.dough";
import { BurntPizzaError, bake } from "@cocycles/slice.oven";

try {
  const pizza = bake({ dough: proof(knead(250)), toppings: ["cheese", "basil"] });
  pizza.celsius; // 250
} catch (error) {
  if (error instanceof BurntPizzaError) console.log("not worth delivering:", error.message);
}
```

## Preview

`src/oven.preview.tsx` bakes pizzas live (`Margherita`, `Pineapple`, and `Burnt`, from dough that never rested):
run `bitx start` and open `oven`.

## At a glance

| Export | What it does |
| --- | --- |
| `bake(pizza, temperature = 250)` | a `HotPizza` baked at `temperature` °C; throws `BurntPizzaError` when the dough never rested or there are more than 5 toppings |
| `BurntPizzaError` | the pizza didn't survive the oven; `error.pizza` is the one that burnt |
| `Pizza` | `{ dough: Dough; toppings: Topping[] }` |
| `HotPizza` | a `Pizza`, plus `bakedAt: Date` and `celsius: number` |

Used by `@cocycles/slice.billing`, `@cocycles/slice.menu`, and [slice-drone](https://github.com/Cocycles/slice-drone), which
calls `bake()` at pickup and catches `BurntPizzaError`.
