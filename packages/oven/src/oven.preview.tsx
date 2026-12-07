import { knead, proof } from "@cocycles/slice.dough";
import type { Topping } from "@cocycles/slice.toppings";
import { bake, BurntPizzaError } from "./index.ts";

const card = { fontFamily: "system-ui", border: "1px solid #ddd", borderRadius: 12, padding: 16, maxWidth: 280 };

/** Bakes the pizza live and shows what comes out of the oven, or why nothing did. */
function PizzaCard({ toppings, rested = true, temperature }: { toppings: Topping[]; rested?: boolean; temperature?: number }) {
  const dough = rested ? proof(knead(250)) : knead(250);
  try {
    const hot = bake({ dough, toppings }, temperature);
    return (
      <div style={{ ...card, background: "#fff8ec" }}>
        <div style={{ fontSize: 40 }}>🍕</div>
        <strong>{hot.toppings.join(", ")}</strong>
        <div>
          {hot.celsius} °C · out at {hot.bakedAt.toLocaleTimeString()}
        </div>
      </div>
    );
  } catch (error) {
    if (!(error instanceof BurntPizzaError)) throw error;
    return (
      <div style={{ ...card, background: "#2b2b2b", color: "#eee" }}>
        <div style={{ fontSize: 40 }}>🔥</div>
        <strong>{error.name}</strong>
        <div>{error.message}</div>
      </div>
    );
  }
}

export const Margherita = () => <PizzaCard toppings={["cheese", "basil"]} />;

export const Pineapple = () => <PizzaCard toppings={["cheese", "pineapple"]} temperature={280} />;

export const Burnt = () => <PizzaCard toppings={["cheese"]} rested={false} />;
