# 🍕 slice-kitchen

**Pineapple almost took down a delivery drone. Tests passed. Here's how bitx caught it.**

Slice Systems makes pizza. This repository is its kitchen platform: the packages every pizza depends on. The
delivery team flies the pizzas in their own repository, [slice-drone](https://github.com/Cocycles/slice-drone),
and builds on these packages.

```
slice-kitchen/
├── packages/money       @cocycles/slice.money      Money, add(), format()
├── packages/dough       @cocycles/slice.dough      knead(), rest()
├── packages/toppings    @cocycles/slice.toppings   type Topping, priceOf()
├── packages/oven        @cocycles/slice.oven       bake(), BurntPizzaError
├── packages/menu        @cocycles/slice.menu       the menu, as text and as a React component
├── services/payments    @cocycles/slice.billing    the service that charges per pizza
└── apps/web             @cocycles/slice.web        slice.example: the website (Next.js)
```

A plain pnpm workspace with no build step for the packages; the website is a regular Next.js app. The one bitx file
is a 6-line `workspace.jsonc`: bitx finds the units from the `package.json` files you already have.

Every unit is released to the Bit Cloud scope [**cocycles.slice**](https://bit.cloud/cocycles/slice). The
[Bit workflow](.github/workflows/bit.yml) is one command, `bitx ci run`: each pull request gets a lane, and merging
releases the changed units. Each unit's README is its docs page, and its `*.preview.tsx` renders it live.

## Act 1: the pull request that looked fine

The new AI intern opened [**"A pineapple-ready oven 🍍 (customers asked, sorry)"**](../../pull/1). Pineapple is already on
the menu, so the PR is about the oven:

- `oven`: `bake()` now *requires* a `temperature`. "Explicit is better than implicit," says the intern.
- `oven`: `BurntPizzaError` is renamed to `OvenError` ("burnt" tested poorly with customers)
- `money`: `format()` rewritten with `Intl.NumberFormat`

The intern updated every caller in this repo. **All 12 tests pass.** Most reviewers would approve it.

## Act 2: what bitx saw

Git sees lines. bitx sees contracts, and it follows them into the drone team's repository:

```
$ bitx impact --offline --base origin/main --repo https://github.com/Cocycles/slice-drone

 API CHANGES 3  since origin/main · 1 component with no public API change
   slice/oven  breaking · major
     − BurntPizzaError  breaking · export removed  class BurntPizzaError extends Error
     ~ bake  breaking · parameter `temperature` is now required
         bake(pizza: Pizza, temperature?): HotPizza
         bake(pizza: Pizza, temperature: number): HotPizza
     + OvenError  feature

 REPO   https://github.com/Cocycles/slice-drone
   breaks · 3 uses of what changed, in 2 files · 1 other file uses the packages safely
   ✖ src/flight/crash.ts:1,6  BurntPizzaError  `BurntPizzaError` was removed
   ✖ src/flight/pickup.ts:12  bake  passes 1 argument: parameter `temperature` is now required
```

What that means for the drone:

- **`pickup.ts:12`** calls `bake(pizza)`. With the new signature, the drone's pickup no longer compiles.
- **`crash.ts`** catches `BurntPizzaError`. It's gone, so a burnt pizza would be delivered anyway. 🚁🔥

The money rewrite? bitx found no public API change there. It says so and moves on.

The PR's [impact check](.github/workflows/impact.yml) posts this report as a comment and fails on the breaking
change.

## Act 3: the responsible version (already shipped)

Pineapple itself arrived earlier, in [**"Pineapple, but responsibly 🍍"**](../../pull/2):

- `toppings`: pineapple, with a controversy surcharge
- `bake(pizza, temperature = 250)`: the temperature is optional, so every existing caller keeps working
- `BurntPizzaError` kept its name ("burnt" tests poorly; a broken drone tests worse)

Its impact report had nothing breaking, only a heads-up:

```
 API CHANGES 2  · 1 component with no public API change
   slice/oven  feature · minor
     ~ bake  feature · optional parameter `temperature` added
   slice/toppings  review · major if it breaks callers, else minor
     ~ Topping  review · wider (TypeScript): code creating it is fine; code reading it may get more than it handles

 REPO   https://github.com/Cocycles/slice-drone
   review · 3 uses to check, in 2 files
   ? src/flight/balance.ts:7,18  Topping  wider (TypeScript): code creating it is fine; code reading it may get more than it handles
   ? src/flight/pickup.ts:7      Topping  wider (TypeScript): code creating it is fine; code reading it may get more than it handles
```

The check passed, the PR was merged, and `bitx ci run` released the new oven and toppings to cocycles.slice. The
drone team still has to teach `balance.ts` how much a pineapple weighs.

## Act 4: try it yourself

You need Node 22.18+ and pnpm.

```sh
npm i -g @cocycles/bitx@next

git clone https://github.com/Cocycles/slice-kitchen
cd slice-kitchen
pnpm install
bitx import        # the units' history from cocycles.slice (for now, status says "objects missing" without it)

bitx status        # each unit: kind, version, API size, who uses it
bitx api oven      # oven's public API, read from source

git checkout add-pineapple
bitx impact --offline --base origin/main --repo https://github.com/Cocycles/slice-drone    # Act 2
pnpm test                                                                                 # and yet: all green
```

See it as customers would:

```sh
bitx start                        # every unit's API, docs and previews: the menu, the price list, a burnt pizza
pnpm --filter @cocycles/slice.web dev      # the website itself, at http://localhost:3000
```

bitx reads the APIs from source, and only reads the other repository: nothing is installed, built or written
there. A verdict is about the contract. A change in behavior behind an unchanged signature still needs your
tests and review.

---

No pizzas were harmed in the making of this demo. One drone was briefly confused.
