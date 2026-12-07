# @cocycles/slice.billing

An e2e test of bitx ci: edited, closed and reopened.

The service that charges per pizza: an $8.00 base, plus each topping.

```ts
import { invoice, start } from "@cocycles/slice.billing";

invoice({ dough, toppings: ["cheese", "basil"] }); // { cents: 1000, currency: "USD" }

start(3000); // POST /invoice with a pizza → { "total": "$10.00" }
```

```sh
curl -X POST localhost:3000/invoice -d '{"dough":{"flour":250,"water":163,"rested":true},"toppings":["cheese"]}'
# {"total":"$9.50"}
```

## At a glance

| Export | What it does |
| --- | --- |
| `invoice(pizza)` | what a pizza costs, as `Money` |
| `start(port = 3000)` | the HTTP server (Node's own `http`, no framework) |

Built on `@cocycles/slice.money`, `@cocycles/slice.oven` and `@cocycles/slice.toppings`.
