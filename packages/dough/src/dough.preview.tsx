import { knead, rest } from "./index.ts";

const card = {
  fontFamily: "system-ui, sans-serif",
  border: "1px solid #eadfcf",
  borderRadius: 12,
  padding: 16,
  width: 200,
  background: "#fdf8f1",
} as const;

/** Grams of flour in, dough out: 65% hydration, every time. */
function DoughBall({ flour, rested }: { flour: number; rested: boolean }) {
  const dough = rested ? rest(knead(flour)) : knead(flour);
  return (
    <div style={card}>
      <div style={{ fontSize: 36 }}>{dough.rested ? "🫓" : "⚪"}</div>
      <strong>{dough.flour} g flour</strong>
      <div>{dough.water} g water</div>
      <div style={{ marginTop: 8, color: dough.rested ? "#166534" : "#b45309" }}>
        {dough.rested ? "rested: ready for the oven" : "not rested: the oven will refuse it"}
      </div>
    </div>
  );
}

/** The same dough before and after resting. */
export const KneadAndRest = () => (
  <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
    <DoughBall flour={250} rested={false} />
    <DoughBall flour={250} rested />
  </div>
);

/** Dough for every pizza size, at the same hydration. */
export const Sizes = () => (
  <table style={{ fontFamily: "system-ui, sans-serif", borderCollapse: "collapse" }}>
    <thead>
      <tr>
        {["size", "flour", "water"].map((h) => (
          <th key={h} style={{ textAlign: "left", padding: "4px 16px 4px 0" }}>{h}</th>
        ))}
      </tr>
    </thead>
    <tbody>
      {([["small", 180], ["medium", 250], ["large", 330]] as const).map(([size, flour]) => {
        const dough = knead(flour);
        return (
          <tr key={size} style={{ borderTop: "1px dashed #ddd" }}>
            <td style={{ padding: "4px 16px 4px 0" }}>{size}</td>
            <td style={{ padding: "4px 16px 4px 0" }}>{dough.flour} g</td>
            <td style={{ padding: "4px 16px 4px 0" }}>{dough.water} g</td>
          </tr>
        );
      })}
    </tbody>
  </table>
);
