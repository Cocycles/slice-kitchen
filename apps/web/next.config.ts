import type { NextConfig } from "next";

const config: NextConfig = {
  // the kitchen's packages ship TypeScript source: Next compiles them like the app's own code
  transpilePackages: ["@slice/menu", "@slice/money", "@slice/toppings"],
  // the dev server would otherwise write an AGENTS.md into the app
  agentRules: false,
};

export default config;
