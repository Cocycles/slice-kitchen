# @slice/menu

The menu on slice.example, and the hero pizza on its home page, baked fresh on every deploy.

```sh
node apps/menu/src/index.ts
# cheese     $1.50
# basil      $0.50
# mushroom   $1.20
```

## Preview

`src/menu.preview.tsx` renders the menu as customers see it (`FullMenu`, `JustCheese`): run `bitx start` and open
`menu`. On a branch that adds a topping, the preview shows it before anyone deploys.

## At a glance

| Export | What it does |
| --- | --- |
| `renderMenu()` | the menu, one line per topping with its price |
| `heroPizza()` | the photo pizza: every topping, baked |
| `Menu` (`src/menu.tsx`) | the menu as a React component |

Built on `@slice/dough`, `@slice/money`, `@slice/oven` and `@slice/toppings`.
