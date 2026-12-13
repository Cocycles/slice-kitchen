export type Crust = "thin" | "classic" | "deep-dish";

/** How long a crust bakes at 280°C, in seconds. */
export function bakeSeconds(crust: Crust): number {
  return crust === "thin" ? 90 : crust === "classic" ? 120 : 600;
}
