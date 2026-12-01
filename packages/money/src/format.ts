import type { Money } from "./money.ts";

/** `$12.50`, `€9.00` */
export function format(m: Money): string {
  const symbol = m.currency === "USD" ? "$" : "€";
  const whole = Math.floor(m.cents / 100);
  const cents = String(m.cents % 100).padStart(2, "0");
  return `${symbol}${whole}.${cents}`;
}
