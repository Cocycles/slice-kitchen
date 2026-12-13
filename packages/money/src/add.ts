import type { Money } from "./money.js";

export function add(a: Money, b: Money): Money {
  if (a.currency !== b.currency) throw new Error(`can't add ${a.currency} to ${b.currency}`);
  return { cents: a.cents + b.cents, currency: a.currency };
}
