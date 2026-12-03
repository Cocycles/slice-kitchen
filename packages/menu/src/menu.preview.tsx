import { Menu } from "./menu.js";

/** Every topping on slice.example, as customers see it. */
export const FullMenu = () => <Menu />;

/** A menu with only cheese, for the purists: `toppings` picks what's on it, `title` names it. */
export const JustCheese = () => <Menu toppings={["cheese"]} title="The purist" />;

/** The menu the website renders, in its page. */
export const OnTheWebsite = () => (
  <main style={{ fontFamily: "system-ui, sans-serif", maxWidth: 420, padding: 24 }}>
    <h1 style={{ fontSize: 32, margin: 0 }}>Slice Systems 🍕</h1>
    <p style={{ opacity: 0.7 }}>Pizza, engineered. Every pie starts at $8.00.</p>
    <Menu />
  </main>
);
