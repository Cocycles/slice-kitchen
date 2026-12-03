# @cocycles/slice.menu

The menu on slice.example: as text, and as the React component the website renders. Plus the hero pizza, baked fresh on every deploy.

```sh
node packages/menu/src/index.ts
# cheese     $1.50
# basil      $0.50
# mushroom   $1.20
```

## Preview

`src/menu.preview.tsx` renders the menu as customers see it (`FullMenu`, `JustCheese`, and `OnTheWebsite`, the
menu in the home page): run `bitx start` and open `menu`. On a branch that adds a topping, the preview shows it
before anyone deploys.

## At a glance

| Export | What it does |
| --- | --- |
| `renderMenu()` | the menu, one line per topping with its price |
| `heroPizza()` | the photo pizza: every topping, baked |
| `Menu` (`@cocycles/slice.menu/menu`) | the menu as a React component; [`apps/web`](../../apps/web) renders it |

Built on `@cocycles/slice.dough`, `@cocycles/slice.money`, `@cocycles/slice.oven` and `@cocycles/slice.toppings`. Used by `@cocycles/slice.web`.
