import { Menu } from "@cocycles/slice.menu/menu";
import { format, money } from "@cocycles/slice.money";
import { TOPPINGS } from "@cocycles/slice.toppings";

const BASE = money(800);

export default function Home() {
  return (
    <main style={{ maxWidth: 480, margin: "64px auto", padding: "0 24px" }}>
      <h1 style={{ fontSize: 40, margin: 0 }}>Slice Systems 🍕</h1>
      <p style={{ opacity: 0.7 }}>Pizza, engineered. Every pie starts at {format(BASE)}.</p>
      <h2 style={{ marginTop: 40 }}>Toppings ({TOPPINGS.length})</h2>
      <Menu />
      <p style={{ marginTop: 40, fontSize: 13, opacity: 0.6 }}>Delivered by drone, while it's still hot.</p>
    </main>
  );
}
