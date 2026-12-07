# @cocycles/slice.dough

Every pizza starts here. 65% hydration. Non-negotiable.

```ts
import { knead, proof } from "@cocycles/slice.dough";

const dough = proof(knead(250)); // { flour: 250, water: 163, rested: true }
```

## Preview

`src/dough.preview.tsx` kneads dough live (`KneadAndRest`: the same dough before and after resting, and `Sizes`: the
dough for each pizza size): run `bitx start` and open `dough`.

## At a glance

| Export | What it does |
| --- | --- |
| `knead(flour)` | fresh dough from grams of flour, at 65% hydration |
| `proof(dough)` | rested dough (the oven won't bake anything else) |
| `Dough` | `{ flour: Grams; water: Grams; rested: boolean }` |
| `Grams` | `number` |

Used by `@cocycles/slice.oven`, `@cocycles/slice.menu`, and the drone team's
[slice-drone](https://github.com/Cocycles/slice-drone).
