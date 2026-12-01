import { add, format, money, type Currency } from "./index.ts";

const CURRENCIES: Currency[] = ["USD", "EUR"];

/** The same amounts in every currency Slice Systems accepts. */
export const Amounts = () => (
  <table style={{ fontFamily: "system-ui", borderCollapse: "collapse" }}>
    <thead>
      <tr>
        <th style={{ textAlign: "left", paddingRight: 16 }}>cents</th>
        {CURRENCIES.map((c) => (
          <th key={c} style={{ textAlign: "right", paddingRight: 16 }}>{c}</th>
        ))}
      </tr>
    </thead>
    <tbody>
      {[50, 999, 1250, 100000].map((cents) => (
        <tr key={cents}>
          <td style={{ paddingRight: 16 }}>{cents}</td>
          {CURRENCIES.map((c) => (
            <td key={c} style={{ textAlign: "right", paddingRight: 16 }}>{format(money(cents, c))}</td>
          ))}
        </tr>
      ))}
    </tbody>
  </table>
);

/** A margherita's bill: no floating-point surprises. */
export const Margherita = () => <strong style={{ fontFamily: "system-ui" }}>{format(add(add(money(800), money(150)), money(50)))}</strong>;
