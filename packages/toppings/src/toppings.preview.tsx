import { format } from "@cocycles/slice.money";
import { TOPPINGS, priceOf } from "./index.ts";

/** Every topping and what it adds to the pizza. Pineapple's surcharge is not a typo. */
export const PriceList = () => (
  <table style={{ fontFamily: "system-ui", borderCollapse: "collapse", minWidth: 240 }}>
    <tbody>
      {TOPPINGS.map((topping) => (
        <tr key={topping} style={{ borderBottom: "1px dashed #ccc" }}>
          <td style={{ padding: "6px 12px 6px 0" }}>{topping === "pineapple" ? "🍍" : "🍕"} {topping}</td>
          <td style={{ padding: "6px 0", textAlign: "right" }}>
            <strong>+{format(priceOf(topping))}</strong>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
);
