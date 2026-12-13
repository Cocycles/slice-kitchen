/** The currencies Slice Systems accepts. (Crypto was discussed. Crypto was declined.) */
export type Currency = "USD" | "EUR";

/** An amount of money, in cents, so nobody ever owes $0.30000000000000004. */
export interface Money {
  cents: number;
  currency: Currency;
}

/** `cents` as an integer; `currency` defaults to USD. */
export function money(cents: number, currency: Currency = "USD"): Money {
  return { cents, currency };
}
