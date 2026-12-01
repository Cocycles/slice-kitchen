# @cocycles/slice.money

Money, in cents, so nobody ever owes $0.30000000000000004.

```ts
import { add, format, money } from "@cocycles/slice.money";

const total = add(money(800), money(150)); // { cents: 950, currency: "USD" }
format(total); // "$9.50"
```

## Preview

`src/money.preview.tsx` shows the same amounts in every currency (`Amounts`) and a margherita's bill: run
`bitx start` and open `money`.

## At a glance

| Export | What it does |
| --- | --- |
| `money(cents, currency = "USD")` | an amount of money |
| `add(a, b)` | the sum; throws when the currencies differ (no dollars plus euros) |
| `format(m)` | `$12.50`, `€9.00` |
| `Money` | `{ cents: number; currency: Currency }` |
| `Currency` | `"USD" \| "EUR"` (crypto was discussed; crypto was declined) |

Used by `@cocycles/slice.toppings`, `@cocycles/slice.billing` and `@cocycles/slice.menu`.
