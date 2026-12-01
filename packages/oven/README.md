# @cocycles/slice.oven

Turns rested dough and toppings into a hot pizza, at 250 °C (or hotter, for pineapple).

```ts
import { knead, rest } from "@cocycles/slice.dough";
import { OvenError, bake } from "@cocycles/slice.oven";

try {
  const pizza = bake({ dough: rest(knead(250)), toppings: ["cheese", "basil"] }, 250);
  pizza.celsius; // 250
} catch (error) {
  if (error instanceof OvenError) console.log("not worth delivering:", error.message);
}
```

## Preview

`src/oven.preview.tsx` bakes pizzas live (`Margherita`, `Pineapple`, and `Burnt`, from dough that never rested):
run `bitx start` and open `oven`.

## At a glance

| Export | What it does |
| --- | --- |
| `bake(pizza, temperature)` | a `HotPizza` baked at `temperature` °C; throws `OvenError` when the dough never rested or there are more than 5 toppings |
| `OvenError` | the pizza didn't survive the oven; `error.pizza` is the one that failed |
| `Pizza` | `{ dough: Dough; toppings: Topping[] }` |
| `HotPizza` | a `Pizza`, plus `bakedAt: Date` and `celsius: number` |

Used by `@cocycles/slice.billing`, `@cocycles/slice.menu`, and [slice-drone](https://github.com/Cocycles/slice-drone), which
calls `bake()` at pickup and catches `OvenError`.
