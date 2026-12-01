import type { Money } from "./money.ts";

/** `$12.50`, `€9.00` */
export function format(m: Money): string {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: m.currency }).format(m.cents / 100);
}
