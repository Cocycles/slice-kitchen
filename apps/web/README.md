# @slice/web

slice.example, Slice Systems' website: a Next.js app built on the kitchen's packages.

```sh
pnpm --filter @slice/web dev     # http://localhost:3000
pnpm --filter @slice/web build
```

The home page renders the menu with `Menu` from `@slice/menu`, priced by `@slice/toppings` and `@slice/money`. The
packages ship TypeScript source, so `next.config.ts` lists them in `transpilePackages`.

When the kitchen adds a topping, the website shows it on the next deploy. That's why `bitx impact` lists `web` among
the units a toppings change reaches.
