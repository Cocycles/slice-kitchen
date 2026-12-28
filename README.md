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
├── services/billing     @cocycles/slice.billing    the service that charges per pizza
└── apps/web             @cocycles/slice.web        slice.example: the website (Next.js)
```

A plain pnpm workspace with no build step for the packages; the website is a regular Next.js app. The one bitx file
is a 6-line `workspace.jsonc`: bitx finds the units from the `package.json` files you already have.

Every unit is released to the Bit Cloud scope [**cocycles.slice**](https://bit.cloud/cocycles/slice). The
[Bit workflow](.github/workflows/bit.yml) is one command, `bitx ci run`: each pull request gets a lane, and merging
it updates a release pull request (`bitx/release`) with the next versions; merging that one releases them. Each unit's README is its docs page, and its `*.preview.tsx` renders it live.

## Act 1: the pull request that looked fine

The new AI intern opened [**"A pineapple-ready oven 🍍 (customers asked, sorry)"**](../../pull/1). Pineapple is already on
the menu, so the PR is about the oven:

- `oven`: `bake()` now *requires* a `temperature`. "Explicit is better than implicit," says the intern.
- `oven`: `BurntPizzaError` is renamed to `OvenError` ("burnt" tested poorly with customers)
- `money`: `format()` rewritten with `Intl.NumberFormat`

The intern updated every caller in this repo. **All 10 tests pass.** Most reviewers would approve it.

## Act 2: what bitx saw

Git sees lines. bitx sees contracts, and it follows them into the drone team's repository:

```
$ bitx impact --offline --base origin/main --repo https://github.com/Cocycles/slice-drone
 bitx impact · 2 changes                                                     workspace only · 8.0s

 4 packages use them   ·   4 in cocycles.slice

 API CHANGES 3  since origin/main · 1 component with no public API change
   slice/oven  breaking · major
     − BurntPizzaError  breaking · export removed  class BurntPizzaError extends Error
     ~ bake  breaking · parameter `temperature` is now required
         bake(pizza: Pizza, temperature?): HotPizza
         bake(pizza: Pizza, temperature: number): HotPizza
     + OvenError  feature
   types checked by the workspace's TypeScript 5.9.3

 REPO   https://github.com/Cocycles/slice-drone
   breaks · 2 uses of what changed, in 2 files · 1 other file uses the packages safely
   type-checked by TypeScript 5.9.3 · 5 files reaching the changes · 3 importing them
   ✖ src/flight/crash.ts:1    BurntPizzaError  `BurntPizzaError`: Module '"@cocycles/slice.oven"' has no exported member 'BurntPizzaError'. (TS2305)
   ✖ src/flight/pickup.ts:12  bake  `bake`: Expected 2 arguments, but got 1. (TS2554)

 IN COCYCLES.SLICE 4  your scope
   billing
   menu
   toppings
   web

 YOUR CHANGES 2  components using each
   slice/money ████████████████████████ 4 in 1 scope
   slice/oven  ██████████████████ 3 in 1 scope

 WITHIN YOUR CHANGES 1  changing together · check them together
   slice/money reached by slice/oven through slice/toppings
```

What that means for the drone:

- **`pickup.ts:12`** calls `bake(pizza)`. With the new signature, the drone's pickup no longer compiles.
- **`crash.ts:1`** imports `BurntPizzaError` to catch burnt pizzas. It's gone, so the drone no longer compiles; and
  without that catch, a burnt pizza gets delivered anyway. 🚁🔥

The money rewrite? bitx found no public API change there ("1 component with no public API change"). It says so and
moves on. bitx type-checks the drone's code against the changed packages with the kitchen's TypeScript, so the
errors above are the ones the drone team would get on their next upgrade.

The PR's [impact check](.github/workflows/impact.yml) posts this report as a comment and fails on the breaking
change.

## Act 3: the responsible version (already shipped)

Pineapple itself arrived earlier, in [**"Pineapple, but responsibly 🍍"**](../../pull/2):

- `toppings`: pineapple, with a controversy surcharge
- `bake(pizza, temperature = 250)`: the temperature is optional, so every existing caller keeps working
- `BurntPizzaError` kept its name ("burnt" tests poorly; a broken drone tests worse)

Nothing in the kitchen's API breaks. bitx still type-checked the drone, and found the one place pineapple doesn't fit:
`balance.ts` switches over every topping, has no case for pineapple, and can now fall off the end of the function.
Run again with bitx 0.1.0-beta.6, the PR's impact report reads:

```
 bitx impact · 2 changes                                                     workspace only · 7.8s

 3 packages use them   ·   3 in cocycles.slice

 API CHANGES 4  since origin/main
   slice/oven  feature · minor
     ~ bake  feature · optional parameter `temperature` added
         bake(pizza: Pizza): HotPizza
         bake(pizza: Pizza, temperature?): HotPizza
   slice/toppings  review · major if it breaks callers, else minor
     ~ TOPPINGS  review · through `Topping`: wider (TypeScript): code reading it may get values it didn't before
         const TOPPINGS: readonly Topping[]
     ~ Topping  feature · wider (TypeScript): code creating it is fine; code reading it may get more than it handles
         type Topping = "cheese" | "basil" | "mushroom"
         type Topping = "cheese" | "basil" | "mushroom" | …
     ~ priceOf  feature · through `Topping`: the new type fits everywhere the old one was used (TypeScript)
         function priceOf(topping: Topping): Money
   type changes judged by the workspace's TypeScript 5.9.3 · 3 verdicts · 1 left to review

 REPO   https://github.com/Cocycles/slice-drone
   breaks · 1 use of what changed, in 1 file · 3 other files use the packages safely
   type-checked by TypeScript 5.9.3 · 5 files reaching the changes · 4 importing them
   ✖ src/flight/balance.ts:7  Topping  `Topping`: Function lacks ending return statement and return type does not include 'undefined'. (TS2366)

 IN COCYCLES.SLICE 3  your scope
   billing
   menu
   web

 YOUR CHANGES 2  components using each
   slice/oven     ████████████████████████ 3 in 1 scope
   slice/toppings ████████████████████████ 3 in 1 scope

 WITHIN YOUR CHANGES 1  changing together · check them together
   slice/toppings used by slice/oven
```

The impact check fails only on the kitchen's own breaking API changes, and there were none: the PR was merged, and
`bitx ci run` released the new oven and toppings to cocycles.slice. The drone team got the heads-up, and still has
to teach `balance.ts` how much a pineapple weighs.

## Act 4: try it yourself

You need Node 22.18+, pnpm and git.

```sh
npm i -g @cocycles/bitx    # or: brew install cocycles/tap/bitx

git clone https://github.com/Cocycles/slice-kitchen
cd slice-kitchen
pnpm install
bitx import        # the units' released versions from cocycles.slice (without it, status says "objects missing")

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
