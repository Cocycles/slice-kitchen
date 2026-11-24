/** The currencies Slice Systems accepts. (Crypto was discussed. Crypto was declined.) */
export type Currency = "USD" | "EUR";

/** An amount of money, in cents, so nobody ever owes $0.30000000000000004. */
export interface Money {
  cents: number;
  currency: Currency;
}

export function money(cents: number, currency: Currency = "USD"): Money {
  return { cents, currency };
}

export function add(a: Money, b: Money): Money {
  if (a.currency !== b.currency) throw new Error(`can't add ${a.currency} to ${b.currency}`);
  return { cents: a.cents + b.cents, currency: a.currency };
}

/** `$12.50`, `€9.00` */
export function format(m: Money): string {
  const symbol = m.currency === "USD" ? "$" : "€";
  const whole = Math.floor(m.cents / 100);
  const cents = String(m.cents % 100).padStart(2, "0");
  return `${symbol}${whole}.${cents}`;
}
