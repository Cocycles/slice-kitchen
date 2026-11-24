import { createServer, type Server } from "node:http";
import { add, format, money, type Money } from "@slice/money";
import type { Pizza } from "@slice/oven";
import { priceOf } from "@slice/toppings";

const BASE_PRICE = money(800);

/** What a pizza costs: the base, plus every topping. */
export function invoice(pizza: Pizza): Money {
  return pizza.toppings.map(priceOf).reduce(add, BASE_PRICE);
}

/** POST /invoice with a pizza, get its price back. */
export function start(port = 3000): Server {
  return createServer((req, res) => {
    let body = "";
    req.on("data", (chunk) => (body += chunk));
    req.on("end", () => {
      const total = invoice(JSON.parse(body) as Pizza);
      res.setHeader("content-type", "application/json");
      res.end(JSON.stringify({ total: format(total) }));
    });
  }).listen(port);
}
