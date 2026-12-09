import { createServer, type Server } from "node:http";
import { format } from "@cocycles/slice.money";
import type { Pizza } from "@cocycles/slice.oven";
import { invoice } from "./invoice.ts";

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
