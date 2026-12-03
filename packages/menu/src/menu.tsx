import { format } from "@cocycles/slice.money";
import { TOPPINGS, priceOf, type Topping } from "@cocycles/slice.toppings";

export interface MenuProps {
  toppings?: readonly Topping[];
  /** the heading over the list (default: "Toppings") */
  title?: string;
}

/** A topping's picture on the menu: a slice for any topping without its own. */
const PICTURES: Partial<Record<Topping, string>> = { cheese: "🧀", basil: "🌿", mushroom: "🍄", pineapple: "🍍" };

/** The menu on slice.example. */
export function Menu({ toppings = TOPPINGS, title = "Toppings" }: MenuProps) {
  return (
    <section
      style={{
        fontFamily: "Georgia, 'Times New Roman', serif",
        background: "#fffaf0",
        border: "1px solid #f1e3c8",
        borderRadius: 16,
        padding: "20px 24px",
        maxWidth: 320,
        color: "#3b2414",
        boxShadow: "0 2px 8px rgba(59, 36, 20, 0.08)",
      }}
    >
      <h3 style={{ margin: "0 0 12px", fontSize: 20, letterSpacing: 0.5 }}>{title}</h3>
      <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
        {toppings.map((t) => (
          <li
            key={t}
            style={{ display: "flex", alignItems: "baseline", gap: 8, padding: "8px 0", borderBottom: "1px dashed #e7d3ad" }}
          >
            <span style={{ fontSize: 18 }}>{PICTURES[t] ?? "🍕"}</span>
            <span style={{ textTransform: "capitalize", flex: 1 }}>{t}</span>
            <strong style={{ fontFamily: "system-ui, sans-serif", fontVariantNumeric: "tabular-nums" }}>+{format(priceOf(t))}</strong>
          </li>
        ))}
      </ul>
    </section>
  );
}
