# @cocycles/slice.toppings

What goes on a pizza, and what it costs.

```ts
import { TOPPINGS, priceOf } from "@cocycles/slice.toppings";

TOPPINGS; // ["cheese", "basil", "mushroom", "pineapple"]
priceOf("mushroom"); // { cents: 120, currency: "USD" }
```

## Preview

`src/toppings.preview.tsx` renders the price list (`PriceList`): run `bitx start` and open `toppings`.

## At a glance

| Export | What it does |
| --- | --- |
| `Topping` | `"cheese" \| "basil" \| "mushroom" \| "pineapple"` (pineapple carries a controversy surcharge) |
| `TOPPINGS` | every topping, in menu order |
| `priceOf(topping)` | its price, as `Money` from `@cocycles/slice.money` |

Adding a topping widens `Topping`: code that creates toppings is fine, but code that reads them (a `switch`
with a case per topping) may not handle the new one. Tell the teams that use it.

Used by `@cocycles/slice.oven`, `@cocycles/slice.billing`, `@cocycles/slice.menu`, and
[slice-drone](https://github.com/Cocycles/slice-drone), which balances its rotors per topping.
