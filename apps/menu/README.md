# @slice/menu

The menu on slice.example, and the hero pizza on its home page, baked fresh on every deploy.

```sh
node apps/menu/src/index.ts
# cheese     $1.50
# basil      $0.50
# mushroom   $1.20
```

## API

| Export | What it does |
| --- | --- |
| `renderMenu()` | the menu, one line per topping with its price |
| `heroPizza()` | the photo pizza: every topping, baked |

Built on `@slice/dough`, `@slice/money`, `@slice/oven` and `@slice/toppings`.
