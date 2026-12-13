import { defineConfig } from "vitest/config";

// `pnpm test` runs the kitchen's tests against its TypeScript source: the packages' "source" export condition
// points at src/, while everything else (TypeScript, Node, bundlers, the published packages) gets the compiled dist/
export default defineConfig({
  resolve: { conditions: ["source"] },
  ssr: { resolve: { conditions: ["source"] } },
  test: {
    include: ["packages/{dough,money,oven,toppings}/test/*.test.ts", "services/*/test/*.test.ts"],
  },
});
