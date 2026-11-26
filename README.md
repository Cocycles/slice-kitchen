# 🍕 slice-kitchen

**Pineapple almost took down a delivery drone. Tests passed. Here's how bitx caught it.**

Slice Systems makes pizza. This repository is its kitchen platform: the packages every pizza depends on. The
delivery team flies the pizzas in their own repository, [slice-drone](https://github.com/Cocycles/slice-drone),
and builds on these packages.

```
slice-kitchen/
├── packages/money       @slice/money      Money, add(), format()
├── packages/dough       @slice/dough      knead(), rest()
├── packages/toppings    @slice/toppings   type Topping, priceOf()
├── packages/oven        @slice/oven       bake(), BurntPizzaError
├── packages/menu        @slice/menu       the menu, as text and as a React component
├── services/billing     @slice/billing    the service that charges per pizza
└── apps/web             @slice/web        slice.example: the website (Next.js)
```

A plain pnpm workspace with no build step for the packages; the website is a regular Next.js app. The one bitx file is a 6-line `workspace.jsonc`: bitx finds the
units from the `package.json` files you already have.

## Act 1: the pull request that looked fine

The new AI intern opened [**"Add pineapple 🍍 (customers asked, sorry)"**](../../pull/1):

- `toppings`: pineapple, with a controversy surcharge
- `oven`: `bake()` takes a `temperature` (pineapple needs more heat to caramelize)
- `oven`: `BurntPizzaError` is renamed to `OvenError` ("burnt" tested poorly with customers)
- `money`: `format()` rewritten with `Intl.NumberFormat`

It's a 23-line diff. The intern updated every caller in this repo. **All 12 tests pass.** Most reviewers would approve it.

## Act 2: what bitx saw

Git sees lines. bitx sees contracts, and it follows them into the drone team's repository:

```
$ bitx impact --offline --base main --repo ../slice-drone

 API CHANGES 4  since main · 2 components with no public API change
   slice/oven  breaking · major
     − BurntPizzaError  breaking · export removed  class BurntPizzaError extends Error
     ~ bake  breaking · required parameter `temperature` added
         bake(pizza: Pizza): HotPizza
         bake(pizza: Pizza, temperature: number): HotPizza
     + OvenError  feature
   slice/toppings  review · major if it breaks callers, else minor
     ~ Topping  review · wider (TypeScript): code creating it is fine; code reading it may get more than it handles
         type Topping = "cheese" | "basil" | "mushroom"
         type Topping = "cheese" | "basil" | "mushroom" | …

 REPO   ../slice-drone
   breaks · 3 uses of what changed, in 2 files · 3 uses to review · 1 other file uses the packages safely
   ? src/flight/balance.ts:7,18  Topping  wider (TypeScript): code creating it is fine; code reading it may get more than it handles
   ✖ src/flight/crash.ts:1,6     BurntPizzaError  `BurntPizzaError` was removed
   ? src/flight/pickup.ts:7      Topping  wider (TypeScript): code creating it is fine; code reading it may get more than it handles
   ✖ src/flight/pickup.ts:12     bake  passes 1 argument: required parameter `temperature` added
```

What that means for the drone:

- **`pickup.ts:12`** calls `bake(pizza)`. With the new signature, the drone's pickup no longer compiles.
- **`crash.ts`** catches `BurntPizzaError`. It's gone, so a burnt pizza would be delivered anyway.
- **`balance.ts`** trims the rotors per topping. Its `switch` has no case for pineapple, so the drone would
  fly a pineapple pizza with an untrimmed rotor. 🚁🍍

The money rewrite? bitx found no public API change there. It says so and moves on.

The PR's [CI check](.github/workflows/impact.yml) posts this report as a comment and fails on the breaking change.

## Act 3: the responsible version

[**"Pineapple, but responsibly 🍍"**](../../pull/2) ships the same feature without breaking anyone:

- `bake(pizza, temperature = 250)`: the temperature is optional, so every existing caller keeps working
- `BurntPizzaError` keeps its name ("burnt" tests poorly; a broken drone tests worse)

```
$ bitx impact --offline --base main --repo ../slice-drone

 API CHANGES 2  since main · 1 component with no public API change
   slice/oven  feature · minor
     ~ bake  feature · optional parameter `temperature` added
   slice/toppings  review · major if it breaks callers, else minor
     ~ Topping  review · wider (TypeScript): code creating it is fine; code reading it may get more than it handles

 REPO   ../slice-drone
   review · 3 uses to check, in 2 files
   ? src/flight/balance.ts:7,18  Topping  wider (TypeScript): code creating it is fine; code reading it may get more than it handles
   ? src/flight/pickup.ts:7      Topping  wider (TypeScript): code creating it is fine; code reading it may get more than it handles
```

Nothing breaks. What's left is a heads-up for the drone team: teach `balance.ts` how much a pineapple weighs.
The check passes.

## Act 4: try it yourself

You need Node 22.18+ and pnpm.

```sh
npm i -g @cocycles/bitx@next

git clone https://github.com/Cocycles/slice-kitchen
git clone https://github.com/Cocycles/slice-drone
cd slice-kitchen && pnpm install

bitx status        # each unit: kind, version, API size, who uses it
bitx api oven      # oven's public API, read from source

git checkout add-pineapple
bitx impact --offline --repo ../slice-drone    # Act 2

git checkout pineapple-responsibly
bitx impact --offline --repo ../slice-drone    # Act 3
```

See the menu as customers would, on any branch:

```sh
bitx start                        # the workspace UI: every unit's API, docs and previews; open menu → Preview
pnpm --filter @slice/web dev      # the website itself, at http://localhost:3000
```

On `add-pineapple`, both already show the new line: `🍕 pineapple  $9.99`.

`bitx status` on `main`:

```
 bitx status · slice-kitchen · ⎇ main                                               7 units · 47 ms
   slice/billing    service   1.0.0   2 exports
   slice/dough      library   1.2.0   4 exports   used by 3
   slice/menu       library   1.0.0   4 exports   used by 1
   slice/money      library   1.4.0   5 exports   used by 4
   slice/oven       library   2.3.0   4 exports   used by 2
   slice/toppings   library   1.8.0   3 exports   used by 4
   slice/web        app       1.0.0   1 export
```

bitx reads the APIs from source, and only reads the other repository: nothing is installed, built or written
there. A verdict is about the contract. A change in behavior behind an unchanged signature still needs your
tests and review.

---

No pizzas were harmed in the making of this demo. One drone was briefly confused.
