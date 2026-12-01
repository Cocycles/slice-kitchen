import { renderMenu } from "./render-menu.js";

export { heroPizza } from "./hero-pizza.js";
export { renderMenu };

// `node packages/menu/src/index.ts` prints the menu (import.meta.main: Node 24+)
if ((import.meta as ImportMeta & { main?: boolean }).main) console.log(renderMenu());
