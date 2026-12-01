import { format } from "@cocycles/slice.money";
import { TOPPINGS, priceOf, type Topping } from "@cocycles/slice.toppings";

export interface MenuProps {
  toppings?: readonly Topping[];
}

/** The menu on slice.example. */
export function Menu({ toppings = TOPPINGS }: MenuProps) {
  return (
    <ul style={{ fontFamily: "system-ui", listStyle: "none", padding: 0, maxWidth: 260 }}>
      {toppings.map((t) => (
        <li key={t} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: "1px dashed #ccc" }}>
          <span>🍕 {t}</span>
          <strong>{format(priceOf(t))}</strong>
        </li>
      ))}
    </ul>
  );
}
